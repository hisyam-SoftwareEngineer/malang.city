/** S2 Akun — error layanan auth dengan kode + HTTP status (envelope G-09). */
export class AuthError extends Error {
  readonly code: string;
  readonly httpStatus: number;
  readonly retryAfterSeconds?: number;

  constructor(
    code: string,
    message: string,
    httpStatus = 400,
    retryAfterSeconds?: number
  ) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export const AUTH_ERROR_CODES = {
  emailRequired: "email_required",
  emailInvalid: "email_invalid",
  emailMxRejected: "email_mx_rejected",
  passwordPolicy: "password_policy_failed",
  invalidCredentials: "invalid_credentials",
  emailUnverified: "email_unverified",
  accountUnavailable: "account_unavailable",
  loginRateLimited: "login_rate_limited",
  resetTokenInvalid: "reset_token_invalid",
  resetTokenExpired: "reset_token_expired",
  resetTokenUsed: "reset_token_used",
  passwordTooWeak: "password_too_weak",
  sessionMissing: "session_missing",
} as const;
