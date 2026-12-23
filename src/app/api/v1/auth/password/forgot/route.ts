import type { NextRequest } from "next/server";
import { ZodError } from "zod";
import {
  AuthError,
  forgotPasswordInputSchema,
  requestPasswordReset,
} from "@/modules/auth";
import { ipHashFromHeaders, userAgentHashFromHeaders } from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";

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

    const parsed = forgotPasswordInputSchema.parse(await request.json());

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
    if (error instanceof ZodError) {
      return errorResponse("VALIDATION_ERROR", "Input tidak valid.", 400, {
        details: error.flatten(),
      });
    }
    if (error instanceof AuthError) {
      const headers = error.retryAfterSeconds
        ? { "Retry-After": String(error.retryAfterSeconds) }
        : undefined;
      return errorResponse(error.code, error.message, error.httpStatus, { headers });
    }
    return errorResponse("INTERNAL_ERROR", "Gagal memproses permintaan reset.", 500);
  }
}
