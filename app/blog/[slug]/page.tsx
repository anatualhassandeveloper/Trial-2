import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";
import { getBlogPostBySlug, getAllBlogSlugs } from "@/services/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    image: post.featured_image,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="pt-20">
      <div className="relative aspect-[21/9] overflow-hidden">
        <Image
          src={post.featured_image}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 to-transparent" />
      </div>

      <div className="section-padding">
        <div className="container-narrow">
          <Button variant="ghost" size="sm" className="gap-2" asChild>
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              Back to Insights
            </Link>
          </Button>

          <div className="mt-8">
            {post.category && <Badge variant="gold">{post.category}</Badge>}
            <h1 className="mt-4 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-neutral-400">
              <time dateTime={post.created_at}>
                {new Date(post.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              {post.read_time && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.read_time} min read
                </span>
              )}
            </div>
          </div>

          <div className="prose prose-lg mt-10 max-w-none text-charcoal-700">
            <p className="text-xl leading-relaxed text-charcoal-600">
              {post.excerpt}
            </p>
            <div className="mt-8 space-y-4 leading-relaxed">
              <p>{post.content}</p>
              <p>
                Whether you are a first-time buyer or a seasoned investor,
                understanding the current market landscape is essential for
                making informed decisions. At {SITE_NAME}, we are committed to
                providing the insights and guidance you need to navigate every
                step of your real estate journey with confidence.
              </p>
              <p>
                Contact our team today to discuss how these trends may impact
                your buying, selling, or investment strategy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
