import { readFileSync } from "node:fs";
import type { APIRoute } from "astro";
import { isCatalog } from "../../lib/site";
import { demoServiceAssets } from "../../lib/services";
import { themes } from "../../lib/themes";
import { templateDemoProfiles } from "../../lib/template-demos";

export function getStaticPaths() {
  return isCatalog ? [
    ...Object.keys(themes).flatMap((id) => [id, id + "-thumb"]),
    ...Object.keys(templateDemoProfiles).map((id) => id + "-portrait"),
    ...demoServiceAssets,
  ]
    .map((asset) => ({ params: { asset } })) : [];
}

export const GET: APIRoute = ({ params }) => new Response(
  Uint8Array.from(readFileSync(`examples/images/${params.asset}.webp`)).buffer,
  { headers: { "Content-Type": "image/webp" } },
);
