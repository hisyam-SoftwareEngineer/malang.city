/**
 * S2 Akun — utilitas token rahasia (domain murni; hanya node:crypto bawaan).
 * Token auth/apapun: acak >= 32 byte, disimpan HANYA sebagai SHA-256.
 * Perbandingan rahasia wajib timing-safe (FR-AK08-03, runbook).
 */
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { invariant } from "./invariant";

export const TOKEN_MIN_BYTES = 32;

export function generateSecureToken(bytes: number = TOKEN_MIN_BYTES): string {
  const size = Math.max(bytes, TOKEN_MIN_BYTES);
  const token = randomBytes(size).toString("hex");
  // Power-of-10 #5: kontrak panjang token dipertahankan dengan asersi keras.
  invariant(token.length >= size * 2, "panjang token hex harus >= 2x jumlah byte");
  return token;
}

export function sha256Hex(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex");
}

export function timingSafeEqualHex(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  return timingSafeEqual(bufA, bufB);
}
