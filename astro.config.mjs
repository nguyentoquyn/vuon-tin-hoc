import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import gameOffline from "./scripts/game-offline.mjs";
import pythonRuntime from "./scripts/python-runtime.mjs";
import offline from "./scripts/offline.mjs";
import { siteOrigin } from "./scripts/site-origin.mjs";
export default defineConfig({
  site: siteOrigin(process.env.SITE_URL),
  integrations: [react(), gameOffline(), pythonRuntime(), offline()],
  vite: { server: { watch: { ignored: ["**/.astro/**", "**/dist/**"] } } },
  trailingSlash: "always",
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      themes: { dark: "github-dark-high-contrast", light: "github-light" },
      defaultColor: false,
    },
  },
});


