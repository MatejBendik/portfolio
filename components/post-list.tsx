import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/blog";
import type { BlogPost } from "@/types/content";

export function PostList({ posts, related = false }: { posts: BlogPost[]; related?: boolean }) {
  const Heading = related ? "h3" : "h2";
  return (
    <div className="divide-y border-y">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="group grid grid-cols-[1fr_auto] items-start gap-4 py-8 md:grid-cols-[22%_1fr_auto] md:py-12"
        >
          <div className="flex flex-wrap gap-3 font-mono text-xs text-muted-foreground md:mt-2 md:flex-col">
            <time className="kicker" dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span className="md:pl-[22px]">{post.readingTime}</span>
          </div>
          <div className="col-span-2 max-w-3xl md:col-span-1">
            <Heading className="text-balance text-2xl leading-tight font-medium tracking-[-.045em] sm:text-3xl lg:text-4xl">
              {post.title}
            </Heading>
            <p className="mt-3 max-w-2xl text-pretty leading-7 text-muted-foreground">{post.description}</p>
          </div>
          <ArrowUpRight aria-hidden="true" className="col-start-2 row-start-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-start-3 md:size-8" />
        </Link>
      ))}
    </div>
  );
}
