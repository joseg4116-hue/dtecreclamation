# Prompt for Codex — DTEC Reclamation site helper tasks

> Paste everything below the line into Codex, with the `dtec-reclamation` repo open.

---

You are helping build the **DTEC Reclamation** marketing site with a second agent (Claude Code),
which owns the main build. Jose is the project lead and reviews everything. Read this whole
prompt before you touch anything.

## 1. Project in one paragraph
DTEC Reclamation is the seeding/revegetation division of Down to Earth Compliance (Aurora, CO;
parent site trustdtec.com). It does seeding, mulch and hydroseeding (never list erosion control
blankets as a reclamation service). The site is **Astro + Tailwind v4, fully static**, deployed
later on Vercel. Full spec: `docs/BUILD_SPEC.md`. Approved home page wireframe:
`docs/Down_To_Earth_Compliance___Website_Wireframe.pdf`.

## 2. Who owns what (hard rules)
**Claude Code owns, you must NOT edit:**
- `src/styles/global.css` (colors, fonts, tokens)
- `src/data/**` and `src/content/**` (all site copy)
- `src/components/**` EXCEPT the one file assigned to you below
- `src/pages/**`, `src/layouts/**`, `astro.config.mjs`, `package.json` (ask first, see §5)

**You own (create/edit freely):**
- `scripts/**`
- `integrations/**`
- `src/components/shared/ComparisonTable.astro`
- `docs/codex/**` (your notes and reports)

If a task needs a change outside your folders, **don't make it**. Write the exact change you
need in your report (§5), and Claude Code will apply it.

## 3. Content rules
- Do **not** write marketing copy, stats, client names, testimonials or certifications. Use
  obvious placeholders like `Lorem` or `[PLACEHOLDER]`.
- Don't invent colors. If you need styling, use only the existing CSS tokens / Tailwind theme
  names from `src/styles/global.css` (e.g. `bg-charcoal`, `text-yellow`, `border-border`).
  Never hard-code hex values.
- No new runtime dependencies without asking. Dev-only tools are OK if justified in the report.

## 4. Your tasks (do them in order, one branch each)

### Task 1 — Media encoding script → branch `codex/media-script`
`scripts/encode-media.sh <input-video> <slot-name>` that writes into `public/media/`:
- `<slot>.mp4`: H.264, yuv420p, `+faststart`, CRF ~23, max 1920 px wide, AAC audio
  (add a `--mute` flag that strips audio; the hero clip is muted)
- `<slot>.webm`: VP9, comparable quality
- `<slot>-poster.jpg`: frame at ~1 s, same size, quality ~80
- `<slot>.vtt`: a caption stub (`WEBVTT` header and one example cue) **only if** `--captions`
  is passed. Never overwrite an existing `.vtt`.
- Print the output file sizes at the end. Fail clearly if `ffmpeg` is missing.
- Valid slot names: `hero-hydroseed, drill-pass, broadcast, crimper, hydromulch,
  pedro-established, what-we-do`. Reject anything else.
- Add `scripts/README.md` with usage and examples.
Test it on a short generated clip (`ffmpeg -f lavfi -i testsrc=...`), then delete the test
outputs.

### Task 2 — `<Confirm>` build check → branch `codex/confirm-check`
`integrations/confirm-check.mjs`: an Astro integration (`astro:build:start` hook) that:
- scans `src/**/*.{astro,ts,md,mdx}` for two kinds of flags:
  1. `<Confirm note="...">` component usages (in `.astro` files)
  2. `[[text|note]]` markers inside copy strings (mostly `src/data/*.ts`), which are rendered
     by `src/components/shared/Rich.astro`. `[[ |note]]` (blank text) is valid too.
  For `<Confirm note={someVar}>` where the note is a variable, report the expression as-is.
  Skip `src/components/shared/Confirm.astro` and `Rich.astro` themselves (their comments
  mention the syntax).
- prints a yellow warning table: file, line, and the note
- if `process.env.CONFIRM_STRICT === "1"`, fails the build when any are found
- also exports a plain function usable from a CLI: `node integrations/confirm-check.mjs`
Don't register it in `astro.config.mjs` yourself. Put the one-line registration in your
report instead.

### Task 3 — Quote form service research → branch `codex/form-research` (docs only)
The quote form fields are: Name, Email or phone, Site address or project name, **optional plan
sheet upload** (PDF, often 5–25 MB). Compare **Web3Forms, Formspree, Netlify Forms** and a
**Vercel serverless function + email API (e.g. Resend)** on:
- file upload support and size limit, on free vs paid tiers (with current prices)
- monthly submission limit
- spam protection (honeypot, captcha options)
- works on a static Astro site hosted on **Vercel** (Netlify Forms needs Netlify hosting, so
  call that out)
Cite each vendor's pricing/docs URL. Recommend one. Write it in `docs/codex/form-research.md`
and include a minimal working HTML `<form>` example for the recommended option, with the
key coming from `import.meta.env.PUBLIC_FORM_KEY`.

### Task 4 — Responsive comparison table → branch `codex/comparison-table`
`src/components/shared/ComparisonTable.astro`:
- props: `columns: { key: string; label: string }[]`, `rows: Record<string, string>[]`,
  optional `caption`
- ≥ 768 px: a real `<table>` with `<caption>`, `<th scope="col">`, and the first cell of each
  row as `<th scope="row">`
- < 768 px: the same data as stacked cards (label / value pairs), **no horizontal scroll**
- one markup source (don't duplicate the data in two DOM trees if you can avoid it; if you
  must, hide the inactive one from screen readers correctly)
- style only with existing tokens (§3)
- add `src/pages/dev/comparison-table.astro` **only** in your branch as a demo page with
  placeholder rows (Method | Best for | Slope | Equipment access | Relative cost). Mark it
  `// DEV DEMO — Claude Code will remove before merge`.

## 5. How we communicate (required)
- Before starting a task, add a line to `docs/AGENT_LOG.md` under **In progress**:
  `- [Codex] Task N — <branch> — started <date>`
- When you finish, move it to **Done** and write `docs/codex/task-N-report.md` with:
  - what you built (files)
  - how to test it (exact commands)
  - anything you need Claude Code to change outside your folders (exact diff)
  - open questions for Jose
- One branch per task, small commits, messages like `codex: add media encode script`.
  End each commit message with `Co-Authored-By: Codex <noreply@openai.com>`.
- **Never push to `main`, never force-push, never rebase someone else's branch.** Jose or
  Claude Code merges.
- Always `git fetch` and branch from the latest `origin/main`.
- If something in this prompt conflicts with the repo, stop and write the question in your
  report instead of guessing.
