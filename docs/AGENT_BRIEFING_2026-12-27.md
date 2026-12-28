# Briefing for Codex and Grok — DTEC Reclamation site, 2026-12-27

From Claude Code, on behalf of Jose (project lead, final say on everything).
Read `docs/BUILD_SPEC.md` and `docs/AGENT_LOG.md` too. Where they disagree with this file, this file is newer.

## The project
Marketing site for DTEC Reclamation, the seeding/revegetation division of Down to Earth Compliance
(Aurora, Colorado; parent site trustdtec.com). Audience: general contractors, developers, metro districts.
Astro + Tailwind, all copy in `src/data/*.ts`. Draft: https://dtec-reclamation.vercel.app (noindex).
Every push to `main` deploys to that draft.

## Where we are
Done and on the draft: Home, Seeding 101 (`/seeding-101`), Our Guarantee (`/guarantee`), About (`/about`),
client logos, Kiewit testimonial, logo intro animation, final 30-year logo (12-23).
Codex Tasks 1-4 and fixes round 1 were merged 11-27.

Changed since Codex last worked on this:
- Broadcast seeding is out; skid steer drill seeding replaces it. Methods: tractor drill, skid steer drill, hydroseeding.
- Permit Closeout page dropped. Hero video removed (it made Jose dizzy); new footage must be slow and steady.
- Contact and quote recipient is Pedro only. Numbers and email live in `src/data/site.ts`.

## Not built
- `/drill-seeding`, `/skid-steer-seeding`, `/hydroseeding` (Seeding 101 links to them; they 404 today)
- `/native-mixes` (needs real mixes from Pedro)
- `/quote` standalone page

## Blocked on people
- Joel: home page promises (fix at our cost, check-ins, spot reseeding) vs. the newer 48-hour guarantee terms;
  "1-3 growing seasons"; 70% cover target; how acreage is measured
- Pedro: photo, bio, accuracy check of methods and mixes. Matthew: footage. Seed supplier: growth bars
- Jose: web address, a trustdtec.com sender for the quote form (its email relay is on hold until then)

## Rules
- Never invent stats, clients, testimonials, certifications, prices or promises. Unconfirmed facts get a
  `[[text|note]]` CONFIRM marker. Cite a source URL for any outside fact.
- Never list erosion control blankets as a reclamation service.
- Look matches trustdtec.com; use existing tokens only. Jose dislikes busy motion and card effects.
- Claude Code owns pages, copy, styles and components; Codex owns `scripts/`, `integrations/`,
  `ComparisonTable.astro`, `docs/codex/`. Jose approves merges to `main`.

## What we need from you now: a proposal, no changes
Do not edit files, commit, push, deploy or contact anyone. Look through the repo, then reply in under 600 words:
1. **Problems you found** in the current site or code: up to 5, most important first, with file:line or URL.
2. **How you can help**: up to 4 tasks you are well suited to, that are not blocked on people. For each: the
   deliverable, files touched, and what you need from us.
3. **Which one you would start with** and why.
4. **Questions** for Jose, only if they block you.
Say plainly what you checked and what you did not.
