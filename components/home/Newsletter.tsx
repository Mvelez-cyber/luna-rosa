import { Button } from "@/components/ui/Button";

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-200 via-rose-100 to-lavender-200 p-10 md:p-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full bg-cream-50/40 blur-3xl" />
        <div className="relative mx-auto max-w-xl text-center">
          <span className="text-xs uppercase tracking-widest text-accent">
            Sumate al club
          </span>
          <h2 className="mt-2 font-display text-4xl text-plum-900 md:text-5xl">
            10% en tu primer pedido
          </h2>
          <p className="mt-3 text-plum-800/80">
            Lanzamientos, rituales y mimos: lo bueno te llega primero a ti.
          </p>
          <form className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              placeholder="tu@email.com"
              className="w-full rounded-full border border-plum-800/10 bg-cream-50 px-5 py-3 text-sm text-plum-900 placeholder:text-plum-800/50 focus:border-accent focus:outline-none"
            />
            <Button type="submit" variant="dark">Quiero entrar</Button>
          </form>
          <p className="mt-3 text-xs text-plum-800/60">
            Sin spam. Solo cosas bonitas. Puedes salir cuando quieras.
          </p>
        </div>
      </div>
    </section>
  );
}
