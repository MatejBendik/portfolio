import type { Metadata } from "next";
import { BackLink } from "@/components/page-intro";
import { notFound } from "next/navigation";
import { socialLinkClass, socialProfiles } from "@/components/social-links";
import { MdxContent } from "@/components/mdx-content";
import { PostList } from "@/components/post-list";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { SITE_URL, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [siteConfig.name],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const relatedPosts = getAllPosts()
    .filter((candidate) => candidate.slug !== post.slug && candidate.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 2);
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Person", name: siteConfig.name, url: SITE_URL },
    publisher: { "@type": "Person", name: siteConfig.name, url: SITE_URL },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 2, name: post.title, item: canonicalUrl },
    ],
  };
  const xShare = `https://x.com/intent/post?${new URLSearchParams({ text: post.title, url: canonicalUrl })}`;
  const linkedInShare = `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url: canonicalUrl })}`;

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <header className="site-container pt-8 pb-10 sm:pt-12 sm:pb-16">
        <BackLink href="/blog">All writing</BackLink>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs text-muted-foreground sm:mt-16">
          <time className="kicker" dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingTime}</span>
          <span>{post.tags.join(" · ")}</span>
        </div>
        <h1 className="detail-title mt-6 max-w-[24ch]">{post.title}<span aria-hidden="true">.</span></h1>
        <p className="lead mt-7 max-w-[60ch]">{post.description}</p>
      </header>

      <div className="site-container grid gap-10 border-t pt-10 pb-16 lg:grid-cols-[minmax(0,46rem)_1fr] lg:gap-20 lg:py-16">
        <div className="prose-founder min-w-0 max-w-[68ch]">
          <MdxContent source={post.content} />
        </div>
        <aside className="flex h-fit items-center gap-3 lg:sticky lg:top-28 lg:justify-self-end" aria-label="Share article">
          <p className="kicker">Share</p>
          <div className="flex">
            <a href={xShare} aria-label="Share on X" target="_blank" rel="noreferrer" className={socialLinkClass}>
              <socialProfiles.x.icon size={20} aria-hidden="true" />
            </a>
            <a href={linkedInShare} aria-label="Share on LinkedIn" target="_blank" rel="noreferrer" className={socialLinkClass}>
              <socialProfiles.linkedin.icon size={20} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      {relatedPosts.length ? (
        <section className="site-container pb-20">
          <h2 className="section-heading mb-8">Keep reading</h2>
          <PostList posts={relatedPosts} related />
        </section>
      ) : null}
    </article>
  );
}
