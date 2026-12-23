/**
 * S2 Akun — AK-10: rencana penghapusan akun (domain murni; urutan wajib spec §E.6).
 * Dieksekusi sebagai SATU transaksi DB oleh service (AK-10 penuh menyusul di batch
 * berikutnya — berkas ini dipasang sekarang agar urutan tidak diarang ulang nanti).
 */

export interface DeletionStep {
  order: number;
  table: string;
  action: string;
  note: string;
}

export function buildDeletionPlan(): DeletionStep[] {
  return [
    { order: 1, table: "sessions",                 action: "DELETE WHERE userId",        note: "cabut semua sesi (AK-06)" },
    { order: 2, table: "users",                    action: "COMPUTE userRef BEFORE nullify", note: "hitung HMAC sebelum email/user dihapus" },
    { order: 3, table: "ai_quota_usage",           action: "DELETE WHERE userRef",        note: "kuota AI (AK-09)" },
    { order: 4, table: "ai_conversations/messages", action: "DELETE WHERE userId",      note: "riwayat percakapan" },
    { order: 5, table: "otp_requests",             action: "DELETE WHERE emailHash",     note: "pembersihan OTP" },
    { order: 6, table: "email_verification_tokens", action: "DELETE WHERE userId",      note: "pembersihan token verifikasi" },
    { order: 7, table: "password_reset_tokens",    action: "DELETE WHERE userId",        note: "pembersihan token reset (AK-11)" },
    { order: 8, table: "users",                    action: "UPDATE nullify PII + deletedAt", note: "email/name/googleSub/mfaSecret" },
    { order: 9, table: "audit_logs",               action: "UPDATE actor='[deleted]'",   note: "I-4: baris TIDAK dihapus" },
  ];
}
