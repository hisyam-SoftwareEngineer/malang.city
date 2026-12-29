import type { NextRequest } from "next/server";
import { signupInputSchema, signupWithEmail } from "@/modules/auth";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/** POST /api/v1/auth/signup — registrasi pengguna email+password (verifikasi email wajib). */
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

    const parsed = signupInputSchema.parse(body.data);

    const result = await signupWithEmail({
      email: parsed.email,
      password: parsed.password,
      locale: parsed.locale,
    });

    return okResponse(result);
  } catch (error) {
    return handleApiError(error, "auth/signup", "Gagal memproses pendaftaran.");
  }
}
