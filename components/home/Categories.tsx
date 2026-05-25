import Link from "next/link";
import { getAllCategories } from "@/lib/products";

const palettes = [
  "from-rose-200 to-rose-300",
  "from-lavender-200 to-lavender-300",
  "from-cream-100 to-cream-200",
  "from-mint-100 to-mint-200"
];

export function Categories() {
  const categories = getAllCategories();
  return (
    <section className="bg-plum-900 py-20 text-cream-50">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-widest text-rose-200">
            Explora por mundo
          </span>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">
            Encuentra tu ritual
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              href={`/productos?cat=${c.slug}`}
              className={`group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br p-5 transition-transform hover:-translate-y-1 ${palettes[i % palettes.length]}`}
            >
              <span className="font-display text-2xl text-plum-900">{c.name}</span>
              {c.description && (
                <span className="mt-1 text-xs text-plum-800/70">{c.description}</span>
              )}
              <span className="mt-3 text-xs font-medium text-plum-900/80 underline-offset-4 group-hover:underline">
                Ver productos →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
