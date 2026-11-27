#!/bin/sh
# Installs the DTEC Reclamation quote relay on the home server. Run it yourself:
#   ssh -t marcopierrewhite sh ~/dtec-quote/install.sh
# It does three things:
#   1. makes ~/.config/dtec-quote/quote.env (random shared secret + recipients), if missing
#   2. installs + starts the user service dtec-quote (dtec_quote.py serve, 127.0.0.1:8093)
#   3. opens Tailscale Funnel on port 10000 -> 127.0.0.1:8093
#      (separate from the Monday button's 8443; the internet reaches ONLY this relay)
# Undo:  systemctl --user disable --now dtec-quote ; sudo tailscale funnel --https=10000 off
set -e
ENVF="$HOME/.config/dtec-quote/quote.env"
umask 077
mkdir -p "$HOME/.config/dtec-quote" "$HOME/dtec-quote/logs"
if [ ! -f "$ENVF" ]; then
  python3 - "$ENVF" <<'PY'
import secrets, sys
open(sys.argv[1], "w").write(
    "QUOTE_SECRET=" + secrets.token_hex(32) + "\n"
    "QUOTE_TO=estimating@trustdtec.com,pedro@trustdtec.com\n"
    "QUOTE_FROM_NAME=DTEC Reclamation Website\n"
    "SMTP_ENV=~/.config/goformz/smtp.env\n")
PY
fi
chmod 600 "$ENVF"

mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/dtec-quote.service" <<'EOF'
[Unit]
Description=DTEC Reclamation website quote relay (Vercel -> email)
After=network-online.target

[Service]
WorkingDirectory=%h/dtec-quote
ExecStart=/usr/bin/python3 %h/dtec-quote/dtec_quote.py serve 8093
Restart=always
RestartSec=5
StandardOutput=append:%h/dtec-quote/logs/relay.log
StandardError=append:%h/dtec-quote/logs/relay.log

[Install]
WantedBy=default.target
EOF
systemctl --user daemon-reload
systemctl --user enable --now dtec-quote.service
sleep 1
echo "service: $(systemctl --user is-active dtec-quote.service)"

tailscale funnel --bg --https=10000 http://127.0.0.1:8093 2>/dev/null || sudo tailscale funnel --bg --https=10000 http://127.0.0.1:8093
tailscale funnel status
echo
echo "Public URL for Vercel (QUOTE_RELAY_URL): https://$(tailscale status --json | python3 -c 'import json,sys;print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))'):10000/quote"
