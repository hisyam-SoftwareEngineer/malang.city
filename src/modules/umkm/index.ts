/**
 * MOD-05: UMKM Claim, Merchant Portal & Analytics (PIC: Fagar)
 * Guardrail US-39 (Firewall): Paid tenants / merchants can NEVER delete or hide
 * negative reviews or civic reports about their business.
 */
export const MERCHANT_FIREWALL_POLICY = {
  canEditBusinessInfo: true,
  canViewAiAnalytics: true,
  canDeleteReviewsOrReports: false, // Hard invariant (US-39)
} as const;

