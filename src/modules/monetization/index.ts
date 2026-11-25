/**
 * MOD-04: Quota, Monetization, Travel Pass & Cost Guard (PIC: Fathir)
 * Guardrails: US-19 (free trial), US-20 (trip-duration pass), US-33 (proactive warning),
 * US-34 (real-time AI cost cap), US-41 (adult co-sign for payment/contracts).
 */
export interface QuotaCheckResult {
  allowed: boolean;
  remaining: number;
  shouldWarnLowQuota: boolean; // US-33: warn when <= 3 messages left
}

export const FREE_DAILY_QUOTA = 10;
export const LOW_QUOTA_WARNING_THRESHOLD = 3;

export function evaluateQuota(used: number, limit = FREE_DAILY_QUOTA): QuotaCheckResult {
  const remaining = Math.max(0, limit - used);
  return {
    allowed: remaining > 0,
    remaining,
    shouldWarnLowQuota: remaining > 0 && remaining <= LOW_QUOTA_WARNING_THRESHOLD,
  };
}

