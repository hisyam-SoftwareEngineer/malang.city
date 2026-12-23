/** S2 Akun — AK-11 repository token reset password (hash-only, satu aktif per akun). */
import { prisma } from "@/shared/lib/prisma";

export async function issueResetToken(input: {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}) {
  await prisma.passwordResetToken.deleteMany({ where: { userId: input.userId } });
  return prisma.passwordResetToken.create({
    data: {
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
    },
  });
}

export async function findResetTokenByHash(tokenHash: string) {
  return prisma.passwordResetToken.findUnique({ where: { tokenHash } });
}

export async function markResetTokenUsed(id: string, usedAt: Date) {
  return prisma.passwordResetToken.update({ where: { id }, data: { usedAt } });
}
