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

## Approved palette (Jose OK'd 11-27)
See `src/styles/global.css` — the ONE place colors live. Names follow the training app
(`components/handbook/theme.ts` in `dtec-training`). trustdtec.com uses the same charcoal
`#2D2926` and a yellow `#D4C304` (app: `#C9B10A`), fonts Arvo (headings) + Open Sans (body).

| Wireframe role | Token |
|---|---|
| Dark background (hero overlay, quote CTA, footer) | `charcoal` |
| Primary brand (guarantee block, "We seed" bar) | `panel` / `charcoal` |
| Accent / CTA (buttons, eyebrows, warm-season) | `yellow` (dark text on it) |
| Secondary accent (cool-season) | `teal` from trustdtec.com — flagged with `<Confirm>` |
| Light page background | `lightGray` |
| Muted band | `muted` |

Logo: `public/images/dtec_30_years.png`. `site.yearsBadge = 30` everywhere years appear.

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
