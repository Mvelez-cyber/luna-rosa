"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartProvider";
import type { Product } from "@/types";
import { Minus, Plus } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 rounded-full bg-cream-100 px-3 py-2">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Disminuir"
          className="rounded-full p-1 hover:bg-rose-100"
        >
          <Minus size={16} />
        </button>
        <span className="w-6 text-center text-sm font-medium">{qty}</span>
        <button
          onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
          aria-label="Aumentar"
          className="rounded-full p-1 hover:bg-rose-100"
        >
          <Plus size={16} />
        </button>
      </div>

      <Button
        variant="dark"
        size="lg"
        onClick={() => addItem(product, qty)}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? "Agotado por ahora" : "Agregar al bolso"}
      </Button>
    </div>
  );
}
