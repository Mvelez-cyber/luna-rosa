"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export function CheckoutForm() {
  const { items, totalAmount, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) {
      setMessage("Tu bolso está vacío.");
      return;
    }
    setLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      customer: {
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        city: formData.get("city"),
        region: formData.get("region")
      },
      items,
      amountInCents: totalAmount(),
      currency: "COP" as const
    };

    const res = await fetch("/api/wompi/create-transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setMessage(data.error ?? "Algo salió mal. Intenta de nuevo.");
      return;
    }

    if (data.mode === "redirect" && data.checkoutUrl) {
      window.location.href = data.checkoutUrl;
      return;
    }

    if (data.mode === "simulated") {
      clear();
      router.push(`/checkout/resultado?ref=${data.reference}&status=simulated`);
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-cream-100 p-10 text-center">
        <p className="font-display text-2xl text-plum-900">Tu bolso está vacío</p>
        <p className="mt-2 text-plum-800/70">
          Vuelve a la tienda y elige algo que te haga ilusión.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 md:grid-cols-3">
      <div className="space-y-6 md:col-span-2">
        <section>
          <h2 className="mb-4 font-display text-2xl text-plum-900">
            Tus datos
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Field name="fullName" label="Nombre completo" required />
            <Field name="email" type="email" label="Correo electrónico" required />
            <Field name="phone" label="Teléfono" required />
            <Field name="city" label="Ciudad" required />
            <Field name="address" label="Dirección" required className="md:col-span-2" />
            <Field name="region" label="Departamento" required />
          </div>
        </section>
      </div>

      <aside className="h-fit rounded-3xl bg-plum-900 p-6 text-cream-50 shadow-soft">
        <h2 className="font-display text-2xl">Resumen</h2>
        <ul className="my-5 space-y-3">
          {items.map((i) => (
            <li key={i.productId} className="flex justify-between text-sm">
              <span className="opacity-80">
                {i.name} <span className="opacity-60">× {i.quantity}</span>
              </span>
              <span>{formatPrice(i.price * i.quantity, i.currency)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-cream-50/20 pt-4 font-display text-xl">
          <span>Total</span>
          <span>{formatPrice(totalAmount(), "COP")}</span>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="mt-6 w-full"
          disabled={loading}
        >
          {loading ? "Procesando…" : "Pagar con Wompi"}
        </Button>

        {message && (
          <p className="mt-3 text-center text-sm text-rose-200">{message}</p>
        )}
        <p className="mt-3 text-center text-[11px] text-cream-50/60">
          Tus datos viajan cifrados. No guardamos información de tarjetas.
        </p>
      </aside>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  className = ""
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-xs uppercase tracking-wider text-plum-800/70">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-2xl border border-plum-800/10 bg-white px-4 py-3 text-sm text-plum-900 focus:border-accent focus:outline-none"
      />
    </label>
  );
}
