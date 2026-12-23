/**
 * S2 Akun — schema input endpoint auth (batas panjang keras di sini;
 * validasi format/kebijakan domain tetap lewat domain/* agar teruji fixture).
 */
import { z } from "zod";

export const signupInputSchema = z.object({
  email: z.string().trim().min(1, "email_required").max(254, "email_too_long"),
  password: z.string().min(1, "password_required").max(128, "password_too_long"),
  locale: z.enum(["id", "en"]).default("id"),
});

export const loginInputSchema = z.object({
  email: z.string().trim().min(1, "email_required").max(254, "email_too_long"),
  password: z.string().min(1, "password_required").max(128, "password_too_long"),
});

export const forgotPasswordInputSchema = z.object({
  email: z.string().trim().min(1, "email_required").max(254, "email_too_long"),
  locale: z.enum(["id", "en"]).default("id"),
});

export const resetPasswordInputSchema = z.object({
  token: z.string().min(32, "token_too_short").max(128, "token_too_long"),
  new_password: z.string().min(1, "password_required").max(128, "password_too_long"),
});

export type SignupInput = z.infer<typeof signupInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordInputSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordInputSchema>;
