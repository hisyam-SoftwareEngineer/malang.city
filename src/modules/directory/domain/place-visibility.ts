/**
 * MOD-02 (US-02) — aturan visibilitas publik Place (domain murni).
 * D4 FINAL: permukaan publik menampilkan hanya VERIFIED secara default dan
 * TIDAK PERNAH menampilkan EXPIRED.
 */

export type PublicVerificationFilter =
  | { verificationStatus: "VERIFIED" }
  | { verificationStatus: { not: "EXPIRED" } };

/** Hanya VERIFIED yang boleh tampil di permukaan publik. */
export function isPubliclyVisible(input: { verificationStatus: string }): boolean {
  return input.verificationStatus === "VERIFIED";
}

/**
 * Fragment Prisma `where` untuk jalur baca publik.
 * verifiedOnly=true → hanya VERIFIED; selain itu → semua kecuali EXPIRED (D4).
 */
export function publicVerificationFilter(
  verifiedOnly: boolean
): PublicVerificationFilter {
  return verifiedOnly
    ? { verificationStatus: "VERIFIED" as const }
    : { verificationStatus: { not: "EXPIRED" as const } };
}
