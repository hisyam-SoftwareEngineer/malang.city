import { prisma } from "@/shared/lib/prisma";

/**
 * MOD-07: Moderation, Sensitive Routing & Immutable Audit Log (PIC: Alfath)
 * Covers: US-08, US-11, US-12, US-37 (zero-leak sensitive redirect), US-38 (moderator override).
 */
const SENSITIVE_KEYWORDS = [
  "kekerasan",
  "pelecehan",
  "kdrt",
  "perkosaan",
  "bullying",
  "harassment",
  "violence",
  "abuse",
];

export function detectSensitiveReport(text: string): boolean {
  const normalized = text.toLowerCase();
  return SENSITIVE_KEYWORDS.some((kw) => normalized.includes(kw));
}

export async function recordAuditLog(params: {
  entityType: "PLACE" | "BUSINESS_CLAIM" | "REPORT" | "RUANG";
  entityId: string;
  action: string;
  oldStatus?: string;
  newStatus?: string;
  reason?: string;
  actorId?: string;
}) {
  return prisma.auditLog.create({
    data: params,
  });
}

