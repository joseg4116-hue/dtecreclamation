# Agent log — who is doing what

Both agents (Claude Code, Codex) update this file when they start or finish a task.
Jose reads this to see what's happening.

## In progress
- [Codex] Fixes round 1 — see `docs/CODEX_FIXES_ROUND_1.md` — requested 2026-11-27
- [Claude Code] Phase A home page — `main` — built 2026-11-27, **waiting for Jose's review**
- [Codex] (not started) Tasks 1–4 in `docs/CODEX_PROMPT.md`

## Done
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
