import { z } from "zod";

export const envSchema = z.object({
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
  // Wajib: minimal 32 byte. Aplikasi gagal saat runtime bila tidak di-set.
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

  // D2a (Q-59): kuota AI gratis per sesi anonim QR (progressive disclosure).
  // Satu kuota per sesi; setelah habis → outcome: 'auth_required' + banner konversi.
  // Nilai [Asumsi: 1; pemilik: Hisyam]. Config, bukan hardcode.
  AI_ANON_QUOTA: z.coerce.number().int().positive().default(1),

  // Q-30 (Privacy by Design): retensi pesan chat AI.
  // AI_MESSAGE_RETENTION_DAYS: hari sebelum pesan dihapus otomatis.
  //   0 = fail-closed (tidak ada pesan yang disimpan sampai kebijakan dikonfigurasi — I-8).
  //   Nilai lain = hari retensi (mis. 30, 90). Semua dari konfigurasi, tidak hardcode.
  //   [Asumsi: default 0; pemilik: Hisyam; keputusan legal menyusul Q-30].
  AI_MESSAGE_RETENTION_DAYS: z.coerce.number().int().min(0).default(0),
  // AI_MESSAGE_RETAIN_METADATA: true = simpan metadata (token, biaya, outcome) meski
  //   content NULL (data minimisation). false = tidak ada baris sama sekali.
  //   Default true agar pemantauan biaya tetap berjalan (I-8 hanya memblokir content).
  //   [Asumsi: default true; pemilik: Hisyam].
  AI_MESSAGE_RETAIN_METADATA: z.coerce.boolean().default(true),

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

  // Q-55: versi kebijakan persetujuan aktif (age gate + layered consent).
  // Nilai dicocokkan dengan users.consentVersion; mismatch → layar ulang persetujuan.
  // Default "v1" agar lingkungan dev tidak memerlukan env tambahan.
  CONSENT_POLICY_VERSION: z.string().min(1).default("v1"),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Error konfigurasi env yang hanya memuat NAMA kunci bermasalah — tidak pernah
 * mencetak nilai rahasia (NFR-PRIV-02/11).
 */
export class EnvValidationError extends Error {
  readonly invalidKeys: string[];
  readonly issues: Array<{ key: string; message: string }>;

  constructor(issues: Array<{ key: string; message: string }>) {
    const keys = [...new Set(issues.map((i) => i.key))];
    super(`Environment configuration invalid for keys: ${keys.join(", ")}`);
    this.name = "EnvValidationError";
    this.invalidKeys = keys;
    this.issues = issues;
  }
}

function readRawEnv(source: NodeJS.ProcessEnv): Record<string, string | undefined> {
  return {
    NODE_ENV: source.NODE_ENV,
    DATABASE_URL: source.DATABASE_URL,
    NEXT_PUBLIC_APP_URL: source.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SUPABASE_URL: source.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: source.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: source.SUPABASE_SERVICE_ROLE_KEY,
    MALANG_USER_REF_KEY: source.MALANG_USER_REF_KEY,
    MALANG_MFA_KEY: source.MALANG_MFA_KEY,
    AI_DAILY_QUOTA: source.AI_DAILY_QUOTA,
    AI_ANON_QUOTA: source.AI_ANON_QUOTA,
    AI_MESSAGE_RETENTION_DAYS: source.AI_MESSAGE_RETENTION_DAYS,
    AI_MESSAGE_RETAIN_METADATA: source.AI_MESSAGE_RETAIN_METADATA,
    AI_PROVIDER_API_KEY: source.AI_PROVIDER_API_KEY,
    AI_PROVIDER_BASE_URL: source.AI_PROVIDER_BASE_URL,
    AI_PROVIDER_MODEL: source.AI_PROVIDER_MODEL,
    AI_DAILY_COST_CAP_IDR: source.AI_DAILY_COST_CAP_IDR,
    WHATSAPP_VERIFY_TOKEN: source.WHATSAPP_VERIFY_TOKEN,
    WHATSAPP_APP_SECRET: source.WHATSAPP_APP_SECRET,
    MALANG_SESSION_IDLE_MINUTES_USER: source.MALANG_SESSION_IDLE_MINUTES_USER,
    MALANG_SESSION_IDLE_MINUTES_ADMIN: source.MALANG_SESSION_IDLE_MINUTES_ADMIN,
    MALANG_SESSION_MAX_DAYS: source.MALANG_SESSION_MAX_DAYS,
    MALANG_EMAIL_VERIFY_TTL_HOURS: source.MALANG_EMAIL_VERIFY_TTL_HOURS,
    MALANG_PASSWORD_RESET_TTL_MINUTES: source.MALANG_PASSWORD_RESET_TTL_MINUTES,
    MALANG_PASSWORD_MIN_LENGTH: source.MALANG_PASSWORD_MIN_LENGTH,
    MALANG_LOGIN_MAX_ATTEMPTS: source.MALANG_LOGIN_MAX_ATTEMPTS,
    MALANG_LOGIN_WINDOW_MINUTES: source.MALANG_LOGIN_WINDOW_MINUTES,
    MALANG_LOGIN_IP_MAX_ATTEMPTS: source.MALANG_LOGIN_IP_MAX_ATTEMPTS,
    EMAIL_REQUIRE_MX: source.EMAIL_REQUIRE_MX,
    EMAIL_OUTBOX_DIR: source.EMAIL_OUTBOX_DIR,
    MAIL_HOST: source.MAIL_HOST,
    MAIL_PORT: source.MAIL_PORT,
    MAIL_USER: source.MAIL_USER,
    MAIL_PASS: source.MAIL_PASS,
    MAIL_FROM: source.MAIL_FROM,
    DEV_ADMIN_PASSWORD: source.DEV_ADMIN_PASSWORD,
    DEV_ADMIN_EMAIL: source.DEV_ADMIN_EMAIL,
    GOOGLE_CLIENT_ID: source.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: source.GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI: source.GOOGLE_REDIRECT_URI,
    CONSENT_POLICY_VERSION: source.CONSENT_POLICY_VERSION,
  };
}

let cachedEnv: Env | null = null;

/**
 * Validasi env secara eksplisit. Melempar EnvValidationError bila ada kunci wajib
 * yang hilang atau tidak valid (hanya menampilkan nama kunci, bukan nilainya).
 */
export function validateEnv(source?: NodeJS.ProcessEnv): Env {
  if (!source && cachedEnv) {
    return cachedEnv;
  }
  const result = envSchema.safeParse(readRawEnv(source ?? process.env));
  if (!result.success) {
    const issues = result.error.issues.map((issue) => ({
      key: issue.path.join(".") || "unknown",
      message: issue.message,
    }));
    throw new EnvValidationError(issues);
  }
  if (!source) {
    cachedEnv = result.data;
  }
  return result.data;
}

/** Hanya untuk pengujian unit agar cache env bisa di-reset antar kasus uji. */
export function resetEnvCacheForTests(): void {
  cachedEnv = null;
}

/**
 * Lazy proxy agar `import { env } from "@/shared/lib/env"` tidak melempar error
 * saat fase `next build` / `Collecting page data` (bila secret runtime belum disuntik).
 * Validasi tetap fail-closed saat properti env pertama kali diakses di runtime.
 */
export const env: Env = new Proxy({} as Env, {
  get(_target, prop) {
    const parsed = validateEnv();
    return parsed[prop as keyof Env];
  },
  has(_target, prop) {
    return prop in validateEnv();
  },
  ownKeys() {
    return Reflect.ownKeys(validateEnv());
  },
  getOwnPropertyDescriptor(_target, prop) {
    const parsed = validateEnv();
    const desc = Object.getOwnPropertyDescriptor(parsed, prop);
    return desc ? { ...desc, configurable: true } : undefined;
  },
});
