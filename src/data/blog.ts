import { getCollection } from "astro:content";

export async function publishedPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const blogUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/blog/`;
