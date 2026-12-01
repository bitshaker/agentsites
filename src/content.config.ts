import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.strictObject({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    status: z.enum(["draft", "published"]).default("draft"),
    publishedAt: z.coerce.date().optional(),
    sourceUrls: z.array(z.url()).default([]),
  }).refine((post) => post.status === "draft" || !!post.publishedAt, {
    path: ["publishedAt"],
    message: "Published posts require a publication date.",
  }),
});

export const collections = { posts };
