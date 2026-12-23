import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .url()
    .refine((v) => v.startsWith("postgres"), {
      message: "DATABASE_URL must be a postgres:// connection string",
    }),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),

  // Supabase
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),

  // S2 Akun — kunci HMAC user_ref (NFR-SEC-07, G-05)
  // Wajib: minimal 32 byte. Aplikasi gagal start bila tidak di-set.
  // Dipakai: src/modules/auth/domain/user-ref.ts
  // Port Laravel: config('malang.user_ref_key') dari env('MALANG_USER_REF_KEY')
  MALANG_USER_REF_KEY: z
    .string()
    .min(32, "MALANG_USER_REF_KEY must be at least 32 characters (NFR-SEC-07)"),

  // S2 Akun — kunci enkripsi mfa_secret (NFR-PRIV-07, G-06)
  // Wajib bila MFA AK-07 diaktifkan. Minimal 32 byte.
  // Dipakai: src/modules/auth/domain/mfa.ts
  // Port Laravel: config('malang.mfa_key') dari env('MALANG_MFA_KEY')
  MALANG_MFA_KEY: z
    .string()
    .min(32, "MALANG_MFA_KEY must be at least 32 characters (NFR-PRIV-07)")
    .optional(),

  // S2 Akun — kuota AI harian per akun (NFR-COST-01)
  // Nilai [Asumsi: 20; pemilik: Hisyam]. Config, bukan hardcode.
  AI_DAILY_QUOTA: z.coerce.number().int().positive().default(20),

  // MOD-03: AI Guide
  AI_PROVIDER_API_KEY: z.string().optional(),
  // AI_PROVIDER_BASE_URL: OpenAI-compatible endpoint (Q-29a). Wajib di non-test.
  // Contoh: https://api.openai.com/v1
  AI_PROVIDER_BASE_URL: z.string().url().default("https://api.openai.com/v1"),
  // AI_PROVIDER_MODEL: nama model yang dipakai (Q-29a). Semua angka dari konfigurasi.
  // Contoh: gpt-4o-mini
  AI_PROVIDER_MODEL: z.string().min(1).default("gpt-4o-mini"),
  AI_DAILY_COST_CAP_IDR: z.coerce.number().int().positive().default(100_000),

  // MOD-08: WhatsApp Webhook
  WHATSAPP_VERIFY_TOKEN: z.string().optional(),
  WHATSAPP_APP_SECRET: z.string().optional(),

  // ── S2 Akun — konfigurasi runtime auth (NFR-DEV-03: satu pintu env.ts).
  //    Semua default berlabel [Asumsi; pemilik: Hisyam]; tidak ada angka
  //    auth yang di-hardcode di luar berkas ini.
  MALANG_SESSION_IDLE_MINUTES_USER: z.coerce.number().int().positive().default(60),
  MALANG_SESSION_IDLE_MINUTES_ADMIN: z.coerce.number().int().positive().default(30),
  MALANG_SESSION_MAX_DAYS: z.coerce.number().int().positive().default(7),
  MALANG_EMAIL_VERIFY_TTL_HOURS: z.coerce.number().int().positive().default(24),
  MALANG_PASSWORD_RESET_TTL_MINUTES: z.coerce.number().int().positive().default(60),
  MALANG_PASSWORD_MIN_LENGTH: z.coerce.number().int().min(8).max(128).default(12),
  MALANG_LOGIN_MAX_ATTEMPTS: z.coerce.number().int().positive().default(5),
  MALANG_LOGIN_WINDOW_MINUTES: z.coerce.number().int().positive().default(1),
  MALANG_LOGIN_IP_MAX_ATTEMPTS: z.coerce.number().int().positive().default(20),

  // Pengecekan ketat email: MX domain wajib bisa menerima mail saat signup/forgot.
  // Verifikasi kepemilikan mailbox tetap via tautan (satunya cara benar membuktikan
  // kotak email benar-benar ada). Default false agar dev offline tidak tersandung.
  EMAIL_REQUIRE_MX: z.coerce.boolean().default(false),
  EMAIL_OUTBOX_DIR: z.string().min(1).default(".email-outbox"),

  // SMTP produksi (nodemailer). Kosong = pakai MockEmailSender (dev/test, Q-64 default).
  MAIL_HOST: z.string().optional(),
  MAIL_PORT: z.coerce.number().int().positive().optional(),
  MAIL_USER: z.string().optional(),
  MAIL_PASS: z.string().optional(),
  MAIL_FROM: z.string().optional(),

  // Bootstrap admin dev-only (prisma/seed.ts). JANGAN pernah di-set di produksi.
  DEV_ADMIN_PASSWORD: z.string().min(8).optional(),
  DEV_ADMIN_EMAIL: z.string().email().default("admin@malang.city.local"),

  // AK-01b (berikutnya): Google OIDC — disiapkan di satu pintu agar env tidak berubah dua kali.
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GOOGLE_REDIRECT_URI: z.string().url().optional(),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  MALANG_USER_REF_KEY: process.env.MALANG_USER_REF_KEY,
  MALANG_MFA_KEY: process.env.MALANG_MFA_KEY,
  AI_DAILY_QUOTA: process.env.AI_DAILY_QUOTA,
  AI_PROVIDER_API_KEY: process.env.AI_PROVIDER_API_KEY,
  AI_PROVIDER_BASE_URL: process.env.AI_PROVIDER_BASE_URL,
  AI_PROVIDER_MODEL: process.env.AI_PROVIDER_MODEL,
  AI_DAILY_COST_CAP_IDR: process.env.AI_DAILY_COST_CAP_IDR,
  WHATSAPP_VERIFY_TOKEN: process.env.WHATSAPP_VERIFY_TOKEN,
  WHATSAPP_APP_SECRET: process.env.WHATSAPP_APP_SECRET,
  MALANG_SESSION_IDLE_MINUTES_USER: process.env.MALANG_SESSION_IDLE_MINUTES_USER,
  MALANG_SESSION_IDLE_MINUTES_ADMIN: process.env.MALANG_SESSION_IDLE_MINUTES_ADMIN,
  MALANG_SESSION_MAX_DAYS: process.env.MALANG_SESSION_MAX_DAYS,
  MALANG_EMAIL_VERIFY_TTL_HOURS: process.env.MALANG_EMAIL_VERIFY_TTL_HOURS,
  MALANG_PASSWORD_RESET_TTL_MINUTES: process.env.MALANG_PASSWORD_RESET_TTL_MINUTES,
  MALANG_PASSWORD_MIN_LENGTH: process.env.MALANG_PASSWORD_MIN_LENGTH,
  MALANG_LOGIN_MAX_ATTEMPTS: process.env.MALANG_LOGIN_MAX_ATTEMPTS,
  MALANG_LOGIN_WINDOW_MINUTES: process.env.MALANG_LOGIN_WINDOW_MINUTES,
  MALANG_LOGIN_IP_MAX_ATTEMPTS: process.env.MALANG_LOGIN_IP_MAX_ATTEMPTS,
  EMAIL_REQUIRE_MX: process.env.EMAIL_REQUIRE_MX,
  EMAIL_OUTBOX_DIR: process.env.EMAIL_OUTBOX_DIR,
  MAIL_HOST: process.env.MAIL_HOST,
  MAIL_PORT: process.env.MAIL_PORT,
  MAIL_USER: process.env.MAIL_USER,
  MAIL_PASS: process.env.MAIL_PASS,
  MAIL_FROM: process.env.MAIL_FROM,
  DEV_ADMIN_PASSWORD: process.env.DEV_ADMIN_PASSWORD,
  DEV_ADMIN_EMAIL: process.env.DEV_ADMIN_EMAIL,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI: process.env.GOOGLE_REDIRECT_URI,
});

export type Env = z.infer<typeof envSchema>;
