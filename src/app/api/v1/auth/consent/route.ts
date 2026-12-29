import type { NextRequest } from "next/server";
import { env } from "@/shared/lib/env";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { handleApiError } from "@/shared/lib/error-handler";
import { readSessionTokenFromRequest, validateSessionToken } from "@/modules/auth";
import { saveUserConsent } from "@/modules/auth/services/consent.service";

/** POST /api/v1/auth/consent — record age-gate + layered consent (Q-55). */
export async function POST(request: NextRequest) {
  try {
    const token = readSessionTokenFromRequest(request);
    if (!token) {
      return errorResponse("unauthenticated", "Sesi diperlukan.", 401);
    }

    const session = await validateSessionToken(token);
    if (!session) {
      return errorResponse("unauthenticated", "Sesi tidak valid atau sudah kedaluwarsa.", 401);
    }

    await saveUserConsent({
      userId: session.userId,
      policyVersion: env.CONSENT_POLICY_VERSION,
      purpose: "AGE_GATE_AND_PRIVACY",
    });

    return okResponse({ ok: true });
  } catch (error) {
    return handleApiError(error, "auth/consent", "Gagal menyimpan persetujuan.");
  }
}
