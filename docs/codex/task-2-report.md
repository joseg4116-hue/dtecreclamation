# Task 2 report

Added `integrations/confirm-check.mjs`. It uses the Astro compiler and TypeScript to parse source files. It reports syntactic flags, including conditional usages, before route generation.

```bash
npm ci
node integrations/confirm-check.mjs
CONFIRM_STRICT=1 node integrations/confirm-check.mjs
node --input-type=module -e 'import { build } from "astro"; import confirmCheck from "./integrations/confirm-check.mjs"; await build({ integrations: [confirmCheck()] });'
CONFIRM_STRICT=1 node --input-type=module -e 'import { build } from "astro"; import confirmCheck from "./integrations/confirm-check.mjs"; await build({ integrations: [confirmCheck()] });'
```

On the branch base, the CLI and Astro hook reported 12 flags. Both strict commands should exit nonzero until the flags are cleared.

Claude Code can enable the integration with this config change.

```diff
--- a/astro.config.mjs
+++ b/astro.config.mjs
@@
 import tailwindcss from "@tailwindcss/vite";
+import confirmCheck from "./integrations/confirm-check.mjs";
@@
   output: "static",
+  integrations: [confirmCheck()],
```

No open questions for Jose.

## Fixes round 1

Rebased onto `1325045` and moved agent log updates to `codex/agent-log`. Declared `@astrojs/compiler@2.13.1` and `typescript@5.9.3` as pinned development dependencies. No package versions changed. The resolver reads local TypeScript modules without executing them and follows imported identifiers and dotted paths through object literals. Computed values and component props still display their expression with an `(unresolved)` suffix.

Rerun the CLI and Astro build commands above. Both strict commands now exit nonzero with 13 flags on this base. Compare the package and agent-log diffs with these commands.

```bash
git diff origin/main HEAD -- package.json package-lock.json
git diff --exit-code origin/main HEAD -- docs/AGENT_LOG.md
```

### Before on main at `1325045`

```text
File                                        Line  Note
src/components/home/Audience.astro          50    OK to show?
src/components/home/Audience.astro          73    Testimonial placeholder — remove the block if none is approved before launch
src/components/home/Guarantee.astro         35    g.packetConfirm
src/components/home/Hero.astro              37    Hero video not in yet — public/media/hero-hydroseed.mp4
src/components/home/MixTiming.astro         15    mix.titleConfirm
src/components/home/MixTiming.astro         25    mix.colorConfirm
src/components/shared/GrowthTimeline.astro  28    confirm
src/components/shared/QuoteForm.astro       24    Form endpoint not set — add PUBLIC_FORM_ENDPOINT to .env
src/data/home.ts                            43    Confirm acreage method
src/data/home.ts                            92    Confirm establishment timeframe
src/data/home.ts                            95    Confirm check-in terms
src/data/home.ts                            96    Confirm spot-reseeding terms
src/data/home.ts                            99    Confirm cover target
```

### After on main at `1325045`

```text
File                                        Line  Note
src/components/home/Audience.astro          50    OK to show?
src/components/home/Audience.astro          73    Testimonial placeholder — remove the block if none is approved before launch
src/components/home/Guarantee.astro         35    Confirm final guarantee terms (Joel sign-off)
src/components/home/Hero.astro              37    Hero video not in yet — public/media/hero-hydroseed.mp4
src/components/home/MixTiming.astro         15    Wireframe has no visible Steps 1 & 2 — keep the numbering?
src/components/home/MixTiming.astro         25    Cool-season color (teal, from trustdtec.com) — not in the training app palette
src/components/shared/GrowthTimeline.astro  28    confirm (unresolved)
src/components/shared/QuoteForm.astro       24    Form endpoint not set — add PUBLIC_FORM_ENDPOINT to .env
src/data/home.ts                            43    Confirm acreage method
src/data/home.ts                            92    Confirm establishment timeframe
src/data/home.ts                            95    Confirm check-in terms
src/data/home.ts                            96    Confirm spot-reseeding terms
src/data/home.ts                            99    Confirm cover target
```
