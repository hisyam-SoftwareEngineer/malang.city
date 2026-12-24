/**
 * S2 Akun — repository User (satu-satunya tempat prisma.user).
 * Pemanggilan domain bersih; tidak ada email/IP mentah di log.
 */
import { prisma } from "@/shared/lib/prisma";

export async function findUserByEmail(email: string) {
  return prisma.user.findFirst({ where: { email } });
}

export async function findUserById(id: string) {
  return prisma.user.findFirst({ where: { id } });
}

export async function createUserWithPassword(input: {
  email: string;
  passwordHash: string;
  role?: string;
}) {
  return prisma.user.create({
    data: {
      email: input.email,
      passwordHash: input.passwordHash,
      role: input.role ?? "pengguna",
      preferredLocale: "id",
    },
  });
}

export async function markEmailVerified(userId: string, verifiedAt: Date) {
  return prisma.user.update({
    where: { id: userId },
    data: { emailVerifiedAt: verifiedAt },
  });
}

export async function updateUserPasswordHash(userId: string, passwordHash: string) {
  return prisma.user.update({ where: { id: userId }, data: { passwordHash } });
}

export async function updateUserConsent(
  userId: string,
  consentVersion: string,
  ageConfirmedAt: Date,
) {
  return prisma.user.update({
    where: { id: userId },
    data: { consentVersion, ageConfirmedAt },
    select: { id: true },
  });
}
