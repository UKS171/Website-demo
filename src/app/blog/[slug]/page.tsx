'use client';

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { useBlog } from "@/src/hooks/useBlogs";
import { Button } from "@/src/components/ui/Button";
import { formatDate } from "@/src/lib/utils";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { blog, isLoading, error } = useBlog(slug);

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="h-8 w-32 bg-muted animate-pulse rounded mb-4" />
          <div className="h-12 w-3/4 bg-muted animate-pulse rounded mb-4" />
          <div className="h-64 bg-muted animate-pulse rounded mb-8" />
          <div className="space-y-4">
            <div className="h-4 w-full bg-muted animate-pulse rounded" />
            <div className="h-4 w-full bg-muted animate-pulse rounded" />
            <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The article you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        {/* Back Link */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary">
              <Tag className="h-3 w-3" />
              {blog.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(blog.created_at)}
            </span>
            {blog.author_name && (
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {blog.author_name}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {blog.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {blog.description}
          </p>
        </header>

        {/* Featured Image */}
        {blog.image && (
          <div className="aspect-video rounded-xl overflow-hidden mb-8">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>
    </article>
  );
}
