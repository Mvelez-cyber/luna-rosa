export const metadata = { title: "Nuestra historia" };

export default function AboutPage() {
  return (
    <div className="bg-cream-50">
      <section className="bg-gradient-to-br from-lavender-100 via-cream-50 to-rose-100 py-20">
        <div className="container-page max-w-3xl">
          <span className="text-xs uppercase tracking-widest text-accent">
            Nuestra historia
          </span>
          <h1 className="mt-2 font-display text-5xl text-plum-900 md:text-6xl">
            Hecho con cariño, para ti.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-plum-800/80">
            Luna Rosa nace de la idea de que cuidarse no es un lujo, es un
            ritual. Curamos cada producto pensando en mujeres reales: las que
            apenas empiezan a descubrirse y las que ya saben exactamente lo que
            les gusta.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="font-display text-3xl text-plum-900">Nuestro propósito</h2>
          <p className="mt-4 leading-relaxed text-plum-800/80">
            Creemos en la belleza cercana, sin filtros imposibles. Trabajamos
            con marcas y artesanas locales, usamos ingredientes amables con la
            piel y elegimos empaques pensados para durar (o para regalar muy
            bonito).
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl text-plum-900">Promesas</h2>
          <ul className="mt-4 space-y-3 text-plum-800/80">
            <li>✿ Cruelty free siempre.</li>
            <li>✿ Producción consciente, lotes pequeños.</li>
            <li>✿ Acompañamiento real: escríbenos y te respondemos nosotras.</li>
            <li>✿ Pago seguro y transparente con Wompi.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
