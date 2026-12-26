export type ProductMetric = {
  value: string;
  label: string;
};

export type Product = {
  cover?: "shield" | "toolkit" | "directory" | "snippets";
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  problem: string;
  sellingPoints: string[];
  gumroadUrl: string;
  images: { src: string; alt: string }[];
  metrics: ProductMetric[];
  seo: { title: string; description: string };
};

export type BlogFrontmatter = {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  draft: boolean;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  readingTime: string;
  content: string;
};
