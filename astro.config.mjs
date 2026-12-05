import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sharafatkhan728.github.io",
  integrations: [sitemap()],
});