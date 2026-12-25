// ClipHook Paddle 웹훅 (Supabase Edge Function)
// 배포: supabase functions deploy paddle-webhook --no-verify-jwt
// 시크릿: PADDLE_WEBHOOK_SECRET (Paddle 대시보드 > Developer tools > Notifications)
// SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY는 Edge Function 환경에 자동 주입됩니다.

const PRICE_TO_PLAN: Record<string, { plan: string; credits: number }> = {
  "pri_01mapjb5726nj07hjx0j9mt0rx": { plan: "pro", credits: 50 },   // ClipHook Pro $9.99/월
  "pri_01mapjg9awthr1tkdjy2j46hb2": { plan: "team", credits: 250 }, // ClipHook Team $34.99/월
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Paddle-Signature: ts=<unix>;h1=<hex hmac-sha256 of `${ts}:${rawBody}`>
async function verifyPaddleSignature(
  rawBody: string,
  header: string | null,
  secret: string,
): Promise<boolean> {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(
    header.split(";").map((kv) => {
      const i = kv.indexOf("=");
      return [kv.slice(0, i).trim(), kv.slice(i + 1).trim()];
    }),
  );
  const ts = parts["ts"];
  const h1 = parts["h1"];
  if (!ts || !h1) return false;
  // 재생 공격 방지: 5분 이상 지난 서명 거부
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${ts}:${rawBody}`),
  );
  const hex = [...new Uint8Array(sig)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return timingSafeEqual(hex, h1.toLowerCase());
}

async function supabaseRest(path: string, init: RequestInit): Promise<Response> {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) throw new Error("SUPABASE_URL/SERVICE_ROLE_KEY missing");
  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
}

async function getProfile(userId: string) {
  const r = await supabaseRest(
    `profiles?id=eq.${encodeURIComponent(userId)}&select=plan,plan_expires_at,ai_credits`,
    { method: "GET" },
  );
  if (!r.ok) return null;
  const rows = await r.json().catch(() => []);
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}

async function upsertProfile(userId: string, fields: Record<string, unknown>) {
  const r = await supabaseRest("profiles", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id: userId, ...fields, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error(`profiles upsert failed: ${r.status} ${await r.text()}`);
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const rawBody = await req.text();
  const secret = Deno.env.get("PADDLE_WEBHOOK_SECRET") || "";
  const ok = await verifyPaddleSignature(rawBody, req.headers.get("Paddle-Signature"), secret);
  if (!ok) return json({ error: "invalid_signature" }, 401);

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return json({ error: "bad_json" }, 400);
  }

  const type: string = event.event_type || "";
  const data: any = event.data || {};
  const handled = [
    "subscription.created",
    "subscription.activated",
    "subscription.updated",
    "subscription.canceled",
    "transaction.completed", // 월 갱신 결제 시 크레딧 재충전
  ];
  if (!handled.includes(type)) return json({ ok: true, ignored: type });

  const customData = data.custom_data || {};
  const userId: string | undefined = customData.user_id;
  if (!userId) return json({ ok: true, ignored: "no_user_id" });

  const items: any[] = Array.isArray(data.items) ? data.items : [];
  const priceId: string | undefined =
    items[0]?.price?.id || items[0]?.price_id;
  const mapped = priceId ? PRICE_TO_PLAN[priceId] : undefined;
  if (!mapped && type !== "subscription.canceled") {
    return json({ ok: true, ignored: "unknown_price", priceId });
  }

  const periodEnd: string | null =
    data.current_billing_period?.ends_at ||
    data.billing_period?.ends_at ||
    data.next_billed_at ||
    null;
  const status: string = data.status || "";

  try {
    if (type === "subscription.canceled" || status === "canceled") {
      await upsertProfile(userId, {
        plan: "free",
        plan_expires_at: periodEnd,
        ai_credits: 0,
      });
      return json({ ok: true, plan: "free" });
    }

    if (status && !["active", "trialing"].includes(status) && type.startsWith("subscription.")) {
      // paused/past_due 등은 플랜을 내리지 않고 만료일만 기록 (유예)
      await upsertProfile(userId, { plan_expires_at: periodEnd });
      return json({ ok: true, noted: status });
    }

    // 크레딧은 신규/활성화/갱신 결제/플랜 변경·만료 후 재가입 때만 전액 충전.
    // (주소 변경 등 subscription.updated마다 재충전되는 것을 막음)
    const prev = await getProfile(userId);
    const prevExpired =
      !prev?.plan_expires_at || new Date(prev.plan_expires_at).getTime() <= Date.now();
    const refill =
      type === "subscription.created" ||
      type === "subscription.activated" ||
      type === "transaction.completed" ||
      !prev ||
      prev.plan !== mapped!.plan ||
      prevExpired;

    const fields: Record<string, unknown> = {
      plan: mapped!.plan,
      plan_expires_at: periodEnd,
    };
    if (refill) fields.ai_credits = mapped!.credits;
    await upsertProfile(userId, fields);
    return json({ ok: true, plan: mapped!.plan, refilled: refill });
  } catch (e) {
    console.error(e);
    return json({ error: "update_failed" }, 500);
  }
});
