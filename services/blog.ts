import { mockBlogPosts } from "@/data/mock-data";
import { createClient } from "@/lib/supabase/server";

export async function getBlogPosts(limit?: number) {
  const supabase = await createClient();

  if (!supabase) {
    const posts = mockBlogPosts.filter((p) => p.published);
    return limit ? posts.slice(0, limit) : posts;
  }

  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (limit) query = query.limit(limit);

  const { data, error } = await query;

  if (error || !data?.length) {
    const posts = mockBlogPosts.filter((p) => p.published);
    return limit ? posts.slice(0, limit) : posts;
  }

  return data;
}

export async function getBlogPostBySlug(slug: string) {
  const supabase = await createClient();

  if (!supabase) {
    return mockBlogPosts.find((p) => p.slug === slug) || null;
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error || !data) {
    return mockBlogPosts.find((p) => p.slug === slug) || null;
  }

  return data;
}

export async function getAllBlogSlugs() {
  const supabase = await createClient();

  if (!supabase) {
    return mockBlogPosts.map((p) => ({ slug: p.slug }));
  }

  const { data } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("published", true);

  return data || mockBlogPosts.map((p) => ({ slug: p.slug }));
}
