// Supabase Edge Function: billing-webhook
// Verifies HMAC-SHA256 signature (Lemon Squeezy style) and updates profiles.plan / ai_credits.
// Secrets required: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, BILLING_WEBHOOK_SECRET

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PLAN_CREDITS: Record<string, number> = {
  pro: 50,
  team: 250,
};

async function verifyHmacSha256(body: string, signature: string, secret: string): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (hex.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const secret = Deno.env.get("BILLING_WEBHOOK_SECRET") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (!secret || !supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: "Server env not configured" }), { status: 500 });
  }

  const rawBody = await req.text();
  const sig = req.headers.get("x-signature") ?? "";
  const valid = await verifyHmacSha256(rawBody, sig, secret);
  if (!valid) {
    return new Response(JSON.stringify({ error: "Invalid signature" }), { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400 });
  }

  const meta = (payload.meta ?? {}) as Record<string, unknown>;
  const customData = (meta.custom_data ?? {}) as Record<string, unknown>;
  const userId = String(customData.user_id ?? "");
  const eventName = String(meta.event_name ?? "");
  const plan = String(customData.plan ?? "pro").toLowerCase();

  if (!userId || !["pro", "team"].includes(plan)) {
    return new Response(JSON.stringify({ ok: true, skipped: "Missing user_id or invalid plan" }), {
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(supabaseUrl, serviceKey);

  if (["subscription_created", "subscription_updated", "order_created"].includes(eventName)) {
    const expiresAt = new Date(Date.now() + 31 * 24 * 60 * 60 * 1000).toISOString();
    const { error } = await supabase
      .from("profiles")
      .update({
        plan,
        plan_expires_at: expiresAt,
        ai_credits: PLAN_CREDITS[plan] ?? 0,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  } else if (["subscription_cancelled", "subscription_expired"].includes(eventName)) {
    const { error } = await supabase
      .from("profiles")
      .update({
        plan: "free",
        plan_expires_at: null,
        ai_credits: 0,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true, event: eventName, plan }), {
    headers: { "Content-Type": "application/json" },
  });
});
