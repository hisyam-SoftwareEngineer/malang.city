/**
 * S2 Akun — layanan inti auth email (batch 2026-12-18):
 * signup pengguna email+password (AK-12 kode; kartu spec formal menyusul),
 * verifikasi email (AK-01d), login email+password (AK-01a subset + pengguna),
 * lupa/reset password (AK-11).
 *
 * Aturan keamanan yang DITEGAKKAN di berkas ini (bukan di UI):
 * - email wajib non-kosong + format ketat + (opsional) MX domain;
 * - kepemilikan mailbox dibuktikan tautan verifikasi — akun belum aktif sebelum klik;
 * - login ditolak untuk akun belum terverifikasi / soft-deleted / tanpa password;
 * - pesan + timing anti-enumeration (hash dummy untuk email tidak dikenal);
 * - forgot selalu respons generik; token reset sekali pakai + revoke semua sesi.
 */
import { env } from "@/shared/lib/env";
import {
  buildResetExpiry,
  classifyResetToken,
} from "../domain/password-reset";
import { normalizeAndValidateEmail } from "../domain/email-address";
import {
  buildVerifyExpiry,
  classifyVerifyToken,
} from "../domain/email-verification";
import { validatePasswordPolicy } from "../domain/password-policy";
import {
  generateSecureToken,
  sha256Hex,
} from "../domain/token";
import { domainCanReceiveMail } from "../infra/mx-verifier";
import { passwordHasher } from "../infra/password-hasher";
import {
  buildAlreadyRegisteredEmail,
  buildResetEmail,
  buildSignupVerificationEmail,
} from "../infra/email-templates";
import { getEmailSender } from "../infra/email-sender";
import * as auditRepo from "../repositories/audit-log.repository";
import * as resetRepo from "../repositories/password-reset.repository";
import * as userRepo from "../repositories/user.repository";
import * as verifyRepo from "../repositories/email-verification.repository";
import {
  assertLoginAllowed,
  emailHash,
  recordLoginFailure,
  resetLoginFailures,
} from "./rate-limit.service";
import { AUTH_ERROR_CODES, AuthError } from "./errors";
import { createSessionForUser } from "./session.service";

export interface RequestMeta {
  ipHash: string;
  userAgentHash?: string | null;
}

type Locale = "id" | "en";

function parseEmailOrThrow(rawEmail: string): string {
  const result = normalizeAndValidateEmail(rawEmail);
  if (!result.ok) {
    const code =
      result.reason === "empty"
        ? AUTH_ERROR_CODES.emailRequired
        : AUTH_ERROR_CODES.emailInvalid;
    throw new AuthError(code, "Email tidak boleh kosong dan harus format yang valid.", 400);
  }
  return result.value;
}

async function assertDomainAcceptsMail(domain: string): Promise<void> {
  if (!env.EMAIL_REQUIRE_MX) return;
  const ok = await domainCanReceiveMail(domain);
  if (!ok) {
    throw new AuthError(
      AUTH_ERROR_CODES.emailMxRejected,
      "Domain email tidak dapat menerima email. Periksa kembali alamat Anda.",
      400
    );
  }
}

// ── Signup (registrasi pengguna via email) ───────────────────────────────────

export async function signupWithEmail(input: {
  email: string;
  password: string;
  locale: Locale;
}): Promise<{ message: string }> {
  const email = parseEmailOrThrow(input.email);
  await assertDomainAcceptsMail(email.slice(email.lastIndexOf("@") + 1));
  assertSignupPasswordPolicy(input.password);

  const existing = await userRepo.findUserByEmail(email);

  if (existing && existing.deletedAt !== null) {
    // Akun terhapus: tetap generik — PII yang sudah dimurnikan tidak dihidupkan ulang.
    await auditRepo.writeAuthAudit({ action: "auth.signup_blocked", reason: "deleted_account" });
    return genericSignupMessage();
  }
  if (existing && existing.emailVerifiedAt !== null) {
    await notifyAlreadyRegistered(email, input.locale, existing.id);
    return genericSignupMessage();
  }

  const userId = await upsertUnverifiedUser(email, input.password, existing?.id);
  await issueVerificationEmail(userId, email, input.locale, Boolean(existing));
  return genericSignupMessage();
}

function assertSignupPasswordPolicy(password: string): void {
  const policy = validatePasswordPolicy(password, env.MALANG_PASSWORD_MIN_LENGTH);
  if (!policy.ok) {
    throw new AuthError(
      AUTH_ERROR_CODES.passwordPolicy,
      `Password minimal ${env.MALANG_PASSWORD_MIN_LENGTH} karakter.`,
      400
    );
  }
}

async function notifyAlreadyRegistered(
  email: string,
  locale: Locale,
  actorId: string
): Promise<void> {
  // Anti-enumeration: beda kasus hanya lewat isi email, respons tetap generik.
  await getEmailSender().send({
    to: email,
    ...buildAlreadyRegisteredEmail(locale),
  });
  await auditRepo.writeAuthAudit({ action: "auth.signup_duplicate", actorId });
}

async function upsertUnverifiedUser(
  email: string,
  password: string,
  existingId: string | undefined
): Promise<string> {
  const passwordHash = await passwordHasher.hash(password);
  if (existingId) {
    // Sudah ada tapi belum terverifikasi: ganti hash, token verifikasi diterbitkan ulang.
    await userRepo.updateUserPasswordHash(existingId, passwordHash);
    return existingId;
  }
  const created = await userRepo.createUserWithPassword({
    email,
    passwordHash,
    role: "pengguna",
  });
  return created.id;
}

async function issueVerificationEmail(
  userId: string,
  email: string,
  locale: Locale,
  reissued: boolean
): Promise<void> {
  const token = generateSecureToken();
  await verifyRepo.issueVerifyToken({
    userId,
    tokenHash: sha256Hex(token),
    expiresAt: buildVerifyExpiry(new Date(), env.MALANG_EMAIL_VERIFY_TTL_HOURS),
  });
  await getEmailSender().send({
    to: email,
    ...buildSignupVerificationEmail(env.NEXT_PUBLIC_APP_URL, locale, token),
  });
  await auditRepo.writeAuthAudit({
    action: "auth.signup_created",
    actorId: userId,
    reason: reissued ? "reissued_verification" : "new_account",
  });
}

function genericSignupMessage(): { message: string } {
  return {
    message:
      "Jika alamat email valid dan belum terdaftar aktif, instruksi verifikasi telah dikirim. Buka email Anda untuk mengaktifkan akun.",
  };
}

// ── Verifikasi email (AK-01d) ────────────────────────────────────────────────

export type VerifyEmailOutcome =
  | "verified"
  | "token_expired"
  | "token_used"
  | "token_invalid";

export async function verifyEmailToken(token: string): Promise<VerifyEmailOutcome> {
  const record = await verifyRepo.findVerifyTokenByHash(sha256Hex(token));
  if (!record) return "token_invalid";

  const classification = classifyVerifyToken(
    { expiresAt: record.expiresAt, usedAt: record.usedAt },
    new Date()
  );

  if (classification === "valid") {
    const now = new Date();
    await verifyRepo.markVerifyTokenUsed(record.id, now);
    await userRepo.markEmailVerified(record.userId, now);
    await auditRepo.writeAuthAudit({
      action: "auth.email_verified",
      actorId: record.userId,
    });
    return "verified";
  }
  return classification;
}

// ── Login email+password (staf AK-01a + pengguna terverifikasi) ──────────────

async function buildLoginSession(
  user: { id: string; role: string },
  meta: RequestMeta,
  emailHashValue: string
): Promise<{ token: string; role: string; expiresAt: Date }> {
  await resetLoginFailures(emailHashValue);
  const session = await createSessionForUser({
    userId: user.id,
    role: user.role,
    ipHash: meta.ipHash,
    userAgentHash: meta.userAgentHash,
  });
  await auditRepo.writeAuthAudit({ action: "auth.login", actorId: user.id });
  return { token: session.token, role: user.role, expiresAt: session.expiresAt };
}

export async function loginWithEmailPassword(input: {
  email: string;
  password: string;
  meta: RequestMeta;
}): Promise<{ token: string; role: string; expiresAt: Date }> {
  const email = parseEmailOrThrow(input.email);
  const hash = emailHash(email);

  // Rate limit dicek SEBELUM pekerjaan mahal/berbahaya (amendemen security-first).
  await assertLoginAllowed({ emailHash: hash, ipHash: input.meta.ipHash });

  const user = await userRepo.findUserByEmail(email);

  if (!user) {
    await passwordHasher.dummyVerify(); // samakan timing email tidak dikenal
    await recordLoginFailure({ emailHash: hash, ipHash: input.meta.ipHash });
    await auditRepo.writeAuthAudit({ action: "auth.login_failed", reason: "unknown_email" });
    throw invalidCredentials();
  }

  if (user.deletedAt !== null) {
    await passwordHasher.dummyVerify();
    throw new AuthError(AUTH_ERROR_CODES.accountUnavailable, "Akun tidak tersedia.", 403);
  }

  if (!user.passwordHash) {
    await passwordHasher.dummyVerify();
    await recordLoginFailure({ emailHash: hash, ipHash: input.meta.ipHash });
    throw invalidCredentials();
  }

  const passwordOk = await passwordHasher.verify(input.password, user.passwordHash);

  if (!user.emailVerifiedAt) {
    await recordLoginFailure({ emailHash: hash, ipHash: input.meta.ipHash });
    await auditRepo.writeAuthAudit({
      action: "auth.login_failed",
      actorId: user.id,
      reason: "email_unverified",
    });
    throw new AuthError(
      AUTH_ERROR_CODES.emailUnverified,
      "Email belum terverifikasi. Buka tautan verifikasi yang dikirim ke alamat Anda.",
      403
    );
  }

  if (!passwordOk) {
    await recordLoginFailure({ emailHash: hash, ipHash: input.meta.ipHash });
    await auditRepo.writeAuthAudit({
      action: "auth.login_failed",
      actorId: user.id,
      reason: "invalid_password",
    });
    throw invalidCredentials();
  }

  return buildLoginSession(user, input.meta, hash);
}

function invalidCredentials(): AuthError {
  return new AuthError(
    AUTH_ERROR_CODES.invalidCredentials,
    "Email atau password salah.",
    400
  );
}

// ── Lupa password (AK-11) ────────────────────────────────────────────────────

export async function requestPasswordReset(input: {
  email: string;
  locale: Locale;
  meta: RequestMeta;
}): Promise<{ message: string }> {
  const email = parseEmailOrThrow(input.email);
  const hash = emailHash(email);

  await assertLoginAllowed({ emailHash: hash, ipHash: input.meta.ipHash });

  const user = await userRepo.findUserByEmail(email);
  const eligible =
    user !== null &&
    user.deletedAt === null &&
    user.emailVerifiedAt !== null &&
    typeof user.passwordHash === "string";

  if (eligible && user) {
    await assertDomainAcceptsMail(email.slice(email.lastIndexOf("@") + 1));
    const token = generateSecureToken();
    await resetRepo.issueResetToken({
      userId: user.id,
      tokenHash: sha256Hex(token),
      expiresAt: buildResetExpiry(new Date(), env.MALANG_PASSWORD_RESET_TTL_MINUTES),
    });
    await getEmailSender().send({
      to: email,
      ...buildResetEmail(env.NEXT_PUBLIC_APP_URL, input.locale, token),
    });
    await auditRepo.writeAuthAudit({
      action: "auth.password_reset_requested",
      actorId: user.id,
    });
  } else {
    await passwordHasher.dummyVerify(); // timing setara email tidak dikenal
    await recordLoginFailure({ emailHash: hash, ipHash: input.meta.ipHash });
    await auditRepo.writeAuthAudit({ action: "auth.password_reset_ignored" });
  }

  return {
    message:
      "Jika email terdaftar pada akun aktif dengan password, tautan atur ulang telah dikirim.",
  };
}

export async function resetPasswordWithToken(input: {
  token: string;
  newPassword: string;
}): Promise<{ message: string }> {
  const policy = validatePasswordPolicy(input.newPassword, env.MALANG_PASSWORD_MIN_LENGTH);
  if (!policy.ok) {
    throw new AuthError(
      AUTH_ERROR_CODES.passwordTooWeak,
      `Password baru minimal ${env.MALANG_PASSWORD_MIN_LENGTH} karakter.`,
      400
    );
  }

  const record = await resetRepo.findResetTokenByHash(sha256Hex(input.token));
  if (!record) {
    throw new AuthError(
      AUTH_ERROR_CODES.resetTokenInvalid,
      "Tautan reset tidak valid.",
      400
    );
  }

  const classification = classifyResetToken(
    { expiresAt: record.expiresAt, usedAt: record.usedAt },
    new Date()
  );
  if (classification !== "valid") {
    throw new AuthError(
      classification === "reset_token_used"
        ? AUTH_ERROR_CODES.resetTokenUsed
        : AUTH_ERROR_CODES.resetTokenExpired,
      classification === "reset_token_used"
        ? "Tautan reset sudah pernah dipakai."
        : "Tautan reset kedaluwarsa. Minta tautan baru.",
      400
    );
  }

  const user = await userRepo.findUserById(record.userId);
  if (!user || user.deletedAt !== null) {
    throw new AuthError(
      AUTH_ERROR_CODES.resetTokenInvalid,
      "Tautan reset tidak valid.",
      400
    );
  }

  await resetRepo.markResetTokenUsed(record.id, new Date());
  await userRepo.updateUserPasswordHash(
    user.id,
    await passwordHasher.hash(input.newPassword)
  );
  // FR-AK11-05: SEMUA sesi akun dicabut setelah reset sukses.
  const { revokeAllSessionsForUser } = await import("./session.service");
  await revokeAllSessionsForUser(user.id);
  await auditRepo.writeAuthAudit({
    action: "auth.password_reset_completed",
    actorId: user.id,
  });
  return { message: "Password berhasil diganti. Silakan login kembali." };
}
