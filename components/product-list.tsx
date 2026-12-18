import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/content";
import { ProductArt } from "./product-art";

export function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-x-9 gap-y-12 border-t pt-9 sm:grid-cols-2 sm:gap-y-16">
      {products.map((product) => (
        <Link
          key={product.slug}
          href={`/products/${product.slug}`}
          className="group motion-safe:[&>div>svg]:transition-transform motion-safe:[&>div>svg]:duration-500 motion-safe:hover:[&>div>svg]:scale-105"
        >
          <ProductArt slug={product.slug} />
          <h2 className="flex items-center justify-between gap-3 text-2xl font-semibold tracking-[-.045em] lg:text-[1.7rem]">
            {product.name}
            <ArrowUpRight aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </h2>
          <p className="mt-2 max-w-lg text-pretty leading-6 text-muted-foreground">{product.summary}</p>
        </Link>
      ))}
    </div>
  );
}
