/**
 * verify-env.ts — Verifikasi semua variabel env wajib sebelum start.
 *
 * Jalankan: npx tsx scripts/verify-env.ts
 *
 * Keluar dengan exit code 1 jika ada variabel wajib yang tidak memenuhi syarat.
 * Referensi: docs/SECURITY-RUNBOOK.md, catalog/S2-akun.md §J G-05/G-06
 */

import { config } from "dotenv";
config();

interface Check {
  key: string;
  value: string | undefined;
  required: boolean;
  minLength?: number;
  note?: string;
}

function runChecks(checks: Check[]): boolean {
  let allOk = true;

  for (const { key, value, required, minLength, note } of checks) {
    const isSet = value !== undefined && value.length > 0;
    const meetsLength = minLength === undefined || (value?.length ?? 0) >= minLength;

    if (!isSet && required) {
      console.error(`  ✗ FAIL  ${key} — tidak di-set (wajib)${note ? " | " + note : ""}`);
      allOk = false;
    } else if (isSet && !meetsLength) {
      console.error(
        `  ✗ FAIL  ${key} — terlalu pendek (${value?.length} < ${minLength} karakter)${note ? " | " + note : ""}`
      );
      allOk = false;
    } else if (!isSet && !required) {
      console.warn(`  ⚠ SKIP  ${key} — tidak di-set (opsional; diperlukan sebelum build ${note ?? ""})`);
    } else {
      const display = minLength
        ? `${value!.length} chars`
        : value!.startsWith("postgresql")
        ? "postgresql://***"
        : value!.startsWith("http")
        ? value
        : "set (" + value!.length + " chars)";
      console.log(`  ✓ OK    ${key}: ${display}`);
    }
  }

  return allOk;
}

async function main() {
  // Muat env schema untuk memastikan Zod validation juga berjalan
  const { env } = await import("../src/shared/lib/env");

  console.log("\n=== ENV CHECK — malang.city ===\n");

  console.log("── Aplikasi ──");
  runChecks([
    { key: "NODE_ENV",             value: env.NODE_ENV,             required: true },
    { key: "NEXT_PUBLIC_APP_URL",  value: env.NEXT_PUBLIC_APP_URL,  required: true },
  ]);

  console.log("\n── Database ──");
  runChecks([
    { key: "DATABASE_URL",         value: env.DATABASE_URL,         required: true },
  ]);

  console.log("\n── Supabase ──");
  runChecks([
    { key: "NEXT_PUBLIC_SUPABASE_URL",      value: env.NEXT_PUBLIC_SUPABASE_URL,      required: true },
    { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", value: env.NEXT_PUBLIC_SUPABASE_ANON_KEY, required: true },
    { key: "SUPABASE_SERVICE_ROLE_KEY",     value: env.SUPABASE_SERVICE_ROLE_KEY,     required: true },
  ]);

  console.log("\n── Auth — kunci kriptografi (S2 Akun) ──");
  const authOk = runChecks([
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

  console.log("\n── AI Guide ──");
  runChecks([
    { key: "AI_DAILY_QUOTA",         value: String(env.AI_DAILY_QUOTA),         required: true,  note: "default 20" },
    { key: "AI_DAILY_COST_CAP_IDR",  value: String(env.AI_DAILY_COST_CAP_IDR),  required: true,  note: "default 100000" },
    { key: "AI_PROVIDER_API_KEY",    value: env.AI_PROVIDER_API_KEY,            required: false, note: "sebelum AI Guide aktif" },
  ]);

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

  console.log("\n──────────────────────────────────");

  if (!authOk) {
    console.error(
      "\n✗ ENV TIDAK LENGKAP — jalankan panduan setup di MalangCity/docs/SECURITY-RUNBOOK.md\n"
    );
    process.exit(1);
  }

  console.log("\n✓ ENV OK — semua variabel wajib terpenuhi\n");
}

main().catch((e) => {
  console.error("\nENV FAIL:", e instanceof Error ? e.message : e);
  console.error("Lihat: MalangCity/docs/SECURITY-RUNBOOK.md §Setup Pertama Kali\n");
  process.exit(1);
});
