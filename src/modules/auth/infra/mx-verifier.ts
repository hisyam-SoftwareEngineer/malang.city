/**
 * S2 Akun — pengecekan ketat domain email (opsional, EMAIL_REQUIRE_MX=true):
 * domain harus punya record MX (artinya domain sanggup menerima email).
 * Bukti mailbox benar-benar ada tetap = klik tautan verifikasi (AK-01d) —
 * MX hanya menyaring domain sampah lebih awal. Tanpa network call saat disabled.
 */
import { resolveMx } from "node:dns/promises";

const MX_TIMEOUT_MS = 3_000;

export async function domainCanReceiveMail(domain: string): Promise<boolean> {
  try {
    const records = await Promise.race([
      resolveMx(domain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("mx_timeout")), MX_TIMEOUT_MS)
      ),
    ]);
    return Array.isArray(records) && records.length > 0;
  } catch {
    return false;
  }
}
