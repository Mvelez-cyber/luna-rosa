import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface PageProps {
  searchParams: { ref?: string; status?: string; id?: string };
}

export default function CheckoutResultPage({ searchParams }: PageProps) {
  const status = searchParams.status ?? "PENDING";
  const isApproved = status === "APPROVED";
  const isSimulated = status === "simulated";

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="font-display text-7xl">
        {isApproved ? "✿" : isSimulated ? "✦" : "·"}
      </span>
      <h1 className="mt-4 font-display text-4xl text-plum-900 md:text-5xl">
        {isApproved && "¡Gracias por tu compra!"}
        {isSimulated && "Pedido simulado"}
        {!isApproved && !isSimulated && "Procesando tu pago"}
      </h1>
      <p className="mt-3 max-w-md text-plum-800/70">
        {isApproved &&
          "Te enviaremos un correo con los detalles y el seguimiento de tu pedido."}
        {isSimulated &&
          "Wompi aún no está configurado, así que este pedido es de prueba. Cuando agregues tus llaves, el cobro será real."}
        {!isApproved && !isSimulated &&
          "Estamos confirmando tu pago. Esto puede tardar unos minutos."}
      </p>
      {searchParams.ref && (
        <p className="mt-3 text-xs text-plum-800/50">
          Referencia: {searchParams.ref}
        </p>
      )}
      <Link href="/productos" className="mt-8">
        <Button variant="dark">Seguir explorando</Button>
      </Link>
    </div>
  );
}
