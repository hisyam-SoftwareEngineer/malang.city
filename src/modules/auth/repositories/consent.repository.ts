/**
 * S2 Akun — repository ConsentLog (Q-55).
 * Satu-satunya tempat prisma.consentLog diakses.
 */
import { prisma } from "@/shared/lib/prisma";
import type { ConsentLogInput } from "@/modules/auth/domain/consent";

export async function createConsentLog(data: ConsentLogInput) {
  return prisma.consentLog.create({ data });
}

export async function saveConsentAtomic(params: {
  userId: string;
  purpose: string;
  policyVersion: string;
  grantedAt: Date;
}): Promise<void> {
  await prisma.$transaction([
    prisma.consentLog.create({
      data: {
        userId: params.userId,
        purpose: params.purpose,
        policyVersion: params.policyVersion,
        granted: true,
        grantedAt: params.grantedAt,
      },
    }),
    prisma.user.update({
      where: { id: params.userId },
      data: {
        consentVersion: params.policyVersion,
        ageConfirmedAt: params.grantedAt,
      },
      select: { id: true },
    }),
  ]);
}
