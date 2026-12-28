// POST /api/quote — runs as a Vercel Function (everything else on the site stays static).
// Validates the quote form, then forwards it — signed with HMAC — to the DTEC home server's quote
// relay (server/dtec-quote/dtec_quote.py, via Tailscale Funnel), which emails Pedro
// from the same Gmail account the WO checker uses. No third-party email service needed.
// Plan sheets don't pass through here: the browser uploads them straight to Vercel Blob
// (see /api/plan-upload) and sends only the link, so the 4.5 MB function limit never applies.
//
// Env (Vercel project settings → Environment Variables):
//   QUOTE_RELAY_URL     — e.g. https://marcopierrewhite.<tailnet>.ts.net:10000/quote
//   QUOTE_RELAY_SECRET  — same value as QUOTE_SECRET in the server's ~/.config/dtec-quote/quote.env
import type { APIRoute } from "astro";
import { createHmac } from "node:crypto";

export const prerender = false;

const MAX = { name: 120, contact: 160, site: 300 };
const BLOB_HOST = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export const POST: APIRoute = async ({ request }) => {
  const env = import.meta.env;
  const relayUrl = env.QUOTE_RELAY_URL ?? process.env.QUOTE_RELAY_URL;
  const secret = env.QUOTE_RELAY_SECRET ?? process.env.QUOTE_RELAY_SECRET;
  // JSON from the JS form, or a plain form POST when JavaScript is off (text fields only).
  const isForm = !(request.headers.get("content-type") ?? "").includes("application/json");
  let data: Record<string, unknown>;
  try {
    data = isForm ? Object.fromEntries(await request.formData()) : await request.json();
  } catch {
    return json(400, { ok: false, error: "Bad request." });
  }
  const done = (status: number, body: Record<string, unknown>) =>
    isForm ? Response.redirect(new URL(`/?quote=${body.ok ? "sent" : "error"}#quote`, request.url), 303) : json(status, body);

  if (!relayUrl || !secret) {
    return done(503, { ok: false, error: "Quote email is not configured yet." });
  }

  // Honeypot: bots get a fake success. "Too fast for a human" gets a visible error instead, so a real
  // person with browser autofill is told to call or can send again, never silently dropped.
  if (data.botcheck) return done(200, { ok: true });
  const elapsed = Number(data.elapsedMs ?? 0);
  if (elapsed > 0 && elapsed < 2500) return done(429, { ok: false, error: "Please try again." });

  const field = (k: keyof typeof MAX) => String(data[k] ?? "").trim().slice(0, MAX[k]);
  const name = field("name");
  const contact = field("contact");
  const site = field("site");
  if (!name || !contact || !site) return done(422, { ok: false, error: "Please fill in name, contact and site." });

  const planUrl = typeof data.planUrl === "string" && BLOB_HOST.test(data.planUrl) ? data.planUrl : "";
  const planName = String(data.planName ?? "").slice(0, 200);
  const body = JSON.stringify({ name, contact, site, planUrl, planName });
  const ts = String(Date.now());
  const signature = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");

  let res: Response;
  try {
    res = await fetch(relayUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-DTEC-Timestamp": ts, "X-DTEC-Signature": signature },
      body,
      signal: AbortSignal.timeout(20000),
    });
  } catch (err) {
    console.error("Quote relay unreachable", err);
    return done(502, { ok: false, error: "Could not send right now." });
  }
  if (!res.ok) {
    console.error("Quote relay error", res.status);
    return done(502, { ok: false, error: "Could not send right now." });
  }
  return done(200, { ok: true });
};
