/**
 * S2 Akun — Q-55: age gate + layered consent domain logic.
 * Domain murni: tidak ada import Next/Prisma. Semua fungsi pure (no side effects).
 */

/** Data object to write to the ConsentLog table (returned by recordConsent). */
export interface ConsentLogInput {
  userId: string;
  purpose: string;
  policyVersion: string;
  granted: boolean;
  grantedAt: Date;
}

/**
 * Returns the data object needed to write a ConsentLog row.
 * Pure — no DB call, no side effects.
 */
export function recordConsent(params: {
  userId: string;
  policyVersion: string;
  purpose: string;
}): ConsentLogInput {
  return {
    userId: params.userId,
    purpose: params.purpose,
    policyVersion: params.policyVersion,
    granted: true,
    grantedAt: new Date(),
  };
}

/**
 * Checks whether a user's stored consent version is current.
 * Returns:
 *   "valid"    — user has consented to the current policy version
 *   "missing"  — user has never consented (consentVersion is null)
 *   "outdated" — user consented to an older version
 */
export function checkConsentStatus(
  user: { consentVersion: string | null },
  currentPolicyVersion: string
): "valid" | "missing" | "outdated" {
  if (user.consentVersion === null) return "missing";
  if (user.consentVersion === currentPolicyVersion) return "valid";
  return "outdated";
}

/**
 * Returns array of user IDs whose consent is missing or outdated.
 * Pure — no DB call, no side effects.
 */
export function buildConsentRenewalTrigger(
  users: Array<{ id: string; consentVersion: string | null }>,
  currentPolicyVersion: string
): string[] {
  return users
    .filter((u) => checkConsentStatus(u, currentPolicyVersion) !== "valid")
    .map((u) => u.id);
}
