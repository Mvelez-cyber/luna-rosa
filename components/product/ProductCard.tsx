"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/cart/CartProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const image = product.images[0];

  return (
    <article className="group flex flex-col">
      <Link
        href={`/productos/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 shadow-soft"
      >
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.tags?.includes("nuevo") && (
          <span className="absolute left-3 top-3 rounded-full bg-mint-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-plum-900">
            Nuevo
          </span>
        )}
        {product.tags?.includes("bestseller") && (
          <span className="absolute left-3 top-3 rounded-full bg-plum-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream-50">
            Bestseller
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            addItem(product);
          }}
          aria-label="Agregar al bolso"
          className="absolute bottom-3 right-3 translate-y-2 rounded-full bg-plum-900 p-3 text-cream-50 opacity-0 shadow-soft transition-all duration-300 hover:bg-accent group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag size={18} />
        </button>
      </Link>

      <div className="mt-4 flex flex-col gap-1">
        <Link
          href={`/productos/${product.slug}`}
          className="font-display text-lg text-plum-900 hover:text-accent"
        >
          {product.name}
        </Link>
        {product.tagline && (
          <p className="text-xs text-plum-800/60">{product.tagline}</p>
        )}
        <p className="mt-1 font-medium text-plum-900">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </article>
  );
}
