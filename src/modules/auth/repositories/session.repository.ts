/** S2 Akun — AK-06 repository Session (token hanya sebagai hash). */
import { prisma } from "@/shared/lib/prisma";

export async function createSession(input: {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  ipHash?: string | null;
  userAgentHash?: string | null;
}) {
  return prisma.session.create({
    data: {
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
      ipHash: input.ipHash ?? null,
      userAgentHash: input.userAgentHash ?? null,
    },
  });
}

export async function findSessionWithUserByTokenHash(tokenHash: string) {
  return prisma.session.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true,
          emailVerifiedAt: true,
          deletedAt: true,
        },
      },
    },
  });
}

export async function touchSession(
  id: string,
  lastActiveAt: Date,
  expiresAt: Date
) {
  return prisma.session.update({
    where: { id },
    data: { lastActiveAt, expiresAt },
  });
}

export async function deleteSessionByTokenHash(tokenHash: string) {
  await prisma.session.deleteMany({ where: { tokenHash } });
}

export async function deleteAllSessionsByUserId(userId: string) {
  await prisma.session.deleteMany({ where: { userId } });
}

export async function deleteExpiredSessions(now: Date) {
  await prisma.session.deleteMany({ where: { expiresAt: { lt: now } } });
}
