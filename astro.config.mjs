import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readFileSync } from "node:fs";

const { mode, indexable, siteUrl } = JSON.parse(
  readFileSync(new URL("./site.config.json", import.meta.url), "utf8"),
);
const indexing = mode === "site" && indexable && process.env.SITE_PREVIEW !== "1";

export default defineConfig({
  output: "static",
  devToolbar: { enabled: false },
  trailingSlash: "always",
  site: siteUrl || undefined,
  integrations: indexing ? [sitemap()] : [],
});
