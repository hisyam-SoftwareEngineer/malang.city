/**
 * D2a (Q-59): Progressive disclosure — sesi anonim untuk QR concierge.
 * Sesi anonim HANYA diizinkan dari referral code dengan type IN
 * ('hotel','homestay','agent'). Satu kuota AI gratis per sesi.
 *
 * Domain murni: hanya node:crypto. Tanpa import Next/Prisma/React/env.
 * Caller wajib menyediakan hmacKey (dari env.MALANG_USER_REF_KEY).
 * Power-of-10 #5: semua jalur kritis diberi asersi keras (gagal keras, tidak senyap).
 */
import { createHmac } from "node:crypto";

// ── Tipe publik ──────────────────────────────────────────────────────────────

/** Jenis sumber referral yang boleh membuat sesi anonim (D2a). */
export type ReferralSourceType = "hotel" | "homestay" | "agent";

/** Data referral source yang dilekatkan pada QR concierge. */
export interface ReferralSource {
  code: string;
  type: ReferralSourceType;
}

/** Sesi anonim yang dihasilkan dari referral QR. */
export interface AnonSession {
  /** hex(HMAC-SHA256(hmacKey, referralCode)) — 64 karakter (NFR-PRIV-03). */
  anonSessionHash: string;
  /** Waktu kedaluwarsa sesi (24 jam dari pembuatan [Asumsi]). */
  expiresAt: Date;
}

// ── Konstanta ────────────────────────────────────────────────────────────────

/** Jenis referral yang diizinkan membuat sesi anonim. */
const ALLOWED_REFERRAL_TYPES: ReadonlySet<string> = new Set<ReferralSourceType>([
  "hotel",
  "homestay",
  "agent",
]);

/** TTL sesi anonim dalam milidetik (24 jam [Asumsi; pemilik: Hisyam]). */
const ANON_SESSION_TTL_MS = 24 * 60 * 60 * 1000;

// ── Fungsi publik ────────────────────────────────────────────────────────────

/**
 * Validasi apakah `type` merupakan jenis referral yang diizinkan (D2a).
 * Kembalikan `true` bila valid, `false` bila tidak.
 */
export function isAllowedReferralType(type: string): type is ReferralSourceType {
  return ALLOWED_REFERRAL_TYPES.has(type);
}

/**
 * Buat sesi anonim dari referral code QR (D2a).
 *
 * @param hmacKey  Kunci HMAC dari env.MALANG_USER_REF_KEY (disuplai caller, bukan diimport langsung).
 * @param source   ReferralSource dengan code dan type dari DB/QR.
 *
 * Throws `Error` bila:
 * - `hmacKey` kosong (gagal keras — kunci wajib tersedia).
 * - `source.type` tidak termasuk ('hotel','homestay','agent').
 * - `source.code` kosong.
 *
 * @returns AnonSession dengan `anonSessionHash` (hex 64 karakter) dan `expiresAt`.
 */
export function createAnonSession(hmacKey: string, source: ReferralSource): AnonSession {
  if (hmacKey.length === 0) {
    throw new Error("ANON_SESSION_MISSING_KEY: hmacKey wajib tersedia (env.MALANG_USER_REF_KEY).");
  }

  if (!isAllowedReferralType(source.type)) {
    throw new Error(
      `ANON_SESSION_INVALID_TYPE: referral type '${source.type}' tidak diizinkan membuat sesi anonim. Diizinkan: hotel, homestay, agent.`,
    );
  }

  if (source.code.length === 0) {
    throw new Error("ANON_SESSION_INVALID_CODE: referral code tidak boleh kosong.");
  }

  const anonSessionHash = createHmac("sha256", hmacKey)
    .update(source.code, "utf8")
    .digest("hex");

  const expiresAt = new Date(Date.now() + ANON_SESSION_TTL_MS);

  return { anonSessionHash, expiresAt };
}
