/**
 * S2 Akun — AK-11: klasifikasi token reset password (domain murni).
 * Token state = { expiresAt, usedAt } dari repository (sudah berupa Date).
 */

const MINUTE_MS = 60_000;

export type ResetTokenClassification =
  | "valid"
  | "reset_token_expired"
  | "reset_token_used";

export function buildResetExpiry(now: Date, ttlMinutes: number): Date {
  return new Date(now.getTime() + Math.max(1, Math.floor(ttlMinutes)) * MINUTE_MS);
}

export function classifyResetToken(
  token: { expiresAt: Date; usedAt: Date | null },
  now: Date
): ResetTokenClassification {
  if (token.usedAt !== null) return "reset_token_used";
  if (now.getTime() >= token.expiresAt.getTime()) return "reset_token_expired";
  return "valid";
}
