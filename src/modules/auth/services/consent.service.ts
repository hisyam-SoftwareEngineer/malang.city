/**
 * S2 Akun — Consent Service (Q-55).
 * Orchestrates ConsentLog creation + User.consentVersion update.
 */
import { recordConsent } from "@/modules/auth/domain/consent";
import { createConsentLog } from "@/modules/auth/repositories/consent.repository";
import { updateUserConsent } from "@/modules/auth/repositories/user.repository";

export async function saveUserConsent(input: {
  userId: string;
  policyVersion: string;
  purpose: string;
}): Promise<void> {
  const consentData = recordConsent(input);
  await createConsentLog(consentData);
  await updateUserConsent(input.userId, input.policyVersion, new Date());
}
