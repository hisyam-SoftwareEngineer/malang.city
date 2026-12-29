import { afterEach, describe, expect, it } from "vitest";
import {
  env,
  EnvValidationError,
  resetEnvCacheForTests,
  validateEnv,
} from "../env";

const VALID_ENV: NodeJS.ProcessEnv = {
  NODE_ENV: "test",
  DATABASE_URL: "postgresql://user:pass@localhost:5432/malangcity",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key-placeholder",
  SUPABASE_SERVICE_ROLE_KEY: "service-role-placeholder",
  MALANG_USER_REF_KEY: "a".repeat(32),
};

describe("[ENV] Konfigurasi & lazy validation", () => {
  afterEach(() => {
    resetEnvCacheForTests();
  });

  it("[ENV-01] import modul env tidak melempar error walau env wajib kosong (regresi build Vercel f21ee77)", () => {
    expect(env).toBeDefined();
    expect(typeof validateEnv).toBe("function");
  });

  it("[ENV-02] validateEnv melempar EnvValidationError berisi nama kunci saja saat env wajib hilang", () => {
    const secretLike = "super-secret-value-should-never-appear";
    try {
      validateEnv({
        NODE_ENV: "production",
        DATABASE_URL: secretLike,
      });
      expect.unreachable("Harus melempar EnvValidationError");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvValidationError);
      const envErr = error as EnvValidationError;
      expect(envErr.invalidKeys).toContain("DATABASE_URL");
      expect(envErr.invalidKeys).toContain("NEXT_PUBLIC_SUPABASE_URL");
      expect(envErr.invalidKeys).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
      expect(envErr.invalidKeys).toContain("SUPABASE_SERVICE_ROLE_KEY");
      expect(envErr.invalidKeys).toContain("MALANG_USER_REF_KEY");
      expect(envErr.message).not.toContain(secretLike);
    }
  });

  it("[ENV-03] menolak DATABASE_URL non-postgres", () => {
    expect(() =>
      validateEnv({
        ...VALID_ENV,
        DATABASE_URL: "mysql://user:pass@localhost:3306/db",
      })
    ).toThrow(EnvValidationError);
  });

  it("[ENV-04] menolak MALANG_USER_REF_KEY kurang dari 32 karakter (NFR-SEC-07)", () => {
    try {
      validateEnv({
        ...VALID_ENV,
        MALANG_USER_REF_KEY: "short-key",
      });
      expect.unreachable("Harus melempar EnvValidationError");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvValidationError);
      expect((error as EnvValidationError).invalidKeys).toEqual(["MALANG_USER_REF_KEY"]);
    }
  });

  it("[ENV-05] menerapkan nilai default aman saat variabel opsional tidak diset", () => {
    const parsed = validateEnv(VALID_ENV);
    expect(parsed.NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
    expect(parsed.AI_DAILY_QUOTA).toBe(20);
    expect(parsed.AI_ANON_QUOTA).toBe(1);
    expect(parsed.AI_MESSAGE_RETENTION_DAYS).toBe(0);
    expect(parsed.CONSENT_POLICY_VERSION).toBe("v1");
  });
});
