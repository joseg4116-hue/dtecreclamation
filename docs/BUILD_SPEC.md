# DTEC Reclamation site — build spec (source: Jose's Claude Code build prompt, 2026-11-27)

> Wireframe: `docs/Down_To_Earth_Compliance___Website_Wireframe.pdf` (Joel). Joel's wireframe sets
> section order, copy and layout for the home page. **Colors/fonts come from trustdtec.com + the
> DTEC Stormwater training app, not the wireframe** (Jose, 11-27: "Joel just got us started with
> his vision — we are the developers").

## Context
Marketing site for **DTEC Reclamation**, the seeding/revegetation division of Down to Earth
Compliance (Aurora, CO; parent site trustdtec.com). Services: seeding, mulch, hydroseeding.
**Do not list erosion control blankets as a reclamation service.**

Audience: GCs, developers, metro districts. They skim — tables, graphics, photos, short copy.

Stack: Astro + Tailwind, static output, Git/GitHub. No CMS. All copy in `src/data/*.ts` /
`src/content/*` so non-coders can edit text without touching components.

## Look & feel: match trustdtec.com (~99%), Jose 2026-11-27
Jose: "match the trustdtec.com website more — come close to font, layout to a 99%."
Joel's wireframe still sets **section order and copy**; trustdtec.com sets **everything visual**.

Measured from trustdtec.com's live CSS / computed styles (11-27):
- Header: 40px slate utility bar (phone · email · LinkedIn) → 116px charcoal brand row (white logo,
  Arvo bold caps tagline + teal caps links) → 57px charcoal nav row, Arvo 14px links, 3px yellow
  rule over the current page. Our nav row is sticky and carries Get a Quote.
- Type: Arvo 700 for H1 (60px) and display headings; Arvo 400 for footer column titles (26px);
  Open Sans for everything else. Body 14px/1.7 #666, weight 500. Section titles in the trustdtec
  "label box" (Open Sans Light 35px, white on charcoal) or plain Open Sans 28px. Card heads Open
  Sans 600 20px #535A5B.
- Square corners everywhere. Buttons square, Open Sans 14px with a › chevron, soft shadow.
- Bands: white / gray #E6E8E8 / charcoal / slate. Content width 80% up to 1080px.
- Footer: 5px yellow top rule, charcoal, Contact Us / Quick Links / In a Jam?, yellow links, © bar.
- Cert logos: same files trustdtec.com shows (src/assets/certs), grayscale, flagged until OK'd.

Tokens live ONLY in `src/styles/global.css`: charcoal #2D2926, panel #3A3530, yellow #D4C304
(trustdtec's yellow, replaces the app's #C9B10A), teal #00BAB3, slate #6A7576 (trustdtec #717C7D
darkened a hair for WCAG AA), light-gray #E6E8E8, text #666 / #535A5B / #2D2926.
Cool-season = teal, warm-season = yellow.

Logo: white 30-year logo (`src/assets/dtec_30_years_white.png`, made from the training app's
`dtec_30_years.png`). `site.yearsBadge = 30` everywhere years appear.
Hero: plain charcoal (no photo) until Matthew's clip lands — Jose removed the trustdtec stand-in photo 11-27.

## Quote form (Jose 11-27: Vercel + his home server instead of Resend; to estimating@ + pedro@trustdtec.com)
Replaces the Formspree recommendation in docs/codex/form-research.md.
- `src/pages/api/quote.ts` — Vercel Function; validates, honeypot + timing check, then POSTs the quote
  HMAC-signed (timestamp + body, 5-min window) to the home-server relay.
- `server/dtec-quote/dtec_quote.py` — stdlib relay on marcopierrewhite (user service `dtec-quote`,
  127.0.0.1:8093, Tailscale Funnel :10000). Verifies signature, logs every quote to
  ~/dtec-quote/quotes.jsonl (kept even if email fails), emails via the WO checker's Gmail
  (~/.config/goformz/smtp.env). Install: `ssh -t marcopierrewhite sh ~/dtec-quote/install.sh`.
- `src/pages/api/plan-upload.ts` — browser uploads the plan sheet straight to Vercel Blob
  (PDF/PNG/JPG ≤ 25 MB, random unguessable URL); the email carries the link.
- Vercel env: QUOTE_RELAY_URL, QUOTE_RELAY_SECRET, BLOB_READ_WRITE_TOKEN, PUBLIC_QUOTE_LIVE.
- Trade-off: if the home server is off, quotes fail (visitor is told to call the number in `src/data/site.ts`).

## Site map
| Route | Page | Phase |
|---|---|---|
| `/` | Home (wireframe) | A |
| `/seeding-101` (+ `/drill-seeding`, `/hydroseeding`, `/broadcast-seeding`) | Methods hub + details | B |
| `/native-mixes` | Native mixes & agency specs | B |
| `/guarantee` | Guarantee + sample proof packet (`#packet`) | B |
| `/permit-closeout` | What "established" means | B |
| `/about`, `/quote` | Team / standalone quote form | C |

## Flags — `<Confirm>` component
Yellow dev-only badge, visible in dev + preview, **hidden in production**. Used for: final
guarantee terms; growth bar month ranges; "[1–3 growing seasons]" and "[70%] cover"; check-in and
spot-reseeding terms; each certification/affiliation; any color role without a palette match;
the "Steps 3 & 4" heading. A build-time warning lists every `<Confirm>` left in the code.

## Media plan
**Raw media drop (Pedro, Matthew, others):** Google Drive → DTEC Training APP 2026 → DTEC Reclamation Website → `media/`
(`Videos/`, `Photos/`, `Before & After/`; READ ME FIRST doc has the shot list)
https://drive.google.com/drive/folders/1py_zlfo56u_MnOeip57y7ICBpbhN3EmV
Raw files are pulled from there, encoded with `scripts/encode-media.sh`, then committed into `public/media/`.
Code backups (git bundles): sibling `backup/` folder.

Slots in `public/media/`: `hero-hydroseed.mp4`, `drill-pass.mp4`, `broadcast.mp4`,
`crimper.mp4`, `hydromulch.mp4`, `pedro-established.mp4` (60–90 s, captioned),
`what-we-do.mp4` (30–45 s), `before-*.jpg` / `after-*.jpg`. Each video: H.264 MP4 + WebM +
poster JPG + `.vtt` captions if anyone talks. Lazy-load below the fold.

## Working rules
- Phase A first, run locally, stop for review before Phase B.
- Small commits, clear messages.
- Never make up stats, client names, testimonials or certifications.
- Don't restyle Joel's layout. Targeted changes only.
