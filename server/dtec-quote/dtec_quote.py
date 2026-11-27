#!/usr/bin/env python3
"""DTEC Reclamation quote relay — runs on the home server (marcopierrewhite).

The website's Vercel function (/api/quote) signs each quote and POSTs it here through
Tailscale Funnel. This service checks the signature, logs the quote, and emails it with
the Gmail account already used by the WO checker (~/.config/goformz/smtp.env).

  POST /quote    JSON body, headers X-DTEC-Timestamp + X-DTEC-Signature
                 signature = hex HMAC-SHA256(QUOTE_SECRET, f"{timestamp}.{raw_body}")
  GET  /health   "ok"

Config: ~/.config/dtec-quote/quote.env
  QUOTE_SECRET=...            shared with Vercel (QUOTE_RELAY_SECRET)
  QUOTE_TO=a@x.com,b@x.com    recipients
  QUOTE_FROM_NAME=DTEC Reclamation Website
  SMTP_ENV=~/.config/goformz/smtp.env   (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)
Stdlib only. Usage: dtec_quote.py serve [port]   |   dtec_quote.py test   (emails a sample quote)
"""
import hashlib, hmac, html, json, os, re, smtplib, sys, time
from email.message import EmailMessage
from email.utils import formataddr
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOME = Path.home()
CONF = HOME / ".config/dtec-quote/quote.env"
LOG = HOME / "dtec-quote/quotes.jsonl"
MAX_BODY = 64 * 1024
MAX_SKEW = 300  # seconds
LIMITS = {"name": 120, "contact": 160, "site": 300, "planName": 200, "planUrl": 500}
BLOB_URL = re.compile(r"^https://[a-z0-9]+\.public\.blob\.vercel-storage\.com/")
EMAIL = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def load_env(path):
    env = {}
    p = Path(os.path.expanduser(str(path)))
    if p.exists():
        for line in p.read_text().splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def config():
    env = load_env(CONF)
    smtp = load_env(env.get("SMTP_ENV", "~/.config/goformz/smtp.env"))
    return env, smtp


def clean(q):
    out = {k: str(q.get(k, "") or "").strip()[:n] for k, n in LIMITS.items()}
    if out["planUrl"] and not BLOB_URL.match(out["planUrl"]):
        out["planUrl"] = ""
    return out


def send_quote(q, env, smtp):
    to = [a.strip() for a in env.get("QUOTE_TO", "").split(",") if a.strip()]
    if not to:
        raise RuntimeError("QUOTE_TO not set")
    msg = EmailMessage()
    msg["Subject"] = f"Quote request: {q['site'][:80]}"
    msg["From"] = formataddr((env.get("QUOTE_FROM_NAME", "DTEC Reclamation Website"), smtp["SMTP_USER"]))
    msg["To"] = ", ".join(to)
    if EMAIL.match(q["contact"]):
        msg["Reply-To"] = q["contact"]
    plan = q["planUrl"]
    rows = [("Name", q["name"]), ("Email or phone", q["contact"]), ("Site / project", q["site"])]
    text = "\n".join(f"{k}: {v}" for k, v in rows) + f"\nPlan sheet: {plan or 'none'}\n"
    msg.set_content("New DTEC Reclamation quote request\n\n" + text)
    e = html.escape
    plan_html = f'<a href="{e(plan)}">{e(q["planName"] or "Download plan sheet")}</a>' if plan else "None attached"
    msg.add_alternative(
        '<h2 style="font-family:Arial,sans-serif;color:#2d2926">New DTEC Reclamation quote request</h2>'
        '<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">'
        + "".join(f'<tr><td style="padding:6px 12px 6px 0;color:#666"><b>{k}</b></td><td>{e(v)}</td></tr>' for k, v in rows)
        + f'<tr><td style="padding:6px 12px 6px 0;color:#666"><b>Plan sheet</b></td><td>{plan_html}</td></tr></table>'
        '<p style="font-family:Arial,sans-serif;font-size:12px;color:#999">Sent from the quote form on the DTEC Reclamation website.</p>',
        subtype="html",
    )
    with smtplib.SMTP_SSL(smtp.get("SMTP_HOST", "smtp.gmail.com"), int(smtp.get("SMTP_PORT", 465)), timeout=60) as s:
        s.login(smtp["SMTP_USER"], smtp["SMTP_PASS"])
        s.send_message(msg)


def log(entry):
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with LOG.open("a") as f:
        f.write(json.dumps(entry) + "\n")


class Handler(BaseHTTPRequestHandler):
    server_version = "dtec-quote"

    def reply(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/health":
            return self.reply(200, {"ok": True})
        self.reply(404, {"ok": False})

    def do_POST(self):
        if self.path != "/quote":
            return self.reply(404, {"ok": False})
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_BODY:
            return self.reply(413, {"ok": False})
        raw = self.rfile.read(n)
        env, smtp = config()
        secret = env.get("QUOTE_SECRET", "").encode()
        ts = self.headers.get("X-DTEC-Timestamp", "")
        sig = self.headers.get("X-DTEC-Signature", "")
        if not secret or not ts.isdigit() or abs(time.time() - int(ts) / 1000) > MAX_SKEW:
            return self.reply(401, {"ok": False})
        want = hmac.new(secret, ts.encode() + b"." + raw, hashlib.sha256).hexdigest()
        if not hmac.compare_digest(want, sig):
            return self.reply(401, {"ok": False})
        try:
            q = clean(json.loads(raw))
        except Exception:
            return self.reply(400, {"ok": False})
        if not (q["name"] and q["contact"] and q["site"]):
            return self.reply(422, {"ok": False})
        entry = {"at": time.strftime("%Y-%m-%d %H:%M:%S"), **q, "sent": False}
        try:
            send_quote(q, env, smtp)
            entry["sent"] = True
            self.reply(200, {"ok": True})
        except Exception as ex:  # logged so nothing is lost; the watchdog can resend
            entry["error"] = f"{type(ex).__name__}: {ex}"[:300]
            self.reply(502, {"ok": False})
        finally:
            log(entry)

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (time.strftime("%Y-%m-%d %H:%M:%S"), fmt % args))


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "serve"
    if cmd == "serve":
        port = int(sys.argv[2]) if len(sys.argv) > 2 else 8093
        ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
    elif cmd == "test":
        env, smtp = config()
        to = sys.argv[2] if len(sys.argv) > 2 else smtp.get("MAIL_TO", "")
        send_quote(clean({"name": "TEST — ignore", "contact": "test@example.com", "site": "Test site (dtec_quote.py test)"}),
                   {**env, "QUOTE_TO": to}, smtp)
        print("test email sent to", to)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
