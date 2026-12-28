# Agent log — who is doing what

Both agents (Claude Code, Codex) update this file when they start or finish a task.
Jose reads this to see what's happening.

## ⏸ Paused 2026-11-27 — how to resume
**Draft:** https://dtec-reclamation.vercel.app (Vercel project `dtec-reclamation`). **It IS git-connected:**
every push to `main` auto-deploys to production. Manual deploy also works:
`npx --yes vercel@latest deploy --prod --yes --scope jose-g-projects`.
CONFIRM badges + noindex are on via Vercel env (`PUBLIC_SHOW_CONFIRM`, `PUBLIC_NOINDEX`) — remove at launch.

**Waiting on the team** (Jose emailing them):
- Joel: guarantee terms, "1–3 growing seasons", 70% cover target, check-in / spot-reseed terms, acreage method (drone/GPS), keep "Steps 3 & 4"?, OK to show trustdtec certs
- Pedro: "what established looks like" video (60–90 s) + accuracy check of methods/mixes
- Matthew: landscape 1080p+ hero clip (hydroseeder on slope/pond bank) + method clips + before/after → Drive `DTEC Reclamation Website/media`
- Everyone: approved client logos, one real testimonial, seed-supplier check of growth bars
- Decisions: web address (e.g. reclamation.trustdtec.com?) and a trustdtec.com sender for quote emails

**On hold:** quote email relay (`server/dtec-quote`, copied to the server, not installed) until a trustdtec.com sender
(e.g. alias quotes@trustdtec.com + app password) exists.

**Next build work:** Phase B pages (Seeding 101 + drill/hydro/broadcast, Guarantee, Permit Closeout, Native Mixes),
then Phase C (About, /quote). Possible Codex task: bitrate cap in `scripts/encode-media.sh`.

**Temp hero clip:** Jose's screencast, **committed to the repo** (`public/media/hero-hydroseed.*`, ~11 MB) as of
2026-11-30 because git auto-deploys were wiping it off the draft. Replace with Matthew's footage before launch
(re-encode with `scripts/encode-media.sh <file> hero-hydroseed`, same filenames) and commit the swap.

**One link only:** Jose has shared https://dtec-reclamation.vercel.app with the team. Deploy to production only;
don't hand out preview URLs.

## In progress
- [Codex + Grok] Briefed 2026-12-27 (`docs/AGENT_BRIEFING_2026-12-27.md`); final read-only check of the 12-27 changes
- [Claude Code] Phase A home page — `main` — draft shared 2026-11-27, **waiting for team feedback**

## Done
- [Claude Code + Codex + Grok] Drill, skid steer and hydroseeding info, now animated pop-ups on `/seeding-101` instead of pages (Jose): `Popup.astro` (shared, also used by native mixes), `PopScene.astro` (animated scenes), `MethodPopup.astro`, copy `src/data/methodPages.ts`. Codex researched (`docs/codex/method-pages.md`), Grok listed contractor questions. **Pedro to answer:** hydroseed in one pass or two? Seeding 101 describes one tank mix; CDOT and MHFD want separate passes (2026-12-27)
- [Claude Code] Quote form LIVE, emails Pedro (Jose's OK), sent from Jose's Gmail through the home server; no test was sent to Pedro. Home: 48-hour limit added to 'at our cost'; '1–3 growing seasons' in both Finish Line places (2026-12-27)
- [Codex + Grok] Final check of the 12-27 edits. Fixed by Claude Code: too-fast submits no longer get a fake success, no-JavaScript note on the form, browser Back closes the pop-up. (2026-12-27)
- [Codex] Native mixes research, `docs/codex/native-mixes.md`; checked and edited by Claude Code into `src/data/nativeMixes.ts` (2026-12-27)
- [Claude Code] Jose's 12-27 edits: hero "Seeded, stabilized and inspector approved."; "Open permits cost you money."; drone mention removed; check-ins on request; weather repairs quoted separately; 70% and 1-3 seasons confirmed; Crossland + Lennar logos; "Ready to grow?"; job links and Join Us removed; site visit free; "The planting is where we're not."; native mixes pop-up replaces the /native-mixes page. "What the Inspectors Say" is hidden until Pedro confirms a real quote (`testimonials.quotes` in `about.ts`) (2026-12-27)
- [Claude Code] Home proof points (30 years…, rate & coverage…): original plain look kept (Jose did not like white cards); on mouse-over each one jumps forward bigger and turns yellow (PROOF POINTS in `global.css`) (2026-12-14)
- [Claude Code] About: removed the "sole focus" line copied from trustdtec.com (Jose OK, 2026-12-14)
- [Claude Code] Removed the temporary hero clip from the home page (Jose: it made him dizzy). Hero is the plain charcoal band again; any replacement should be slow and steady — check with Jose first. Old files are in git history + Drive (2026-12-14)
- [Claude Code] About > Join Us: Team Leader replaced by CDL Driver, Operator, Reclamation Specialist (email Pedro to apply; no descriptions yet). Home testimonial = Ben West, Kiewit, from trustdtec.com (2026-12-14)
- [Claude Code] About page (`/about`, copy in `src/data/about.ts`) copied from trustdtec.com; Pedro Valenzuela, Seeding Manager, replaces Jaime — photo + bio placeholder until Jose sends them. Truck photos and "Blankets" left out; "sole focus" line flagged CONFIRM (2026-12-14)
- [Claude Code] Contact email is now pedro@trustdtec.com; quote form goes to Pedro only (repo + server copy of install.sh); Permit Closeout page dropped (menu + plan); client logos added to the home page: Coyote Ridge, Brink Constructors, Brinkmann Constructors, W.E. O'Neil (2026-12-14)
- [Claude Code] Seeding 101 (`/seeding-101`) and Our Guarantee (`/guarantee`) pages built from the 12-14 PDFs, copy as written, in the home page look; copy lives in `src/data/seeding101.ts` + `guarantee.ts`. Main phone site-wide is now Pedro's 970.406.8934 (`src/data/site.ts`). Home page matched to it: "skid steer seeding" replaces "broadcast seeding", heading is now "The mix and the timing". Published to the draft with Jose's OK. Open: home page guarantee/check-in/reseeding wording vs. the new 48-hour terms — Joel to decide (2026-12-14)
- [Claude Code] New DTEC 30 "Field" logo animation as a skippable intro (`public/dtec-intro.js` + `.mp4`, once per browser session, `?intro` replays; remove the one script line in `Base.astro` to turn it off) and the vector 30-year logo in the header (2026-12-13)
- [Claude Code] Temp hero clip committed to git: the push of the motion work auto-deployed from GitHub without it and the video vanished from the draft; promoted the previous CLI deploy, then committed the clip (Jose's call) (2026-11-30)
- [Claude Code] Motion layer on the home page for the team demo: grass divider (`GrassDivider.astro`), scroll reveals + stagger, growth-bar fill, word-by-word reading highlight on the natives quote, hero rise-in + scroll push-in, yellow scroll progress bar, hover lifts. All gated behind `html.motion` (JS on + no reduced-motion) — see `src/scripts/motion.ts` and the MOTION block in `global.css`. Deployed to the draft (2026-11-30)
- [Claude Code] Re-cloned repo onto Jose's PC (old local copy was gone), re-encoded temp hero clip from Drive, redeployed — the video had dropped off the draft (2026-11-30)
- [Claude Code] Draft hosted for team review: https://dtec-reclamation.vercel.app (Vercel project dtec-reclamation, CLI deploys — not linked to GitHub yet; CONFIRM badges on, noindex) (2026-11-27)
- [Claude Code] Header 'Reclamation' only, hero rewritten, seed-tags proof point removed, Trust DTEC certs (2026-11-27)
- [Claude Code] Merged Codex Tasks 1–4 + fixes round 1 into main; Confirm build check registered; demo page removed (2026-11-27)
- [Claude Code] Temp hero clip from Drive encoded with scripts/encode-media.sh, playing on home (local only, not in git) (2026-11-27)
- [Codex] Task 1 — media encoding script — codex/media-script — done 2026-11-27, reviewed by Claude Code
- [Codex] Task 2 — Confirm build check — codex/confirm-check — done 2026-11-27, reviewed by Claude Code
- [Codex] Task 3 — quote form research — codex/form-research — done 2026-11-27, reviewed by Claude Code
- [Codex] Task 4 — responsive comparison table — codex/comparison-table — done 2026-11-27, reviewed by Claude Code
- [Codex] Fixes round 1 — see `docs/CODEX_FIXES_ROUND_1.md` — started 2026-11-27 — done 2026-11-27
- [Claude Code] Reviewed Codex Tasks 1–4 (2026-11-27): all four pass. Tested encode script with ffmpeg, ran confirm-check on current main (13 flag sites, strict mode fails as intended), spot-checked Formspree pricing, rendered table at 1280/375. Trial merge onto main builds clean. Not merged yet — waiting on Jose.
- [Claude Code] Removed temporary trustdtec hero photo at Jose's request (2026-11-27)
- [Claude Code] Restyled home page to match trustdtec.com (header, type, buttons, bands, footer, cert logos). Lighthouse mobile 93–95/100/100/100, desktop 100s. Repo pushed to github.com/joseg4116-hue/dtecreclamation (2026-11-27)
- [Claude Code] Phase A first pass: all 13 sections, 375px clean, Lighthouse mobile 98/100/100/100, desktop 100s (no video yet) (2026-11-27)
- [Claude Code] Palette extracted + approved by Jose (2026-11-27)
- [Claude Code] Old Oct 17 prototype backed up to `~/Documents/Organization-Logs/dtec-reclamation-prototype-2026-10-17.tgz` and replaced (2026-11-27)

## Ownership
| Area | Owner |
|---|---|
| tokens, fonts, `src/data`, `src/content`, pages, layouts, components, config | Claude Code |
| `scripts/`, `integrations/`, `src/components/shared/ComparisonTable.astro`, `docs/codex/` | Codex |
| merges to `main`, final calls on copy/design | Jose |
