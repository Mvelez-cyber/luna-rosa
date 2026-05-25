import { NextRequest, NextResponse } from "next/server";
import {
  buildCheckoutParams,
  isWompiConfigured,
  createTransaction
} from "@/lib/wompi/client";
import { generateReference } from "@/lib/utils";

/**
 * Inicia una transacción Wompi.
 *
 * Mientras no estén configuradas las llaves devuelve `mode: "simulated"`
 * para que la UI pueda mostrar un flujo de prueba sin romper.
 *
 * Cuando las llaves estén presentes devuelve `mode: "redirect"` con la URL
 * del Web Checkout de Wompi (forma más simple de integrar sin manejar PCI).
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { customer, amountInCents, currency = "COP" } = body as {
      customer: { email: string; fullName?: string; phone?: string };
      amountInCents: number;
      currency?: "COP" | "USD";
    };

    if (!customer?.email || !amountInCents || amountInCents <= 0) {
      return NextResponse.json(
        { error: "Datos del pedido incompletos." },
        { status: 400 }
      );
    }

    const reference = generateReference();

    if (!isWompiConfigured()) {
      // Modo de desarrollo: no hay llaves, devolvemos referencia simulada.
      await createTransaction({
        reference,
        amountInCents,
        currency,
        customerEmail: customer.email
      });
      return NextResponse.json({
        mode: "simulated",
        reference,
        message:
          "Wompi no está configurado. Agrega tus llaves en .env.local para procesar pagos reales."
      });
    }

    const params = buildCheckoutParams({
      reference,
      amountInCents,
      currency,
      customerEmail: customer.email,
      customerData: {
        fullName: customer.fullName,
        phoneNumber: customer.phone
      }
    });

    if (!params) {
      return NextResponse.json(
        { error: "No fue posible construir el checkout." },
        { status: 500 }
      );
    }

    // Web Checkout: el usuario es redirigido al dominio seguro de Wompi.
    const qs = new URLSearchParams({
      "public-key": params.publicKey,
      currency: params.currency,
      "amount-in-cents": String(params.amountInCents),
      reference: params.reference,
      "signature:integrity": params.signature.integrity,
      "redirect-url": params.redirectUrl ?? "",
      "customer-data:email": params.customerEmail
    });

    const checkoutUrl = `https://checkout.wompi.co/p/?${qs.toString()}`;

    return NextResponse.json({
      mode: "redirect",
      reference,
      checkoutUrl
    });
  } catch (err) {
    console.error("[wompi/create-transaction]", err);
    return NextResponse.json(
      { error: "Error procesando la transacción." },
      { status: 500 }
    );
  }
}
