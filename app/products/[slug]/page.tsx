import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { ProductArt } from "@/components/product-art";
import { BackLink } from "@/components/page-intro";
import { getProduct, products } from "@/content/products";
import { SITE_URL, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      url: `/products/${product.slug}`,
      title: product.seo.title,
      description: product.seo.description,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seo.description,
    image: product.images.map((image) => image.src),
    url: `${SITE_URL}/products/${product.slug}`,
    brand: { "@type": "Person", name: siteConfig.name },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 2, name: product.name, item: `${SITE_URL}/products/${product.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />

      <article className="site-container pt-8 pb-20 sm:pt-12">
        <BackLink href="/products">All products</BackLink>
        <header className="grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="kicker">{product.eyebrow}</p>
            <h1 className="detail-title mt-5">{product.name}<span aria-hidden="true">.</span></h1>
            <p className="lead mt-6 max-w-xl">{product.summary}</p>
            <a className="action-link mt-8" href={product.externalUrl} target="_blank" rel="noreferrer">
              View on Gumroad <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <ProductArt slug={product.slug} />
        </header>

        <dl className="grid gap-5 border-y py-8 sm:grid-cols-3 sm:py-10">
          {product.metrics.map((metric) => (
            <div key={metric.label} className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
              <dt className="text-sm text-muted-foreground">{metric.label}</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight sm:text-5xl">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <section className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:py-20">
          <h2 className="section-heading">Why I built it</h2>
          <div className="lead max-w-[60ch] space-y-5">
            <p>{product.problem}</p>
            <p>{product.description}</p>
          </div>
        </section>

        <section className="grid gap-6 border-t pt-12 md:grid-cols-[1fr_2fr] md:pt-20">
          <h2 className="section-heading">What’s inside</h2>
          <div>
            <ul className="divide-y">
              {product.sellingPoints.map((point) => (
                <li key={point} className="flex gap-4 py-5 leading-7 first:pt-0 sm:text-lg">
                  <Check className="mt-1 size-5 shrink-0 rounded-full bg-(--signal) p-1 text-black" strokeWidth={3} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <a className="action-link mt-6" href={product.gumroadUrl} target="_blank" rel="noreferrer">
              Get {product.name} <ArrowUpRight className="shrink-0" size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </article>
    </>
  );
}
