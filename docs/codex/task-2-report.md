# Task 2 report

Added `integrations/confirm-check.mjs`. It uses the Astro compiler and TypeScript already available through the npm lockfile. It reports syntactic flags, including conditional usages, before route generation.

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
