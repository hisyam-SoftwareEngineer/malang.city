/**
 * S2 Akun — AK-08: guard rate limit login (pre-check sebelum kerja mahal).
 * Counter hash-only; IP longgar untuk NAT hotel (FR-AK08-02/AC-AK08-4).
 */
import { env } from "@/shared/lib/env";
import {
  currentWindowStart,
  retryAfterSeconds,
  shouldRateLimit,
} from "../domain/rate-limit";
import { sha256Hex } from "../domain/token";
import * as attemptRepo from "../repositories/login-attempt.repository";
import { AUTH_ERROR_CODES, AuthError } from "./errors";

export function emailHash(email: string): string {
  return sha256Hex(email);
}

export async function assertLoginAllowed(input: {
  emailHash: string;
  ipHash: string;
}): Promise<void> {
  const windowMinutes = env.MALANG_LOGIN_WINDOW_MINUTES;
  const now = new Date();
  const windowStart = currentWindowStart(now, windowMinutes);

  const [emailCount, ipCount] = await Promise.all([
    attemptRepo.countFailuresForEmail(input.emailHash, windowStart),
    attemptRepo.countFailuresForIp(input.ipHash, windowStart),
  ]);

  if (
    shouldRateLimit(emailCount, env.MALANG_LOGIN_MAX_ATTEMPTS) ||
    shouldRateLimit(ipCount, env.MALANG_LOGIN_IP_MAX_ATTEMPTS)
  ) {
    throw new AuthError(
      AUTH_ERROR_CODES.loginRateLimited,
      "Terlalu banyak percobaan. Coba lagi setelah jeda.",
      429,
      retryAfterSeconds(windowStart, windowMinutes, now)
    );
  }
}

export async function recordLoginFailure(input: {
  emailHash: string;
  ipHash: string;
}): Promise<void> {
  const windowStart = currentWindowStart(
    new Date(),
    env.MALANG_LOGIN_WINDOW_MINUTES
  );
  await attemptRepo.recordLoginFailure({ ...input, windowStart });
}

export async function resetLoginFailures(emailHash: string): Promise<void> {
  await attemptRepo.clearFailuresForEmail(emailHash);
}
