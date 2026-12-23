/**
 * S2 Akun — NFR-AUD-03: penulis event auth ke audit_logs (append-only, tanpa PII).
 * reason hanya kode ("invalid_credentials", "rate_limited", dst) — bukan email/IP.
 */
import { prisma } from "@/shared/lib/prisma";

export async function writeAuthAudit(input: {
  action: string; // "auth.login", "auth.signup", dst.
  actorId?: string | null;
  entityId?: string;
  reason?: string | null;
}) {
  await prisma.auditLog.create({
    data: {
      entityType: "USER",
      entityId: input.entityId ?? input.actorId ?? "anonymous",
      action: input.action,
      actorId: input.actorId ?? null,
      reason: input.reason ?? null,
    },
  });
}
