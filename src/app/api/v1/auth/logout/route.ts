import type { NextRequest } from "next/server";
import {
  clearSessionCookie,
  readSessionTokenFromRequest,
  revokeSessionByToken,
} from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError } from "@/shared/lib/error-handler";

/** POST /api/v1/auth/logout — hapus sesi aktif; cookie lama tidak valid (AC-AK06-1). */
export async function POST(request: NextRequest) {
  try {
    if (!request.headers.get("idempotency-key")) {
      return errorResponse(
        "idempotency_key_required",
        "Header Idempotency-Key wajib disertakan (KV-05).",
        400
      );
    }

    const token = readSessionTokenFromRequest(request);
    if (token) {
      try {
        await revokeSessionByToken(token);
      } catch (error) {
        const res = handleApiError(error, "auth/logout", "Gagal menghapus sesi di server.");
        clearSessionCookie(res);
        return res;
      }
    }

    const response = okResponse({ message: "sesi dihapus" });
    clearSessionCookie(response);
    return response;
  } catch (error) {
    const res = handleApiError(error, "auth/logout", "Gagal memproses logout.");
    clearSessionCookie(res);
    return res;
  }
}
