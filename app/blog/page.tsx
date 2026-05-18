import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { createMetadata } from "@/lib/metadata";
import { getBlogPosts } from "@/services/blog";

export const metadata = createMetadata({
  title: "Insights",
  description:
    "Expert real estate insights on buying, selling, investing, and luxury market trends.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="section-padding pt-32">
      <div className="container-wide">
        <FadeIn className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Insights & Advice
          </p>
          <h1 className="mt-2 font-serif text-5xl font-semibold text-charcoal-900">
            Blog & Market Insights
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal-600">
            Expert perspectives on the real estate market, homeownership, and
            investment strategies.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-sm bg-white border border-neutral-200 card-lift"
              >
                <div className="relative aspect-[16/10] overflow-hidden img-zoom">
                  <Image
                    src={post.featured_image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  {post.category && (
                    <Badge variant="gold">{post.category}</Badge>
                  )}
                  <h2 className="mt-3 font-serif text-xl font-semibold text-charcoal-900 transition-colors group-hover:text-gold-600">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-charcoal-600 line-clamp-2">
                    {post.excerpt}
                  </p>
                  {post.read_time && (
                    <p className="mt-4 flex items-center gap-1 text-xs text-neutral-400">
                      <Clock className="h-3 w-3" />
                      {post.read_time} min read
                    </p>
                  )}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
