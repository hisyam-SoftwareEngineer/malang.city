import type { NextRequest } from "next/server";
import {
  applySessionCookie,
  ipHashFromHeaders,
  loginInputSchema,
  loginWithEmailPassword,
  userAgentHashFromHeaders,
} from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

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

    const body = await parseJsonBody(request);
    if (!body.ok) return body.response;

    const parsed = loginInputSchema.parse(body.data);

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
    return handleApiError(error, "auth/login", "Gagal memproses login.");
  }
}
