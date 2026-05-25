import { CheckoutForm } from "./CheckoutForm";

export const metadata = {
  title: "Checkout"
};

export default function CheckoutPage() {
  return (
    <div className="container-page py-12 md:py-20">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-widest text-accent">
          Último paso
        </span>
        <h1 className="mt-2 font-display text-4xl text-plum-900 md:text-5xl">
          Confirmemos tu pedido
        </h1>
        <p className="mt-2 text-plum-800/70">
          Pago seguro procesado por Wompi.
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
