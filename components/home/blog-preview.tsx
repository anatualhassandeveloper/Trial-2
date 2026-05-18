import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types";

interface BlogPreviewProps {
  posts: BlogPost[];
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-wide">
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
              Insights
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
              Blog & Market Insights
            </h2>
            <p className="mt-3 max-w-lg text-charcoal-600">
              Expert advice on buying, selling, investing, and navigating the
              luxury real estate market.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/blog">
              Read All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {posts.slice(0, 4).map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-sm bg-white card-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden img-zoom">
                  <Image
                    src={post.featured_image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  {post.category && (
                    <Badge variant="gold" className="mb-3">
                      {post.category}
                    </Badge>
                  )}
                  <h3 className="font-serif text-lg font-semibold text-charcoal-900 transition-colors group-hover:text-gold-600 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-600 line-clamp-2">
                    {post.excerpt}
                  </p>
                  {post.read_time && (
                    <p className="mt-3 flex items-center gap-1 text-xs text-neutral-400">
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
    </section>
  );
}
