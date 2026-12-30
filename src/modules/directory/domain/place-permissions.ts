/**
 * MOD-02 — predikat peran untuk alur admin/kurator/editor (domain murni).
 * Role adalah String polos (G-01) sehingga validasi harus ketat:
 * nilai di luar admin|kurator|editor|pengguna ditolak di semua jalur.
 */

const DIRECTORY_STAFF_ROLES = new Set(["admin", "kurator", "editor"]);
const VERIFICATION_ROLES = new Set(["admin", "kurator"]);
const KNOWN_ROLES = new Set(["admin", "kurator", "editor", "pengguna"]);

function isKnownRole(role: string): boolean {
  return KNOWN_ROLES.has(role);
}

/** Staf direktori = admin|kurator|editor (pengguna & role tak dikenal: false). */
export function isDirectoryStaffRole(role: string): boolean {
  return DIRECTORY_STAFF_ROLES.has(role);
}

export function canViewAdminListings(role: string): boolean {
  return isKnownRole(role) && isDirectoryStaffRole(role);
}

export function canCreatePlace(role: string): boolean {
  return isKnownRole(role) && isDirectoryStaffRole(role);
}

export function canUpdatePlace(role: string): boolean {
  return isKnownRole(role) && isDirectoryStaffRole(role);
}

/** Verifikasi hanya admin|kurator — editor tidak boleh mengubah status (US-02/US-17). */
export function canChangeVerification(role: string): boolean {
  return isKnownRole(role) && VERIFICATION_ROLES.has(role);
}
