import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogFrontmatter, BlogPost } from "@/types/content";

const BLOG_DIRECTORY = path.join(process.cwd(), "content/blog");

function isBlogDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
}

function isFrontmatter(value: unknown): value is BlogFrontmatter {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<BlogFrontmatter>;
  return (
    typeof data.title === "string" &&
    typeof data.description === "string" &&
    isBlogDate(data.publishedAt) &&
    (data.updatedAt === undefined || isBlogDate(data.updatedAt)) &&
    Array.isArray(data.tags) &&
    data.tags.every((tag) => typeof tag === "string") &&
    typeof data.draft === "boolean"
  );
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIRECTORY, file), "utf8");
      const { data, content } = matter(raw);

      if (!isFrontmatter(data)) {
        throw new Error(`Invalid blog frontmatter in ${file}`);
      }

      return {
        ...data,
        slug,
        content,
        readingTime: readingTime(content).text,
      };
    })
    .filter((post) => !post.draft)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getPost(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
