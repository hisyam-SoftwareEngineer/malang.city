import type { NextRequest } from "next/server";
import { resetPasswordInputSchema, resetPasswordWithToken } from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/** POST /api/v1/auth/password/reset — set password baru + revoke semua sesi (FR-AK11-05). */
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

    const parsed = resetPasswordInputSchema.parse(body.data);

    const result = await resetPasswordWithToken({
      token: parsed.token,
      newPassword: parsed.new_password,
    });

    return okResponse(result);
  } catch (error) {
    return handleApiError(error, "auth/password/reset", "Gagal memproses reset password.");
  }
}
