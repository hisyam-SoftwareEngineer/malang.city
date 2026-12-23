/**
 * S2 Akun — AK-01d: klasifikasi token verifikasi email (domain murni).
 * Dipakai jalur signup pengguna (email+password) dan akun staf.
 */

const HOUR_MS = 60 * 60_000;

export type VerifyTokenClassification =
  | "valid"
  | "token_expired"
  | "token_used";

export function buildVerifyExpiry(now: Date, ttlHours: number): Date {
  return new Date(now.getTime() + Math.max(1, Math.floor(ttlHours)) * HOUR_MS);
}

export function classifyVerifyToken(
  token: { expiresAt: Date; usedAt: Date | null },
  now: Date
): VerifyTokenClassification {
  if (token.usedAt !== null) return "token_used";
  if (now.getTime() >= token.expiresAt.getTime()) return "token_expired";
  return "valid";
}
