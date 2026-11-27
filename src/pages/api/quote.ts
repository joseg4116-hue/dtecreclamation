// POST /api/quote — runs as a Vercel Function (everything else on the site stays static).
// Receives the quote form as JSON and emails it to the estimating team through Resend.
// Plan sheets don't pass through here: the browser uploads them straight to Vercel Blob
// (see /api/plan-upload) and sends only the link, so the 4.5 MB function limit never applies.
//
// Env (Vercel project settings → Environment Variables):
//   RESEND_API_KEY  — Resend API key
//   QUOTE_FROM      — verified sender, e.g. "DTEC Reclamation <quotes@trustdtec.com>"
//   QUOTE_TO        — comma-separated recipients
import type { APIRoute } from "astro";

export const prerender = false;

const MAX = { name: 120, contact: 160, site: 300 };
const BLOB_HOST = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const env = import.meta.env;
  const apiKey = env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const from = env.QUOTE_FROM ?? process.env.QUOTE_FROM;
  const to = (env.QUOTE_TO ?? process.env.QUOTE_TO ?? "")
    .split(",")
    .map((s: string) => s.trim())
    .filter(Boolean);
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

  if (!apiKey || !from || to.length === 0) {
    return done(503, { ok: false, error: "Quote email is not configured yet." });
  }

  // Honeypot + "filled in faster than a human could" check. Bots get a fake success.
  const elapsed = Number(data.elapsedMs ?? 0);
  if (data.botcheck || (elapsed > 0 && elapsed < 2500)) return done(200, { ok: true });

  const field = (k: keyof typeof MAX) => String(data[k] ?? "").trim().slice(0, MAX[k]);
  const name = field("name");
  const contact = field("contact");
  const site = field("site");
  if (!name || !contact || !site) return done(422, { ok: false, error: "Please fill in name, contact and site." });

  const planUrl = typeof data.planUrl === "string" && BLOB_HOST.test(data.planUrl) ? data.planUrl : "";
  const planName = String(data.planName ?? "").slice(0, 200);
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : undefined;

  const rows: [string, string][] = [
    ["Name", name],
    ["Email or phone", contact],
    ["Site / project", site],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#2d2926">New DTEC Reclamation quote request</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666"><b>${k}</b></td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("")}
      <tr><td style="padding:6px 12px 6px 0;color:#666"><b>Plan sheet</b></td><td style="padding:6px 0">${
        planUrl ? `<a href="${esc(planUrl)}">${esc(planName || "Download plan sheet")}</a>` : "None attached"
      }</td></tr>
    </table>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#999">Sent from the quote form on the DTEC Reclamation website.</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\nPlan sheet: ${planUrl || "none"}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      subject: `Quote request: ${site.slice(0, 80)}`,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return done(502, { ok: false, error: "Could not send right now." });
  }
  return done(200, { ok: true });
};
