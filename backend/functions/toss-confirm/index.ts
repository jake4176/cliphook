// Supabase Edge Function: toss-confirm
// Confirms a Toss Payments checkout server-side and upgrades profiles.plan / ai_credits.
// Secrets required: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, TOSS_SECRET_KEY

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PLAN_PRICES: Record<string, number> = {
  pro: 14900,
  team: 49000,
};
const PLAN_CREDITS: Record<string, number> = {
  pro: 50,
  team: 250,
};
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: CORS });

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const tossSecret = Deno.env.get("TOSS_SECRET_KEY") ?? "";
  if (!supabaseUrl || !anonKey || !serviceKey || !tossSecret) {
    return new Response(JSON.stringify({ error: "Server env not configured" }), {
      status: 500,
      headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  const authHeader = req.headers.get("Authorization") ?? "";
  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData?.user) {
    return new Response(JSON.stringify({ error: "로그인이 필요합니다." }), {
      status: 401,
      headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  const body = await req.json().catch(() => ({}));
  const paymentKey = String(body?.paymentKey ?? "").trim();
  const orderId = String(body?.orderId ?? "").trim();
  const plan = String(body?.plan ?? "").toLowerCase();
  const amount = Number(body?.amount);

  if (!paymentKey || !orderId || !(plan in PLAN_PRICES) || amount !== PLAN_PRICES[plan]) {
    return new Response(JSON.stringify({ error: "결제 요청 값이 올바르지 않습니다." }), {
      status: 400,
      headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  const basicAuth = btoa(`${tossSecret}:`);
  const confirmRes = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${basicAuth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ paymentKey, orderId, amount }),
  });
  const confirmData = await confirmRes.json().catch(() => ({}));
  if (!confirmRes.ok) {
    return new Response(
      JSON.stringify({ error: confirmData?.message || `결제 승인 실패 (HTTP ${confirmRes.status})` }),
      { status: confirmRes.status, headers: { ...CORS, "Content-Type": "application/json" } },
    );
  }

  const admin = createClient(supabaseUrl, serviceKey);
  const expiresAt = new Date(Date.now() + 31 * 24 * 60 * 60 * 1000).toISOString();
  const { error: dbErr } = await admin
    .from("profiles")
    .update({
      plan,
      plan_expires_at: expiresAt,
      ai_credits: PLAN_CREDITS[plan] ?? 0,
      provider_customer_id: `toss:${orderId}`,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userData.user.id);

  if (dbErr) {
    return new Response(JSON.stringify({ error: dbErr.message }), {
      status: 500,
      headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ ok: true, plan, ai_credits: PLAN_CREDITS[plan] ?? 0, expiresAt }),
    { headers: { ...CORS, "Content-Type": "application/json" } },
  );
});
