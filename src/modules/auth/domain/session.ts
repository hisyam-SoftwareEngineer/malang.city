/**
 * S2 Akun — AK-06: aturan validitas sesi (domain murni).
 * TTL idle + absolut, rolling refresh — semua angka dari konfigurasi (env.ts).
 */

export interface SessionClock {
  createdAt: Date;
  lastActiveAt: Date;
  expiresAt: Date;
}

export interface SessionPolicy {
  idleMinutes: number;
  maxDays: number;
}

export type SessionInvalidReason = "idle_expired" | "absolute_expired" | "expired_at";

const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;

export function isSessionValid(
  clock: SessionClock,
  now: Date,
  policy: SessionPolicy
): { valid: boolean; reason?: SessionInvalidReason } {
  if (now.getTime() >= clock.expiresAt.getTime()) {
    return { valid: false, reason: "expired_at" };
  }
  const idleMs = policy.idleMinutes * MINUTE_MS;
  if (now.getTime() - clock.lastActiveAt.getTime() > idleMs) {
    return { valid: false, reason: "idle_expired" };
  }
  const absoluteMs = policy.maxDays * DAY_MS;
  if (now.getTime() - clock.createdAt.getTime() > absoluteMs) {
    return { valid: false, reason: "absolute_expired" };
  }
  return { valid: true };
}

/** Batas waktu baris DB: min(now + idle TTL, createdAt + absolut TTL). */
export function computeSessionExpiry(
  now: Date,
  createdAt: Date,
  policy: SessionPolicy
): Date {
  const byIdle = new Date(now.getTime() + policy.idleMinutes * MINUTE_MS);
  const byAbsolute = new Date(createdAt.getTime() + policy.maxDays * DAY_MS);
  return byIdle.getTime() < byAbsolute.getTime() ? byIdle : byAbsolute;
}

export function isStaffRole(role: string): boolean {
  return role === "admin" || role === "kurator" || role === "editor";
}
