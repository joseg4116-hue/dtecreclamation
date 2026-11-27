# DTEC Reclamation site

Astro + Tailwind v4, static. Spec: `docs/BUILD_SPEC.md`. Who's doing what: `docs/AGENT_LOG.md`.

```bash
npm install
npm run dev      # http://localhost:4321 — yellow CONFIRM badges visible
npm run build    # production build in dist/ — badges hidden
PUBLIC_SHOW_CONFIRM=true npm run build   # preview build with badges
```

## Editing text
All copy lives in `src/data/` (`site.ts`, `home.ts`, `growth.ts`). Inside any string:
`**bold**`, `[[text|note]]` = still needs confirming (badge in dev), `{years}` = years badge.

## Colors and fonts
Only in `src/styles/global.css`, matching trustdtec.com + the DTEC Stormwater training app.
