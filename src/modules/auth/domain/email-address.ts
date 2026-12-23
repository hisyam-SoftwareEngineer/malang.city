/**
 * S2 Akun — validasi email ketat (domain murni, tanpa import Next/Prisma/React).
 * Permintaan pemilik 2026-12-18: email TIDAK BOLEH kosong dan harus format sah.
 * Kebenaran "mailbox benar-benar ada" dibuktikan lewat tautan verifikasi (AK-01d)
 * + opsional cek MX domain (infra/mx-verifier) — bukan lewat respons API.
 */

export const EMAIL_MAX_LENGTH = 254;
export const EMAIL_LOCAL_MAX_LENGTH = 64;

export type EmailRejectionReason =
  | "empty"
  | "invalid_format"
  | "too_long"
  | "local_too_long";

export type EmailValidation =
  | { ok: true; value: string; domain: string }
  | { ok: false; reason: EmailRejectionReason };

const LOCAL_PART_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/;
const DOMAIN_LABEL_RE = /^[A-Za-z0-9-]+$/;

function hasDoubleDot(s: string): boolean {
  return s.includes("..");
}

function isValidDomain(domain: string): boolean {
  if (domain.length === 0 || domain.length > 253) return false;
  if (domain.startsWith(".") || domain.endsWith(".")) return false;
  if (hasDoubleDot(domain)) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false;
  const tld = labels[labels.length - 1];
  if (tld.length < 2) return false;
  return labels.every((label) => {
    if (label.length === 0 || label.length > 63) return false;
    if (label.startsWith("-") || label.endsWith("-")) return false;
    return DOMAIN_LABEL_RE.test(label);
  });
}

function validateLocalPart(local: string): EmailRejectionReason | null {
  if (local.length === 0 || local.length > EMAIL_LOCAL_MAX_LENGTH) {
    return "local_too_long";
  }
  if (local.startsWith(".") || local.endsWith(".") || hasDoubleDot(local)) {
    return "invalid_format";
  }
  if (!LOCAL_PART_RE.test(local)) return "invalid_format";
  return null;
}

export function normalizeAndValidateEmail(raw: unknown): EmailValidation {
  if (typeof raw !== "string" || raw.trim().length === 0) {
    return { ok: false, reason: "empty" };
  }
  const value = raw.trim().toLowerCase();
  if (value.length > EMAIL_MAX_LENGTH) return { ok: false, reason: "too_long" };

  const atIdx = value.lastIndexOf("@");
  if (atIdx <= 0 || atIdx === value.length - 1) {
    return { ok: false, reason: "invalid_format" };
  }

  const local = value.slice(0, atIdx);
  const domain = value.slice(atIdx + 1);

  const localError = validateLocalPart(local);
  if (localError) return { ok: false, reason: localError };
  if (!isValidDomain(domain)) return { ok: false, reason: "invalid_format" };

  return { ok: true, value, domain };
}
