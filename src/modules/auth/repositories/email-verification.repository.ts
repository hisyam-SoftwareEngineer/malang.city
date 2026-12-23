/** S2 Akun — AK-01d repository token verifikasi email (hash-only, replace lama). */
import { prisma } from "@/shared/lib/prisma";

export async function issueVerifyToken(input: {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}) {
  await prisma.emailVerificationToken.deleteMany({ where: { userId: input.userId } });
  return prisma.emailVerificationToken.create({
    data: {
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
    },
  });
}

export async function findVerifyTokenByHash(tokenHash: string) {
  return prisma.emailVerificationToken.findUnique({ where: { tokenHash } });
}

export async function markVerifyTokenUsed(id: string, usedAt: Date) {
  return prisma.emailVerificationToken.update({
    where: { id },
    data: { usedAt },
  });
}
