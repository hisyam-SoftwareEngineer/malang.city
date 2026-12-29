/**
 * S2 Akun — AK-06: layanan sesi server-side custom (Q-65 default 2026-12-18).
 * Token opaque >=32 byte di cookie HttpOnly/Secure/SameSite=Lax; DB hanya hash.
 */
import type { NextRequest, NextResponse } from "next/server";
import { env } from "@/shared/lib/env";
import {
  computeSessionExpiry,
  isSessionValid,
  isStaffRole,
} from "../domain/session";
import { generateSecureToken, sha256Hex } from "../domain/token";
import * as sessionRepo from "../repositories/session.repository";

export const SESSION_COOKIE = "malang_session";

export interface ActiveSession {
  userId: string;
  role: string;
  email: string | null;
}

function idleMinutesForRole(role: string): number {
  return isStaffRole(role)
    ? env.MALANG_SESSION_IDLE_MINUTES_ADMIN
    : env.MALANG_SESSION_IDLE_MINUTES_USER;
}

export async function createSessionForUser(input: {
  userId: string;
  role: string;
  ipHash?: string | null;
  userAgentHash?: string | null;
}): Promise<{ token: string; expiresAt: Date }> {
  const now = new Date();
  const token = generateSecureToken();
  const expiresAt = computeSessionExpiry(now, now, {
    idleMinutes: idleMinutesForRole(input.role),
    maxDays: env.MALANG_SESSION_MAX_DAYS,
  });
  await sessionRepo.createSession({
    userId: input.userId,
    tokenHash: sha256Hex(token),
    expiresAt,
    ipHash: input.ipHash ?? null,
    userAgentHash: input.userAgentHash ?? null,
  });
  return { token, expiresAt };
}

export async function validateSessionToken(
  token: string
): Promise<ActiveSession | null> {
  const record = await sessionRepo.findSessionWithUserByTokenHash(sha256Hex(token));
  if (!record) return null;

  const policy = {
    idleMinutes: idleMinutesForRole(record.user.role),
    maxDays: env.MALANG_SESSION_MAX_DAYS,
  };
  const verdict = isSessionValid(
    {
      createdAt: record.createdAt,
      lastActiveAt: record.lastActiveAt,
      expiresAt: record.expiresAt,
    },
    new Date(),
    policy
  );
  if (!verdict.valid) return null;
  if (record.user.deletedAt !== null) return null;

  // Rolling refresh — pergeser TTL idle per request aktif (FR-AK06-06).
  const now = new Date();
  await sessionRepo.touchSession(
    record.id,
    now,
    computeSessionExpiry(now, record.createdAt, policy)
  );
  return {
    userId: record.user.id,
    role: record.user.role,
    email: record.user.email,
  };
}

export async function revokeSessionByToken(token: string): Promise<void> {
  await sessionRepo.deleteSessionByTokenHash(sha256Hex(token));
}

export async function revokeAllSessionsForUser(userId: string): Promise<void> {
  await sessionRepo.deleteAllSessionsByUserId(userId);
}

export function readSessionTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get(SESSION_COOKIE)?.value ?? null;
}

export function applySessionCookie(
  response: NextResponse,
  token: string,
  expiresAt: Date
): void {
  const maxAgeSeconds = Math.max(
    60,
    Math.floor((expiresAt.getTime() - Date.now()) / 1000)
  );
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  // Read NODE_ENV directly so clearing cookies never throws if unrelated env vars are invalid.
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentSessionFromCookiesJar(
  cookieValue: string | undefined
): Promise<ActiveSession | null> {
  if (!cookieValue) return null;
  return validateSessionToken(cookieValue);
}
