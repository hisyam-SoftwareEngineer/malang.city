/**
 * MOD-08: WhatsApp Bot, Visitor Analytics & Open Data (PIC: Member #8 TBD)
 * Covers: US-22 (visitor locale/origin analytics), US-26 (B2G anonymous data),
 * US-27 (WhatsApp reporting webhook), US-31 (Open Data CSV/API readiness).
 */
export interface WhatsAppInboundPayload {
  from: string;
  text: string;
  mediaUrl?: string;
}

export function normalizeWhatsAppMessage(payload: WhatsAppInboundPayload) {
  return {
    sourceChannel: "WHATSAPP" as const,
    text: payload.text.trim(),
    hasMedia: Boolean(payload.mediaUrl),
  };
}

