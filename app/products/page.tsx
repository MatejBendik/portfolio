import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductList } from "@/components/product-list";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Digital products and tools built by Matej Bendík for developers and independent builders.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        title="Products"
        description="Tools I’ve built for developers, from pre-launch security checks to a searchable code library."
      />
      <section className="site-container pb-24 sm:pb-32" aria-label="Product collection">
        <ProductList products={products} />
      </section>
    </>
  );
}
