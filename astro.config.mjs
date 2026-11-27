// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://reclamation.trustdtec.com", // placeholder until the domain is decided
  output: "static",
  build: { inlineStylesheets: "always" }, // no render-blocking CSS request
  vite: { plugins: [tailwindcss()] },
});
