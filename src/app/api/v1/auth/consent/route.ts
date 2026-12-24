import type { NextRequest } from "next/server";
import { env } from "@/shared/lib/env";
import { prisma } from "@/shared/lib/prisma";
import { errorResponse, okResponse } from "@/shared/lib/api-response";
import { readSessionTokenFromRequest, validateSessionToken } from "@/modules/auth";
import { recordConsent } from "@/modules/auth/domain/consent";

/** POST /api/v1/auth/consent — record age-gate + layered consent (Q-55). */
export async function POST(request: NextRequest) {
  const token = readSessionTokenFromRequest(request);
  if (!token) {
    return errorResponse("unauthenticated", "Session requis.", 401);
  }

  const session = await validateSessionToken(token);
  if (!session) {
    return errorResponse("unauthenticated", "Sesi tidak valid atau sudah kedaluwarsa.", 401);
  }

  const consentInput = recordConsent({
    userId: session.userId,
    policyVersion: env.CONSENT_POLICY_VERSION,
    purpose: "AGE_GATE_AND_PRIVACY",
  });

  await prisma.consentLog.create({ data: consentInput });

  await prisma.user.update({
    where: { id: session.userId },
    data: {
      consentVersion: env.CONSENT_POLICY_VERSION,
      ageConfirmedAt: new Date(),
    },
  });

  return okResponse({ ok: true });
}
