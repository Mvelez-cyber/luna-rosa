import Link from "next/link";
import { Instagram, Music2, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-plum-900 text-cream-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="font-display text-2xl">Luna Rosa</h3>
          <p className="mt-3 text-sm text-cream-50/70">
            Pequeños rituales para mujeres que se quieren. Hecho con cariño
            desde Colombia.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs uppercase tracking-widest text-rose-200">
            Tienda
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/productos" className="hover:text-rose-200">Todos los productos</Link></li>
            <li><Link href="/productos?cat=fragancias" className="hover:text-rose-200">Fragancias</Link></li>
            <li><Link href="/productos?cat=cuidado-piel" className="hover:text-rose-200">Skincare</Link></li>
            <li><Link href="/productos?cat=accesorios" className="hover:text-rose-200">Accesorios</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs uppercase tracking-widest text-rose-200">
            Ayuda
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contacto" className="hover:text-rose-200">Contacto</Link></li>
            <li><Link href="/nosotros" className="hover:text-rose-200">Nuestra historia</Link></li>
            <li><Link href="/envios" className="hover:text-rose-200">Envíos</Link></li>
            <li><Link href="/devoluciones" className="hover:text-rose-200">Devoluciones</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs uppercase tracking-widest text-rose-200">
            Sigamos en contacto
          </h4>
          <div className="flex gap-3">
            <a aria-label="Instagram" href="#" className="rounded-full bg-cream-50/10 p-2 hover:bg-rose-300 hover:text-plum-900">
              <Instagram size={18} />
            </a>
            <a aria-label="TikTok" href="#" className="rounded-full bg-cream-50/10 p-2 hover:bg-rose-300 hover:text-plum-900">
              <Music2 size={18} />
            </a>
            <a aria-label="Email" href="mailto:hola@lunarosa.co" className="rounded-full bg-cream-50/10 p-2 hover:bg-rose-300 hover:text-plum-900">
              <Mail size={18} />
            </a>
          </div>
          <p className="mt-4 text-xs text-cream-50/50">
            hola@lunarosa.co<br />
            Bogotá, Colombia
          </p>
        </div>
      </div>

      <div className="border-t border-cream-50/10 px-6 py-5 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-cream-50/50 md:flex-row">
          <span>© {new Date().getFullYear()} Luna Rosa. Todos los derechos reservados.</span>
          <span>Pagos seguros con Wompi · PSE · Tarjetas · Nequi · Bancolombia</span>
        </div>
      </div>
    </footer>
  );
}
