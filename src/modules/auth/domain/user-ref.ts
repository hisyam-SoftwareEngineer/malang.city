/**
 * S2 Akun — AK-09: user_ref = hex(HMAC-SHA256(key, String(users.id))).
 * Kunci kuota AI; BUKAN users.id (NFR-PRIV-03, G-08). Domain murni (node:crypto saja).
 */
import { createHmac } from "node:crypto";

export function computeUserRef(hmacKey: string, userId: string): string {
  return createHmac("sha256", hmacKey).update(String(userId), "utf8").digest("hex");
}

/** Ref harus selalu hex 64 karakter — invariant murah untuk tes. */
export function isUserRefWellFormed(ref: string): boolean {
  return /^[0-9a-f]{64}$/.test(ref);
}
