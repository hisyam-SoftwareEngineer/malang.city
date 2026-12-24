/**
 * S2 Akun — repository ConsentLog (Q-55).
 * Satu-satunya tempat prisma.consentLog diakses.
 */
import { prisma } from "@/shared/lib/prisma";
import type { ConsentLogInput } from "@/modules/auth/domain/consent";

export async function createConsentLog(data: ConsentLogInput) {
  return prisma.consentLog.create({ data });
}
