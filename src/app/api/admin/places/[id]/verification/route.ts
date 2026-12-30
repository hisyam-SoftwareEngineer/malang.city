import type { NextRequest } from "next/server";
import {
  readSessionTokenFromRequest,
  validateSessionToken,
} from "@/modules/auth";
import {
  adminSetVerification,
  canChangeVerification,
  verificationInputSchema,
} from "@/modules/directory";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/**
 * MOD-02 alur verifikasi kurator/admin (US-02): hanya admin|kurator yang boleh
 * mengubah status. Setiap mutasi membukukan VerificationVisit + AuditLog
 * append-only di dalam layanan (I-3/I-4).
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const idempotencyKey = request.headers.get("idempotency-key");
    if (!idempotencyKey) {
      return errorResponse(
        "idempotency_key_required",
        "Header idempotency-key wajib untuk operasi tulis.",
        400
      );
    }

    const token = readSessionTokenFromRequest(request);
    const session = token ? await validateSessionToken(token) : null;
    if (!session) {
      return errorResponse("unauthenticated", "Sesi login diperlukan.", 401);
    }
    if (!canChangeVerification(session.role)) {
      return errorResponse(
        "forbidden",
        "Hanya admin atau kurator yang boleh mengubah status verifikasi.",
        403
      );
    }

    const body = await parseJsonBody(request);
    if (!body.ok) return body.response;
    const parsed = verificationInputSchema.parse(body.data);

    const place = await adminSetVerification(
      { role: session.role, userId: session.userId },
      id,
      parsed
    );
    return okResponse({ id: place.id, verificationStatus: place.verificationStatus });
  } catch (error) {
    return handleApiError(
      error,
      "admin/places/[id]/verification",
      "Gagal menyimpan keputusan verifikasi."
    );
  }
}
