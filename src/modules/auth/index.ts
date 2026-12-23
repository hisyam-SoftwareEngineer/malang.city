// Public barrel export untuk MOD-01 Auth (S2 Akun).
// Modul lain WAJIB impor dari "@/modules/auth", bukan path internal.
export {
  signupWithEmail,
  verifyEmailToken,
  loginWithEmailPassword,
  requestPasswordReset,
  resetPasswordWithToken,
} from "./services/auth.service";
export type { VerifyEmailOutcome, RequestMeta } from "./services/auth.service";
export {
  signupInputSchema,
  loginInputSchema,
  forgotPasswordInputSchema,
  resetPasswordInputSchema,
} from "./schemas/auth-input.schema";
export { AuthError, AUTH_ERROR_CODES } from "./services/errors";
export {
  SESSION_COOKIE,
  validateSessionToken,
  readSessionTokenFromRequest,
  applySessionCookie,
  clearSessionCookie,
  revokeSessionByToken,
  revokeAllSessionsForUser,
} from "./services/session.service";
export {
  ipHashFromHeaders,
  userAgentHashFromHeaders,
  clientIpFromHeaders,
} from "./infra/request-context";
export { computeUserRef, isUserRefWellFormed } from "./domain/user-ref";
export {
  LoginForm,
  SignupForm,
  ForgotForm,
  ResetForm,
  LogoutButton,
} from "./components/auth-forms";
