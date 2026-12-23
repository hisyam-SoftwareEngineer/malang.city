import type { NextRequest } from "next/server";
import { ZodError } from "zod";
import {
  AuthError,
  resetPasswordInputSchema,
  resetPasswordWithToken,
} from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";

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

    const parsed = resetPasswordInputSchema.parse(await request.json());

    const result = await resetPasswordWithToken({
      token: parsed.token,
      newPassword: parsed.new_password,
    });

    return okResponse(result);
  } catch (error) {
    if (error instanceof ZodError) {
      return errorResponse("VALIDATION_ERROR", "Input tidak valid.", 400, {
        details: error.flatten(),
      });
    }
    if (error instanceof AuthError) {
      return errorResponse(error.code, error.message, error.httpStatus);
    }
    return errorResponse("INTERNAL_ERROR", "Gagal memproses reset password.", 500);
  }
}
