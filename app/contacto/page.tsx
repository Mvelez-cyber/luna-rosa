import { Button } from "@/components/ui/Button";

export const metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <span className="text-xs uppercase tracking-widest text-accent">
            Contacto
          </span>
          <h1 className="mt-2 font-display text-5xl text-plum-900">
            Cuéntanos lo que necesitas
          </h1>
          <p className="mt-4 text-plum-800/80">
            Pedidos personalizados, alianzas, regalos corporativos o
            simplemente saludar. Estamos del otro lado.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-plum-800/70">
            <li>📩 hola@lunarosa.co</li>
            <li>📱 WhatsApp: +57 300 000 0000</li>
            <li>📍 Bogotá, Colombia</li>
          </ul>
        </div>

        <form className="space-y-4 rounded-3xl bg-cream-100 p-8">
          <Input label="Tu nombre" name="name" />
          <Input label="Tu correo" name="email" type="email" />
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wider text-plum-800/70">
              Mensaje
            </span>
            <textarea
              rows={5}
              className="rounded-2xl border border-plum-800/10 bg-white px-4 py-3 text-sm text-plum-900 focus:border-accent focus:outline-none"
            />
          </label>
          <Button variant="dark" className="w-full">
            Enviar mensaje
          </Button>
        </form>
      </div>
    </div>
  );
}

function Input({
  label,
  name,
  type = "text"
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs uppercase tracking-wider text-plum-800/70">
        {label}
      </span>
      <input
        name={name}
        type={type}
        className="rounded-2xl border border-plum-800/10 bg-white px-4 py-3 text-sm text-plum-900 focus:border-accent focus:outline-none"
      />
    </label>
  );
}
