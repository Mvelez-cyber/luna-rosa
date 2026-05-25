import { createHash } from "crypto";

/**
 * Firma de integridad para transacciones Wompi:
 *   SHA256(reference + amountInCents + currency + integritySecret)
 * Docs: https://docs.wompi.co/docs/colombia/widget-checkout-web/#firma-de-integridad
 */
export function buildIntegritySignature(params: {
  reference: string;
  amountInCents: number;
  currency: string;
  integritySecret: string;
}): string {
  const { reference, amountInCents, currency, integritySecret } = params;
  const concatenated = `${reference}${amountInCents}${currency}${integritySecret}`;
  return createHash("sha256").update(concatenated).digest("hex");
}

/**
 * Verificación del checksum que Wompi envía en sus webhooks.
 * Las propiedades incluidas en el checksum se especifican dentro del propio evento.
 */
export function verifyWebhookChecksum(params: {
  properties: string[];
  values: Record<string, string | number>;
  timestamp: number;
  eventsSecret: string;
  receivedChecksum: string;
}): boolean {
  const { properties, values, timestamp, eventsSecret, receivedChecksum } = params;
  const concatenated =
    properties.map((p) => values[p]).join("") + timestamp + eventsSecret;
  const expected = createHash("sha256").update(concatenated).digest("hex");
  return expected === receivedChecksum;
}
