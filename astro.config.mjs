import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jeff-fuselier.com",
  integrations: [sitemap()],
});
