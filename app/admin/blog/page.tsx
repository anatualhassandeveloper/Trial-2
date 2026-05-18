import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockBlogPosts } from "@/data/mock-data";

export default function AdminBlogPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
            Blog Management
          </h1>
          <p className="mt-1 text-charcoal-600">
            Create and manage blog articles.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Article
        </Button>
      </div>

      <div className="mt-8 space-y-4">
        {mockBlogPosts.map((post) => (
          <div
            key={post.id}
            className="flex items-center justify-between rounded-sm border border-neutral-200 bg-white p-4"
          >
            <div>
              <h3 className="font-medium text-charcoal-900">{post.title}</h3>
              <div className="mt-1 flex items-center gap-2">
                {post.category && <Badge variant="gold">{post.category}</Badge>}
                <Badge variant={post.published ? "default" : "outline"}>
                  {post.published ? "Published" : "Draft"}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/blog/${post.slug}`}>View</Link>
              </Button>
              <Button variant="ghost" size="sm">
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
