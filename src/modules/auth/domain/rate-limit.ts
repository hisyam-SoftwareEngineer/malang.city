/**
 * S2 Akun — AK-08: aturan rate limit login (domain murni).
 * Counter per-email-hash dan per-ip-hash (hash only — NFR-PRIV-11).
 */

import { invariant } from "./invariant";

const MINUTE_MS = 60_000;

export function loginWindowMs(windowMinutes: number): number {
  // Power-of-10 #5: kontrak window divalidasi keras sebelum dipakai aritmetika waktu.
  invariant(windowMinutes >= 1, "window rate-limit minimal 1 menit");
  return Math.max(1, Math.floor(windowMinutes)) * MINUTE_MS;
}

export function currentWindowStart(now: Date, windowMinutes: number): Date {
  const ms = loginWindowMs(windowMinutes);
  return new Date(Math.floor(now.getTime() / ms) * ms);
}

export function isWithinWindow(windowStart: Date, windowMinutes: number, now: Date): boolean {
  const ms = loginWindowMs(windowMinutes);
  return now.getTime() - windowStart.getTime() < ms;
}

export function shouldRateLimit(count: number, limit: number): boolean {
  return count >= limit;
}

export function retryAfterSeconds(
  windowStart: Date,
  windowMinutes: number,
  now: Date
): number {
  const ms = loginWindowMs(windowMinutes);
  const elapsed = now.getTime() - windowStart.getTime();
  const remaining = ms - elapsed;
  return remaining <= 0 ? 1 : Math.ceil(remaining / 1000);
}
