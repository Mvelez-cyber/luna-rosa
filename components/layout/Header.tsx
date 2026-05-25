"use client";

import Link from "next/link";
import { ShoppingBag, Search, Heart, Menu } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/productos", label: "Tienda" },
  { href: "/productos?cat=fragancias", label: "Fragancias" },
  { href: "/productos?cat=cuidado-piel", label: "Skincare" },
  { href: "/productos?cat=accesorios", label: "Accesorios" },
  { href: "/nosotros", label: "Nosotras" }
];

export function Header() {
  const { totalItems, toggle } = useCart();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = mounted ? totalItems() : 0;

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/90 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      {/* Anuncio superior */}
      <div className="bg-plum-900 py-2 text-center text-xs text-cream-50">
        Envío gratis en compras superiores a $200.000 · Devoluciones suaves en 30 días
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <button
          className="md:hidden p-2 text-plum-900"
          aria-label="Menú"
        >
          <Menu size={22} />
        </button>

        <Link href="/" className="flex flex-col items-center md:items-start">
          <span className="font-display text-3xl tracking-wide text-plum-900">
            Luna<span className="text-accent"> Rosa</span>
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-plum-800/60 md:block">
            Beauty & Lifestyle
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-plum-800 hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Buscar"
            className="rounded-full p-2 text-plum-900 hover:bg-rose-100"
          >
            <Search size={20} />
          </button>
          <button
            aria-label="Favoritos"
            className="hidden rounded-full p-2 text-plum-900 hover:bg-rose-100 md:inline-flex"
          >
            <Heart size={20} />
          </button>
          <button
            onClick={() => toggle(true)}
            aria-label="Abrir bolso"
            className="relative rounded-full p-2 text-plum-900 hover:bg-rose-100"
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
