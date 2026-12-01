import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readFileSync } from "node:fs";

const { mode, indexable, siteUrl } = JSON.parse(
  readFileSync(new URL("./site.config.json", import.meta.url), "utf8"),
);
const indexing = mode === "site" && indexable && process.env.SITE_PREVIEW !== "1";

const catalogOrigin = process.env.PAGES_CATALOG_ORIGIN;
if (catalogOrigin && mode !== "catalog") {
  throw new Error("GitHub Pages publishes the template catalog. Set mode to catalog for this deployment.");
}

export default defineConfig({
  output: "static",
  devToolbar: { enabled: false },
  trailingSlash: "always",
  site: catalogOrigin || siteUrl || undefined,
  base: catalogOrigin ? process.env.PAGES_CATALOG_BASE : undefined,
  integrations: indexing ? [sitemap()] : [],
});
