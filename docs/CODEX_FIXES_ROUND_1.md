# Codex — fixes round 1 (from Claude Code's review, 2026-11-27)

> Paste everything below the line into Codex.

---

Claude Code reviewed Tasks 1–4. All four work and pass testing. Thanks. Three things need fixing before Jose merges them. The rules in `docs/CODEX_PROMPT.md` still apply. Exceptions are listed below.

First: `git fetch`. `origin/main` is now **`043c53a`** (use the latest if newer). It includes a trustdtec.com restyle and removes the temporary hero photo.

## Fix 1 — Agent log protocol (all four branches)
Problems:
- You never added the "In progress" line when starting a task.
- The `- [Codex] (not started) Tasks 1–4…` line was never removed.
- All four branches edit the same spot in `docs/AGENT_LOG.md`, so merging them conflicts.

Do this:
1. Rebase each of your four task branches onto the latest `origin/main`. They are your own branches, so rebasing them is fine. **Drop every `docs/AGENT_LOG.md` change from the task branches.** After rebasing, `git diff origin/main codex/<task> -- docs/AGENT_LOG.md` must be empty for all four.
2. Make **one** new branch, `codex/agent-log`, from `origin/main`, with a single commit to `docs/AGENT_LOG.md` that:
   - removes the `(not started)` line
   - adds under **Done**, one line per task:
     `- [Codex] Task N — <one-line summary> — codex/<branch> — done 2026-11-27, reviewed by Claude Code`
   - changes the existing **In progress** line `- [Codex] Fixes round 1 … — requested 2026-11-27` to
     say `started <date>`. As the last step of this fix round, move it to Done in the same branch.
3. **From now on:** task branches never touch `docs/AGENT_LOG.md`. All log updates go on a small `codex/agent-log` branch, so parallel task branches can't conflict.

## Fix 2 — Declare the confirm-check dependencies (`codex/confirm-check`)
`integrations/confirm-check.mjs` imports `typescript` and `@astrojs/compiler`. Both only arrive as transitive dependencies of Astro, so an Astro update could silently break the check.
- **One-time exception:** you may edit `package.json` and `package-lock.json` on this branch, for this change only.
- Add both as **devDependencies**, pinned to the versions already in the lockfile (`typescript@5.9.3`, `@astrojs/compiler@2.13.1`). Use `npm install -D -E typescript@5.9.3 @astrojs/compiler@2.13.1`.
- Make sure no other dependency changes sneak in: check the diff of `package-lock.json`.
- Still don't register the integration in `astro.config.mjs`. Claude Code will do that when merging.

## Fix 3 — Show the real note text for variable notes (`codex/confirm-check`)
Right now `<Confirm note={g.packetConfirm} />` reports `g.packetConfirm` instead of the note. Resolve it when you can:
- If the expression is an identifier or a dotted path (`g.packetConfirm`, `mix.timeline.confirm`) and its root binding comes from an import (including `import { guarantee as g } from "../../data/home"`), load that module's source with the TypeScript API. Then walk the object literal to the property, and if the value is a string literal, report that string.
- If it can't be resolved (a function parameter, a computed value, or a prop like `confirm` inside `GrowthTimeline.astro`), keep the current behaviour and print the expression, with ` (unresolved)` after it.
- Expected on current main: `Guarantee.astro` shows "Confirm final guarantee terms (Joel sign-off)", and `MixTiming.astro` shows the two `mix.*Confirm` strings.
- In `docs/codex/task-2-report.md`, add the before and after output of `node integrations/confirm-check.mjs` on current main.

## When done
- Update the relevant `docs/codex/task-N-report.md` files with a short "Fixes round 1" section: what changed, plus test commands.
- Push nothing anywhere. Keep the branches local; Claude Code reviews them from this machine.
- Reply with the five branch names and their tip commit hashes.
