/**
 * S2 Akun — kebijakan password (domain murni).
 * Panjang minimal dibaca dari konfigurasi oleh pemanggil (NFR-DEV-03);
 * di sini hanya aturan murni yang bisa diuji dengan fixture JSON.
 */

export const PASSWORD_MAX_LENGTH = 128;

export type PasswordRejectionReason = "empty" | "too_short" | "too_long";

export type PasswordValidation =
  | { ok: true }
  | { ok: false; reason: PasswordRejectionReason };

export function validatePasswordPolicy(
  password: unknown,
  minLength: number
): PasswordValidation {
  if (typeof password !== "string" || password.length === 0) {
    return { ok: false, reason: "empty" };
  }
  if (password.length < minLength) return { ok: false, reason: "too_short" };
  if (password.length > PASSWORD_MAX_LENGTH) return { ok: false, reason: "too_long" };
  return { ok: true };
}
