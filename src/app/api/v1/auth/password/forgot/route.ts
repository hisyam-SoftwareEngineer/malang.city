import type { NextRequest } from "next/server";
import {
  forgotPasswordInputSchema,
  ipHashFromHeaders,
  requestPasswordReset,
  userAgentHashFromHeaders,
} from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/** POST /api/v1/auth/password/forgot — respons SELALU generik (anti-enumeration AK-11). */
export async function POST(request: NextRequest) {
  try {
    if (!request.headers.get("idempotency-key")) {
      return errorResponse(
        "idempotency_key_required",
        "Header Idempotency-Key wajib disertakan (KV-05).",
        400
      );
    }

    const body = await parseJsonBody(request);
    if (!body.ok) return body.response;

    const parsed = forgotPasswordInputSchema.parse(body.data);

    const result = await requestPasswordReset({
      email: parsed.email,
      locale: parsed.locale,
      meta: {
        ipHash: ipHashFromHeaders(request.headers),
        userAgentHash: userAgentHashFromHeaders(request.headers),
      },
    });

    return okResponse(result);
  } catch (error) {
    return handleApiError(error, "auth/password/forgot", "Gagal memproses permintaan reset.");
  }
}
