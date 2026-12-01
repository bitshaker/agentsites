import { readFileSync } from "node:fs";
import type { APIRoute } from "astro";
import { isCatalog } from "../../lib/site";
import { themes } from "../../lib/themes";

export function getStaticPaths() {
  return isCatalog ? Object.keys(themes)
    .flatMap((id) => [id, id + "-thumb"])
    .map((asset) => ({ params: { asset } })) : [];
}

export const GET: APIRoute = ({ params }) => new Response(
  Uint8Array.from(readFileSync(`examples/images/${params.asset}.webp`)).buffer,
  { headers: { "Content-Type": "image/webp" } },
);
