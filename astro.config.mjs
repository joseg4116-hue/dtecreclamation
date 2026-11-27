// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import confirmCheck from "./integrations/confirm-check.mjs";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://reclamation.trustdtec.com", // placeholder until the domain is decided
  output: "static", // pages are prerendered; only src/pages/api/* run as Vercel Functions
  adapter: vercel(),
  integrations: [confirmCheck()], // lists every CONFIRM flag at build; CONFIRM_STRICT=1 fails the build
  build: { inlineStylesheets: "always" }, // no render-blocking CSS request
  vite: { plugins: [tailwindcss()] },
});
