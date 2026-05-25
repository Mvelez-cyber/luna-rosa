import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookChecksum } from "@/lib/wompi/signature";
import type { WompiWebhookEvent } from "@/lib/wompi/types";

/**
 * Endpoint para los eventos de Wompi.
 * Configurar en: https://comercios.wompi.co → Eventos → URL del webhook
 *
 * El cuerpo del evento contiene `signature.properties` con la lista de
 * propiedades que deben concatenarse para reconstruir el checksum.
 */
export async function POST(req: NextRequest) {
  try {
    const event = (await req.json()) as WompiWebhookEvent;
    const eventsSecret = process.env.WOMPI_EVENTS_SECRET;

    if (!eventsSecret) {
      console.warn("[wompi/webhook] WOMPI_EVENTS_SECRET no configurado.");
      return NextResponse.json({ ok: true, skipped: true });
    }

    const flat: Record<string, string | number> = {};
    const walk = (obj: any, prefix = "") => {
      for (const [k, v] of Object.entries(obj)) {
        const key = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === "object") walk(v, key);
        else flat[key] = v as string | number;
      }
    };
    walk(event.data);

    const valid = verifyWebhookChecksum({
      properties: event.signature.properties,
      values: flat,
      timestamp: event.timestamp,
      eventsSecret,
      receivedChecksum: event.signature.checksum
    });

    if (!valid) {
      return NextResponse.json(
        { error: "Firma inválida" },
        { status: 401 }
      );
    }

    // TODO: aquí persistir el estado del pedido cuando se conecte una DB.
    //   - APPROVED → marcar pedido como pagado, disparar email, descontar stock
    //   - DECLINED / VOIDED / ERROR → notificar y liberar reserva
    console.log("[wompi/webhook] evento válido", {
      reference: event.data.transaction.reference,
      status: event.data.transaction.status
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[wompi/webhook]", err);
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
