export type WompiCurrency = "COP" | "USD";

export interface WompiTransactionRequest {
  reference: string;
  amountInCents: number;
  currency: WompiCurrency;
  customerEmail: string;
  redirectUrl?: string;
  customerData?: {
    fullName?: string;
    phoneNumber?: string;
    legalId?: string;
    legalIdType?: string;
  };
  shippingAddress?: {
    addressLine1: string;
    city: string;
    region: string;
    country: string;
    postalCode?: string;
  };
}

export interface WompiTransactionResponse {
  id: string;
  status: "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR";
  reference: string;
  amountInCents: number;
  currency: WompiCurrency;
  paymentLink?: string;
  raw?: unknown;
}

export interface WompiWebhookEvent {
  event: string;
  data: {
    transaction: {
      id: string;
      status: string;
      reference: string;
      amount_in_cents: number;
      currency: string;
      customer_email: string;
    };
  };
  timestamp: number;
  signature: {
    checksum: string;
    properties: string[];
  };
  environment: "test" | "prod";
}
