/**
 * S2 Akun — infrastruktur hashing password (argon2id).
 * Parameter [Asumsi; alasan: keseimbangan latensi dev vs standar OWASP-aligned;
 * dinaikkan saat deploy produksi]: argon2id, memoryCost 19456 KiB, timeCost 2, parallelism 1.
 * Fallback bcrypt TIDAK dipakai di kode ini; bila build native gagal di Windows,
 * install Microsoft windows-build-tools / prebuilt argon2 — jangan mengarang paket lain.
 */
import argon2 from "argon2";

export interface PasswordHasher {
  hash(plaintext: string): Promise<string>;
  verify(plaintext: string, hash: string): Promise<boolean>;
  /** Hash dummy untuk menyamakan timing email tidak dikenal (FR-AK08-03). */
  dummyVerify(): Promise<void>;
}

const DUMMY_PASSWORD = "malang-dummy-password-timing-pad-0001";

export class Argon2PasswordHasher implements PasswordHasher {
  private static readonly OPTIONS = {
    type: argon2.argon2id,
    memoryCost: 19_456,
    timeCost: 2,
    parallelism: 1,
  } as const;

  private dummyHash: Promise<string> | null = null;

  async hash(plaintext: string): Promise<string> {
    return argon2.hash(plaintext, Argon2PasswordHasher.OPTIONS);
  }

  async verify(plaintext: string, hash: string): Promise<boolean> {
    try {
      return await argon2.verify(hash, plaintext);
    } catch {
      // Hash korup/format salah → gagal tertutup, tanpa membocorkan alasannya.
      return false;
    }
  }

  async dummyVerify(): Promise<void> {
    this.dummyHash ??= argon2.hash(DUMMY_PASSWORD, Argon2PasswordHasher.OPTIONS);
    await this.dummyHash;
  }
}

export const passwordHasher: PasswordHasher = new Argon2PasswordHasher();
