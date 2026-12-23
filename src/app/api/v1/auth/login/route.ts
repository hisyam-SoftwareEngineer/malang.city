import type { NextRequest } from "next/server";
import { ZodError } from "zod";
import {
  applySessionCookie,
  AuthError,
  loginInputSchema,
  loginWithEmailPassword,
} from "@/modules/auth";
import { ipHashFromHeaders, userAgentHashFromHeaders } from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";

/** POST /api/v1/auth/login — login email+password (staf AK-01a; pengguna terverifikasi). */
export async function POST(request: NextRequest) {
  try {
    if (!request.headers.get("idempotency-key")) {
      return errorResponse(
        "idempotency_key_required",
        "Header Idempotency-Key wajib disertakan (KV-05).",
        400
      );
    }

    const parsed = loginInputSchema.parse(await request.json());

    const result = await loginWithEmailPassword({
      email: parsed.email,
      password: parsed.password,
      meta: {
        ipHash: ipHashFromHeaders(request.headers),
        userAgentHash: userAgentHashFromHeaders(request.headers),
      },
    });

    const response = okResponse({
      session_created: true,
      role: result.role,
    });
    applySessionCookie(response, result.token, result.expiresAt);
    return response;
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
    return errorResponse("INTERNAL_ERROR", "Gagal memproses login.", 500);
  }
}
