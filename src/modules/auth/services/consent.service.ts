/**
 * S2 Akun — Consent Service (Q-55).
 * Orchestrates ConsentLog creation + User.consentVersion update atomically.
 */
import { recordConsent } from "@/modules/auth/domain/consent";
import { saveConsentAtomic } from "@/modules/auth/repositories/consent.repository";

export async function saveUserConsent(input: {
  userId: string;
  policyVersion: string;
  purpose: string;
}): Promise<void> {
  const consentData = recordConsent(input);
  await saveConsentAtomic({
    userId: consentData.userId,
    purpose: consentData.purpose,
    policyVersion: consentData.policyVersion,
    grantedAt: consentData.grantedAt,
  });
}
