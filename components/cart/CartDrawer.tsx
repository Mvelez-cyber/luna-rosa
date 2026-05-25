"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, toggle, updateQuantity, removeItem, totalAmount } =
    useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => toggle(false)}
        className={`fixed inset-0 z-40 bg-plum-900/40 backdrop-blur-sm transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-plum-800/10 px-6 py-5">
          <h2 className="font-display text-2xl text-plum-900">Tu bolso</h2>
          <button
            onClick={() => toggle(false)}
            aria-label="Cerrar"
            className="rounded-full p-2 hover:bg-rose-100"
          >
            <X size={20} className="text-plum-800" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-plum-800">
                Aún no hay nada por aquí.
              </p>
              <p className="mt-2 text-sm text-plum-700/70">
                Descubre piezas que te van a encantar.
              </p>
              <Button
                variant="primary"
                className="mt-6"
                onClick={() => toggle(false)}
              >
                Explorar productos
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-4 rounded-2xl bg-white/60 p-3"
                >
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-rose-100">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/productos/${item.slug}`}
                      onClick={() => toggle(false)}
                      className="font-medium text-plum-900 hover:text-accent"
                    >
                      {item.name}
                    </Link>
                    <span className="text-sm text-plum-800/70">
                      {formatPrice(item.price, item.currency)}
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="rounded-full bg-rose-100 p-1 hover:bg-rose-200"
                        aria-label="Disminuir"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="rounded-full bg-rose-100 p-1 hover:bg-rose-200"
                        aria-label="Aumentar"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto rounded-full p-1 text-plum-800/60 hover:bg-rose-100 hover:text-accent"
                        aria-label="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-plum-800/10 bg-cream-100 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-plum-800/70">Subtotal</span>
              <span className="font-display text-xl text-plum-900">
                {formatPrice(totalAmount(), "COP")}
              </span>
            </div>
            <Link href="/checkout" onClick={() => toggle(false)}>
              <Button variant="dark" className="w-full">
                Ir a pagar
              </Button>
            </Link>
            <p className="mt-3 text-center text-xs text-plum-700/60">
              Envíos a toda Colombia · Pago seguro con Wompi
            </p>
          </footer>
        )}
      </aside>
    </>
  );
}
