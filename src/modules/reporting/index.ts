/**
 * MOD-06: Civic Reporting & Ruang (PIC: Dava)
 * Guardrail US-28: Strictly decoupled from Tourism/AI modules so both develop in parallel.
 * Guardrail US-10 & US-42: Ruang requires >= 10 supporters + trial period + auto-archive.
 */
export const RUANG_ACTIVATION_THRESHOLD = 10; // US-10
export const RUANG_TRIAL_DAYS = 30; // US-42
export const RUANG_INACTIVITY_ARCHIVE_DAYS = 60; // US-42

export function canActivateRuang(supporterCount: number): boolean {
  return supporterCount >= RUANG_ACTIVATION_THRESHOLD;
}

