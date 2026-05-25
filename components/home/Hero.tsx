import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-cream-50 to-lavender-100">
      {/* Texturas decorativas */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-lavender-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-8 md:px-8 md:py-28">
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-block w-fit rounded-full bg-plum-900 px-4 py-1.5 text-xs uppercase tracking-widest text-cream-50">
            Nueva colección · Primavera
          </span>
          <h1 className="font-display text-5xl leading-tight text-plum-900 md:text-7xl">
            Cuídate <em className="text-accent">bonito.</em>
          </h1>
          <p className="mt-5 max-w-md text-lg text-plum-800/80">
            Rituales de belleza pensados para acompañarte. Fragancias, skincare
            y detalles que celebran tu día a día.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/productos">
              <Button variant="dark" size="lg">
                Descubrir la colección
              </Button>
            </Link>
            <Link href="/nosotros">
              <Button variant="ghost" size="lg">
                Nuestra historia
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-plum-800/10 pt-6">
            <Stat n="100%" label="Crueltyfree" />
            <Stat n="+10k" label="Mujeres felices" />
            <Stat n="48h" label="Envío express" />
          </div>
        </div>

        {/* Bloque visual con placeholders modulares */}
        <div className="relative grid grid-cols-2 gap-4">
          <div className="row-span-2 aspect-[3/4] overflow-hidden rounded-3xl bg-gradient-to-br from-rose-200 to-rose-300 shadow-soft">
            <div className="flex h-full items-end p-6 text-cream-50">
              <div>
                <p className="font-display text-2xl">Eau de Parfum</p>
                <p className="text-sm opacity-80">Luna Rosa Signature</p>
              </div>
            </div>
          </div>
          <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-lavender-200 to-lavender-300 shadow-soft">
            <div className="flex h-full items-end p-5 text-plum-900">
              <p className="font-display text-xl">Skincare</p>
            </div>
          </div>
          <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-cream-100 to-mint-200 shadow-soft">
            <div className="flex h-full items-end p-5 text-plum-900">
              <p className="font-display text-xl">Hogar &amp; Aroma</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-plum-900">{n}</p>
      <p className="text-xs uppercase tracking-wide text-plum-800/60">{label}</p>
    </div>
  );
}
