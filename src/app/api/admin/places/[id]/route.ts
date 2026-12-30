import type { NextRequest } from "next/server";
import {
  readSessionTokenFromRequest,
  validateSessionToken,
} from "@/modules/auth";
import {
  adminUpdatePlace,
  canUpdatePlace,
  canViewAdminListings,
  placeUpdateSchema,
} from "@/modules/directory";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/**
 * MOD-02 alur admin/kurator/editor — pembaruan tempat (parsial).
 * params adalah Promise di Next 16 dan wajib di-await.
 */
export async function PATCH(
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
    if (!canViewAdminListings(session.role)) {
      return errorResponse("forbidden", "Peran tidak berwenang mengubah tempat.", 403);
    }
    if (!canUpdatePlace(session.role)) {
      return errorResponse("forbidden", "Peran tidak berwenang mengubah tempat.", 403);
    }

    const body = await parseJsonBody(request);
    if (!body.ok) return body.response;
    const parsed = placeUpdateSchema.parse(body.data);

    const place = await adminUpdatePlace(
      { role: session.role, userId: session.userId },
      id,
      parsed
    );
    return okResponse({ id: place.id });
  } catch (error) {
    return handleApiError(error, "admin/places/[id]", "Gagal memperbarui tempat.");
  }
}
