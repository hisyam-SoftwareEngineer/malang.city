import { okResponse } from "@/shared/lib/api-response";

/**
 * MOD-08 (US-27): Placeholder webhook for WhatsApp Civic Reporting intake.
 */
export async function GET() {
  return okResponse({
    webhook: "whatsapp",
    status: "ready-for-verification",
  });
}

