import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";

export function FeaturedProducts() {
  const products = getFeaturedProducts();
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-accent">
            Nuestros favoritos
          </span>
          <h2 className="mt-2 font-display text-4xl text-plum-900 md:text-5xl">
            Lo que está enamorando
          </h2>
        </div>
        <Link
          href="/productos"
          className="hidden text-sm font-medium text-plum-800 hover:text-accent md:inline-block"
        >
          Ver todos →
        </Link>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
