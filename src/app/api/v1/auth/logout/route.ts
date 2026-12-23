import type { NextRequest } from "next/server";
import {
  clearSessionCookie,
  readSessionTokenFromRequest,
  revokeSessionByToken,
} from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";

/** POST /api/v1/auth/logout — hapus sesi aktif; cookie lama tidak valid (AC-AK06-1). */
export async function POST(request: NextRequest) {
  if (!request.headers.get("idempotency-key")) {
    return errorResponse(
      "idempotency_key_required",
      "Header Idempotency-Key wajib disertakan (KV-05).",
      400
    );
  }

  const token = readSessionTokenFromRequest(request);
  if (token) {
    await revokeSessionByToken(token);
  }

  const response = okResponse({ message: "sesi dihapus" });
  clearSessionCookie(response);
  return response;
}
