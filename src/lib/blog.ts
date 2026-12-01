import { getCollection } from "astro:content";

export async function publishedPosts() {
  const now = Date.now();
  const posts = await getCollection("posts", ({ data }) =>
    data.status === "published" && !!data.publishedAt && data.publishedAt.getTime() <= now,
  );
  return posts.sort((first, second) => second.data.publishedAt!.getTime() - first.data.publishedAt!.getTime());
}

export const publicationDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});
