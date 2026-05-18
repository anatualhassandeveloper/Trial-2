import { mockBlogPosts } from "@/data/mock-data";

export async function getBlogPosts(limit?: number) {
  const posts = mockBlogPosts.filter((p) => p.published);
  return limit ? posts.slice(0, limit) : posts;
}

export async function getBlogPostBySlug(slug: string) {
  return mockBlogPosts.find((p) => p.slug === slug) || null;
}

export async function getAllBlogSlugs() {
  return mockBlogPosts.map((p) => ({ slug: p.slug }));
}
