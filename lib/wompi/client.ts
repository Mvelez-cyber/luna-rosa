import type {
  WompiTransactionRequest,
  WompiTransactionResponse
} from "./types";
import { buildIntegritySignature } from "./signature";

const WOMPI_ENDPOINTS = {
  sandbox: "https://sandbox.wompi.co/v1",
  production: "https://production.wompi.co/v1"
} as const;

function getConfig() {
  const env = (process.env.WOMPI_ENV ?? "sandbox") as "sandbox" | "production";
  return {
    env,
    apiUrl: WOMPI_ENDPOINTS[env],
    publicKey: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY ?? "",
    privateKey: process.env.WOMPI_PRIVATE_KEY ?? "",
    integritySecret: process.env.WOMPI_INTEGRITY_SECRET ?? "",
    eventsSecret: process.env.WOMPI_EVENTS_SECRET ?? ""
  };
}

export function isWompiConfigured(): boolean {
  const cfg = getConfig();
  return Boolean(cfg.publicKey && cfg.privateKey && cfg.integritySecret);
}

/**
 * Construye los parámetros que el Widget de Wompi necesita en el frontend.
 * Cuando aún no haya llaves configuradas, devuelve `null` para que la UI
 * pueda renderizar un estado de "simulación".
 */
export function buildCheckoutParams(req: WompiTransactionRequest) {
  const cfg = getConfig();
  if (!isWompiConfigured()) return null;

  const signature = buildIntegritySignature({
    reference: req.reference,
    amountInCents: req.amountInCents,
    currency: req.currency,
    integritySecret: cfg.integritySecret
  });

  return {
    publicKey: cfg.publicKey,
    currency: req.currency,
    amountInCents: req.amountInCents,
    reference: req.reference,
    signature: { integrity: signature },
    customerEmail: req.customerEmail,
    redirectUrl:
      req.redirectUrl ??
      `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/checkout/resultado`,
    customerData: req.customerData,
    shippingAddress: req.shippingAddress
  };
}

/**
 * Crea una transacción usando la API directa (server-to-server).
 * Útil si en el futuro se quiere ofrecer pago sin redirección al Widget.
 * Por ahora queda como esqueleto; la implementación completa requiere
 * tokenización de tarjeta y "acceptance_token", que se añadirán cuando
 * se conecten las llaves.
 */
export async function createTransaction(
  req: WompiTransactionRequest
): Promise<WompiTransactionResponse> {
  const cfg = getConfig();

  if (!isWompiConfigured()) {
    // Modo simulado: devuelve un objeto coherente para desarrollo local.
    return {
      id: `SIMULATED-${req.reference}`,
      status: "PENDING",
      reference: req.reference,
      amountInCents: req.amountInCents,
      currency: req.currency
    };
  }

  // TODO: implementar el flujo completo cuando se rellenen las llaves:
  //   1. GET /merchants/{public_key} para obtener acceptance_token
  //   2. POST /tokens/cards con datos de la tarjeta
  //   3. POST /transactions con payment_method + acceptance_token
  throw new Error(
    "createTransaction: implementación pendiente. Por ahora se usa el Widget."
  );
}

export const wompiConfig = getConfig;
