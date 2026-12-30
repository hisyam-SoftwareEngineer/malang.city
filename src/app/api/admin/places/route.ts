import type { NextRequest } from "next/server";
import {
  readSessionTokenFromRequest,
  validateSessionToken,
} from "@/modules/auth";
import {
  adminCreatePlace,
  adminSearchPlaces,
  canCreatePlace,
  canViewAdminListings,
  placeInputSchema,
} from "@/modules/directory";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError, parseJsonBody } from "@/shared/lib/error-handler";

/**
 * MOD-02 alur admin/kurator/editor — daftar & pembuatan tempat.
 * Rute web-monolith (KV-02: BUKAN /api/v1). Tulis wajib Idempotency-Key (KV-05).
 * Layanan tetap di modul; handler hanya gate sesi + parse + envelope.
 */
async function readAdminSession(request: NextRequest) {
  const token = readSessionTokenFromRequest(request);
  return token ? validateSessionToken(token) : null;
}

function adminQueryFromSearchParams(sp: URLSearchParams) {
  return {
    q: sp.get("q") ?? undefined,
    district: sp.get("district") ?? undefined,
    category: sp.get("category") ?? undefined,
    // Nilai mentah dari query string; schema admin memvalidasi enum (ZodError -> 400).
    verificationStatus: (sp.get("status") ?? sp.get("verificationStatus") ?? undefined) as
      | "UNVERIFIED"
      | "PENDING"
      | "VERIFIED"
      | "EXPIRED"
      | undefined,
    page: sp.get("page") ? Number(sp.get("page")) : 1,
    limit: sp.get("limit") ? Number(sp.get("limit")) : 20,
  };
}

export async function GET(request: NextRequest) {
  try {
    const session = await readAdminSession(request);
    if (!session) {
      return errorResponse("unauthenticated", "Sesi login diperlukan.", 401);
    }
    if (!canViewAdminListings(session.role)) {
      return errorResponse("forbidden", "Peran tidak berwenang mengakses direktori admin.", 403);
    }

    const result = await adminSearchPlaces(
      adminQueryFromSearchParams(request.nextUrl.searchParams)
    );

    return okResponse(result.items, { pagination: result.pagination });
  } catch (error) {
    return handleApiError(error, "admin/places", "Gagal memuat daftar tempat admin.");
  }
}

export async function POST(request: NextRequest) {
  try {
    const idempotencyKey = request.headers.get("idempotency-key");
    if (!idempotencyKey) {
      return errorResponse(
        "idempotency_key_required",
        "Header idempotency-key wajib untuk operasi tulis.",
        400
      );
    }

    const session = await readAdminSession(request);
    if (!session) {
      return errorResponse("unauthenticated", "Sesi login diperlukan.", 401);
    }
    if (!canCreatePlace(session.role)) {
      return errorResponse("forbidden", "Peran tidak berwenang membuat tempat.", 403);
    }

    const body = await parseJsonBody(request);
    if (!body.ok) return body.response;
    const parsed = placeInputSchema.parse(body.data);

    const place = await adminCreatePlace(
      { role: session.role, userId: session.userId },
      parsed
    );
    return okResponse({ id: place.id, slug: place.slug }, undefined, 201);
  } catch (error) {
    return handleApiError(error, "admin/places", "Gagal menyimpan tempat baru.");
  }
}
