import { getAllProducts, getAllCategories } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import Link from "next/link";

interface PageProps {
  searchParams: { cat?: string };
}

export default function ProductsPage({ searchParams }: PageProps) {
  const categories = getAllCategories();
  const all = getAllProducts();
  const products = searchParams.cat
    ? all.filter((p) => p.category === searchParams.cat)
    : all;

  const activeCategory = categories.find((c) => c.slug === searchParams.cat);

  return (
    <div className="bg-cream-50">
      <section className="bg-gradient-to-br from-rose-100 to-lavender-100 py-16">
        <div className="container-page">
          <span className="text-xs uppercase tracking-widest text-accent">
            Tienda
          </span>
          <h1 className="mt-2 font-display text-5xl text-plum-900 md:text-6xl">
            {activeCategory ? activeCategory.name : "Toda la colección"}
          </h1>
          {activeCategory?.description && (
            <p className="mt-3 max-w-xl text-plum-800/80">
              {activeCategory.description}
            </p>
          )}
        </div>
      </section>

      <section className="container-page py-12">
        <nav className="mb-10 flex flex-wrap gap-2">
          <Link
            href="/productos"
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              !searchParams.cat
                ? "bg-plum-900 text-cream-50"
                : "bg-cream-100 text-plum-800 hover:bg-rose-100"
            }`}
          >
            Todo
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/productos?cat=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                searchParams.cat === c.slug
                  ? "bg-plum-900 text-cream-50"
                  : "bg-cream-100 text-plum-800 hover:bg-rose-100"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <ProductGrid products={products} />
      </section>
    </div>
  );
}
