/**
 * S2 Akun — AK-08 repository counter percobaan login (hash only).
 * Unique compound (emailHash, ipHash, windowStart) → upsert increment.
 */
import { prisma } from "@/shared/lib/prisma";

export async function recordLoginFailure(input: {
  emailHash: string;
  ipHash: string;
  windowStart: Date;
}) {
  await prisma.loginAttempt.upsert({
    where: {
      emailHash_ipHash_windowStart: {
        emailHash: input.emailHash,
        ipHash: input.ipHash,
        windowStart: input.windowStart,
      },
    },
    create: {
      emailHash: input.emailHash,
      ipHash: input.ipHash,
      windowStart: input.windowStart,
      count: 1,
    },
    update: { count: { increment: 1 } },
  });
}

async function sumCount(where: Record<string, unknown>): Promise<number> {
  const agg = await prisma.loginAttempt.aggregate({
    where,
    _sum: { count: true },
  });
  return agg._sum.count ?? 0;
}

export async function countFailuresForEmail(
  emailHash: string,
  sinceWindowStart: Date
): Promise<number> {
  return sumCount({ emailHash, windowStart: { gte: sinceWindowStart } });
}

export async function countFailuresForIp(
  ipHash: string,
  sinceWindowStart: Date
): Promise<number> {
  return sumCount({ ipHash, windowStart: { gte: sinceWindowStart } });
}

export async function clearFailuresForEmail(emailHash: string) {
  await prisma.loginAttempt.deleteMany({ where: { emailHash } });
}

export async function pruneLoginAttempts(before: Date) {
  await prisma.loginAttempt.deleteMany({ where: { windowStart: { lt: before } } });
}
