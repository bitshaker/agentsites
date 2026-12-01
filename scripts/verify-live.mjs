const [canonicalInput, aliasInput] = process.argv.slice(2);

function httpsOrigin(input) {
  const url = new URL(input);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("Supply an HTTPS origin without a path, query, or credentials.");
  }
  return url;
}

async function read(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}.`);
  return { text: await response.text(), headers: response.headers };
}

async function main() {
  if (!canonicalInput) throw new Error("Usage: npm run verify:live -- https://your-domain.com [https://www.your-domain.com]");
  const origin = httpsOrigin(canonicalInput);
  const [{ text: page, headers }, { text: robots }, { text: sitemap }] = await Promise.all([
    read(origin), read(new URL("/robots.txt", origin)), read(new URL("/sitemap-index.xml", origin)),
  ]);

  const canonicalTag = page.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  const href = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (href !== origin.href) throw new Error(`Homepage canonical was ${href ?? "missing"}. Expected ${origin.href}.`);
  if (/noindex|\bnone\b/i.test(headers.get("x-robots-tag") ?? "") ||
      /<meta\b[^>]*\bname=["'](?:robots|googlebot)["'][^>]*\b(?:noindex|none)\b/i.test(page)) {
    throw new Error("Homepage returned a noindex directive.");
  }

  const sitemapUrl = new URL("/sitemap-index.xml", origin);
  if (!robots.split(/\r?\n/).some((line) => line.trim() === `Sitemap: ${sitemapUrl.href}`)) {
    throw new Error("robots.txt is missing the canonical sitemap.");
  }
  if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) throw new Error("robots.txt blocks the site root.");

  const discovered = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  if (!discovered.length || discovered.some((url) => url.origin !== origin.origin)) {
    throw new Error("The sitemap index must list at least one sitemap on the canonical origin.");
  }
  const lists = await Promise.all(discovered.map((url) => read(url)));
  if (!lists.some(({ text }) => text.includes(`<loc>${origin.href}</loc>`))) {
    throw new Error("The sitemap does not list the canonical homepage.");
  }

  if (aliasInput) {
    const alias = httpsOrigin(aliasInput);
    const response = await fetch(alias, { redirect: "manual", signal: AbortSignal.timeout(15_000) });
    const location = response.headers.get("location");
    if (![301, 308].includes(response.status) || !location || new URL(location, alias).href !== origin.href) {
      throw new Error(`${alias.href} must redirect to ${origin.href} with HTTP 301 or 308.`);
    }
  }

  console.log(`Verified HTTPS, canonical URL, indexing directives, and sitemap for ${origin.origin}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
