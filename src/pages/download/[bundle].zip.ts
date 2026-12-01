import { readFileSync, readdirSync } from "node:fs";
import { zipSync, strToU8, type Zippable } from "fflate";
import { isCatalog, site } from "../../lib/site";
import { themes } from "../../lib/themes";

export function getStaticPaths() {
  return isCatalog ? [{ params: { bundle: "agent-sites-starter" } }] : [];
}

export function GET() {
  const files: Zippable = {};
  function include(path: string) {
    files[`agent-sites/${path}`] = readFileSync(path);
  }

  function includeDirectory(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) includeDirectory(path);
      else if (entry.isFile() && /\.(astro|css|md|ts|mjs|yml)$/.test(entry.name)) include(path);
    }
  }

  for (const file of [
    ".gitignore", ".nvmrc", "package.json", "package-lock.json", "astro.config.mjs", "tsconfig.json", "AGENTS.md", "README.md",
    "src/content.config.ts", "src/content/blog/first-buyer-consultation.md",
  ]) include(file);
  for (const directory of ["src/components", "src/layouts", "src/lib", "src/pages", "src/styles", "docs", "scripts", ".github/workflows"]) {
    includeDirectory(directory);
  }
  for (const id of Object.keys(themes)) {
    include(`examples/images/${id}.webp`);
    include(`examples/images/${id}-thumb.webp`);
  }

  const blankProfile = Object.fromEntries(Object.keys(site.profile).map((field) => [field, field === "disclosures" ? [] : ""]));
  files["agent-sites/site.config.json"] = strToU8(JSON.stringify({
    ...site, mode: "catalog", indexable: false, siteUrl: "", template: "dwell", brand: {},
    profile: blankProfile, hero: { headline: "", summary: "", image: "", alt: "" },
  }, null, 2) + "\n");

  return new Response(Uint8Array.from(zipSync(files)).buffer, {
    headers: { "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="agent-sites-starter.zip"' },
  });
}
