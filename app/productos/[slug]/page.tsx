import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, getAllProducts } from "@/lib/products";
import { AddToCartButton } from "./AddToCartButton";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <div className="container-page py-12 md:py-20">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-rose-100 shadow-soft">
            <Image
              src={product.images[0]?.src ?? ""}
              alt={product.images[0]?.alt ?? product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.slice(1).map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl bg-rose-100">
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="120px" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-accent">
            {product.category}
          </span>
          <h1 className="mt-2 font-display text-4xl text-plum-900 md:text-5xl">
            {product.name}
          </h1>
          {product.tagline && (
            <p className="mt-2 text-plum-800/70">{product.tagline}</p>
          )}

          <p className="mt-6 font-display text-3xl text-accent">
            {formatPrice(product.price, product.currency)}
          </p>

          <p className="mt-6 leading-relaxed text-plum-800/80">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>

          <ul className="mt-10 space-y-2 border-t border-plum-800/10 pt-6 text-sm text-plum-800/70">
            <li>✿ Envío gratis en compras desde $200.000</li>
            <li>✿ Devoluciones suaves hasta 30 días</li>
            <li>✿ Empaque pensado para regalar</li>
            <li>✿ Pago seguro con Wompi · PSE · Nequi · Tarjetas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
