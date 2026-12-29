/**
 * verify-env.ts — Verifikasi semua variabel env wajib sebelum start.
 *
 * Jalankan: npx tsx scripts/verify-env.ts
 *
 * Keluar dengan exit code 1 jika ada variabel wajib yang tidak memenuhi syarat.
 * Referensi: docs/SECURITY-RUNBOOK.md, catalog/S2-akun.md §J G-05/G-06
 */

import { config } from "dotenv";
import type { Env } from "../src/shared/lib/env";
config();

interface Check {
  key: string;
  value: string | undefined;
  required: boolean;
  minLength?: number;
  note?: string;
}

function formatDisplay(value: string, minLength: number | undefined): string {
  if (minLength !== undefined) {
    return `${value.length} chars`;
  }
  if (value.startsWith("postgresql")) {
    return "postgresql://***";
  }
  if (value.startsWith("http")) {
    return value;
  }
  return `set (${value.length} chars)`;
}

function noteStr(note: string | undefined): string {
  return note ? ` | ${note}` : "";
}

function checkMissing(key: string, required: boolean, note: string | undefined): boolean {
  if (required) {
    console.error(`  ✗ FAIL  ${key} — tidak di-set (wajib)${noteStr(note)}`);
    return false;
  }
  console.warn(`  ⚠ SKIP  ${key} — tidak di-set (opsional; diperlukan sebelum build ${note ?? ""})`);
  return true;
}

function checkLength(key: string, value: string, minLength: number, note: string | undefined): boolean {
  if (value.length < minLength) {
    console.error(`  ✗ FAIL  ${key} — terlalu pendek (${value.length} < ${minLength} karakter)${noteStr(note)}`);
    return false;
  }
  return true;
}

function checkOne(check: Check): boolean {
  const { key, value, required, minLength, note } = check;
  const isSet = value !== undefined && value.length > 0;

  if (!isSet) {
    return checkMissing(key, required, note);
  }
  if (minLength !== undefined && !checkLength(key, value!, minLength, note)) {
    return false;
  }
  console.log(`  ✓ OK    ${key}: ${formatDisplay(value!, minLength)}`);
  return true;
}

function runChecks(checks: Check[]): boolean {
  return checks.reduce((ok, check) => checkOne(check) && ok, true);
}

async function main() {
  // Muat env schema dan jalankan validasi Zod secara eksplisit (env proxy bersifat lazy)
  const { validateEnv } = await import("../src/shared/lib/env");
  const env = validateEnv();

  console.log("\n=== ENV CHECK — malang.city ===\n");

  checkAppVars(env);
  checkDatabaseVars(env);
  checkSupabaseVars(env);
  const authOk = checkAuthCryptoVars(env);
  checkAiGuideVars(env);
  checkAuthRuntimeVars(env);
  checkOptionalVars(env);

  console.log("\n──────────────────────────────────");

  if (!authOk) {
    console.error(
      "\n✗ ENV TIDAK LENGKAP — jalankan panduan setup di MalangCity/docs/SECURITY-RUNBOOK.md\n"
    );
    process.exit(1);
  }

  console.log("\n✓ ENV OK — semua variabel wajib terpenuhi\n");
}

function checkAppVars(env: Env): void {
  console.log("── Aplikasi ──");
  runChecks([
    { key: "NODE_ENV",             value: env.NODE_ENV,             required: true },
    { key: "NEXT_PUBLIC_APP_URL",  value: env.NEXT_PUBLIC_APP_URL,  required: true },
  ]);
}

function checkDatabaseVars(env: Env): void {
  console.log("\n── Database ──");
  runChecks([
    { key: "DATABASE_URL",         value: env.DATABASE_URL,         required: true },
  ]);
}

function checkSupabaseVars(env: Env): void {
  console.log("\n── Supabase ──");
  runChecks([
    { key: "NEXT_PUBLIC_SUPABASE_URL",      value: env.NEXT_PUBLIC_SUPABASE_URL,      required: true },
    { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", value: env.NEXT_PUBLIC_SUPABASE_ANON_KEY, required: true },
    { key: "SUPABASE_SERVICE_ROLE_KEY",     value: env.SUPABASE_SERVICE_ROLE_KEY,     required: true },
  ]);
}

function checkAuthCryptoVars(env: Env): boolean {
  console.log("\n── Auth — kunci kriptografi (S2 Akun) ──");
  return runChecks([
    {
      key: "MALANG_USER_REF_KEY",
      value: env.MALANG_USER_REF_KEY,
      required: true,
      minLength: 32,
      note: "HMAC key untuk user_ref kuota AI (NFR-SEC-07). Generate: node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\"",
    },
    {
      key: "MALANG_MFA_KEY",
      value: env.MALANG_MFA_KEY,
      required: false,
      minLength: 32,
      note: "AK-07 MFA TOTP",
    },
  ]);
}

function checkAiGuideVars(env: Env): void {
  console.log("\n── AI Guide ──");
  runChecks([
    { key: "AI_DAILY_QUOTA",         value: String(env.AI_DAILY_QUOTA),         required: true,  note: "default 20" },
    { key: "AI_DAILY_COST_CAP_IDR",  value: String(env.AI_DAILY_COST_CAP_IDR),  required: true,  note: "default 100000" },
    { key: "AI_PROVIDER_API_KEY",    value: env.AI_PROVIDER_API_KEY,            required: false, note: "sebelum AI Guide aktif" },
    { key: "AI_PROVIDER_BASE_URL",   value: env.AI_PROVIDER_BASE_URL,           required: true,  note: "default https://api.openai.com/v1 (Q-29a)" },
    { key: "AI_PROVIDER_MODEL",      value: env.AI_PROVIDER_MODEL,              required: true,  note: "default gpt-4o-mini (Q-29a)" },
  ]);
}

function checkAuthRuntimeVars(env: Env): void {
  console.log("\n── Auth — konfigurasi runtime S2 (default dari env.ts) ──");
  runChecks([
    { key: "MALANG_SESSION_IDLE_MINUTES_USER",  value: String(env.MALANG_SESSION_IDLE_MINUTES_USER),  required: false, note: "default 60" },
    { key: "MALANG_SESSION_IDLE_MINUTES_ADMIN", value: String(env.MALANG_SESSION_IDLE_MINUTES_ADMIN), required: false, note: "default 30" },
    { key: "MALANG_SESSION_MAX_DAYS",           value: String(env.MALANG_SESSION_MAX_DAYS),           required: false, note: "default 7" },
    { key: "MALANG_EMAIL_VERIFY_TTL_HOURS",     value: String(env.MALANG_EMAIL_VERIFY_TTL_HOURS),     required: false, note: "default 24" },
    { key: "MALANG_PASSWORD_RESET_TTL_MINUTES", value: String(env.MALANG_PASSWORD_RESET_TTL_MINUTES), required: false, note: "default 60" },
    { key: "MALANG_PASSWORD_MIN_LENGTH",        value: String(env.MALANG_PASSWORD_MIN_LENGTH),        required: false, note: "default 12" },
    { key: "MALANG_LOGIN_MAX_ATTEMPTS",         value: String(env.MALANG_LOGIN_MAX_ATTEMPTS),         required: false, note: "default 5/menit" },
    { key: "EMAIL_REQUIRE_MX",                  value: String(env.EMAIL_REQUIRE_MX),                   required: false, note: "true = MX domain wajib saat signup/forgot" },
  ]);
}

function checkOptionalVars(env: Env): void {
  console.log("\n── Auth — bootstrap admin & email (opsional) ──");
  runChecks([
    { key: "DEV_ADMIN_PASSWORD", value: env.DEV_ADMIN_PASSWORD, required: false, minLength: 8, note: "prisma/seed.ts dev-only" },
    { key: "MAIL_HOST",          value: env.MAIL_HOST,          required: false, note: "kosong = MockEmailSender (Q-64 default)" },
    { key: "MAIL_PORT",          value: env.MAIL_PORT ? String(env.MAIL_PORT) : undefined, required: false },
    { key: "MAIL_FROM",          value: env.MAIL_FROM,           required: false },
    { key: "GOOGLE_CLIENT_ID",   value: env.GOOGLE_CLIENT_ID,   required: false, note: "AK-01b (berikutnya)" },
  ]);

  console.log("\n── WhatsApp (opsional) ──");
  runChecks([
    { key: "WHATSAPP_VERIFY_TOKEN", value: env.WHATSAPP_VERIFY_TOKEN, required: false, note: "MOD-08" },
    { key: "WHATSAPP_APP_SECRET",   value: env.WHATSAPP_APP_SECRET,   required: false, note: "MOD-08" },
  ]);
}

main().catch((e) => {
  console.error("\nENV FAIL:", e instanceof Error ? e.message : e);
  console.error("Lihat: MalangCity/docs/SECURITY-RUNBOOK.md §Setup Pertama Kali\n");
  process.exit(1);
});
