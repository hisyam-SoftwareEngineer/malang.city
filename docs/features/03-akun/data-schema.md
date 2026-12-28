---
doc: docs/features/03-akun/data-schema.md
rev: 0.2
tanggal: 2026-12-18
status: Usulan
baca-bila: Skema DB auth; menulis migrasi; memahami relasi users dengan sesi dan kuota
sumber: catalog/S2-akun.md rev 0.3 §F + §J; MalangCity/prisma/schema/core.prisma
---

# Akun — Skema Data

> File Prisma aktual: `MalangCity/prisma/schema/core.prisma`.
> Sudah dipatch 2026-12-09 (gap G-01..G-08 — lihat §J di catalog/S2-akun.md).
> Model baru `PasswordResetToken` (AK-11) ditambahkan 2026-12-18 (rev 0.3 spec).
> Migrasi DB belum dijalankan.

---

## Tabel Utama

### `users`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | CUID | — |
| `email` | TEXT UNIQUE nullable | PII biasa; NULL setelah hapus akun (AK-10) |
| `name` | TEXT nullable | Boleh null; NULL setelah hapus akun |
| `role` | TEXT DEFAULT 'pengguna' | **String, bukan enum native** (portabilitas G-01). Nilai: `admin`/`kurator`/`editor`/`pengguna` |
| `preferredLocale` | TEXT DEFAULT 'id' | Usulan; tinjau Hisyam (G-03 open) |
| `googleSub` | TEXT UNIQUE nullable | PII biasa; NULL setelah hapus akun; dari OAuth Google |
| `passwordHash` | TEXT nullable | Hanya staf; bcrypt/Argon2; NULL untuk pengguna Google-only |
| `emailVerifiedAt` | TIMESTAMPTZ nullable | NULL = belum verifikasi; diisi oleh AK-01d |
| `mfaSecret` | TEXT nullable | **Terenkripsi** (`MALANG_MFA_KEY`); NFR-PRIV-07 |
| `mfaEnabledAt` | TIMESTAMPTZ nullable | — |
| `deletedAt` | TIMESTAMPTZ nullable | Soft-delete untuk rekonsiliasi audit |
| `createdAt` / `updatedAt` | TIMESTAMPTZ | — |

**Setelah hapus akun (AK-10):** `email`, `name`, `googleSub`, `mfaSecret` di-nullify.
**`largeTextMode` sudah dihapus** (gap G-02 — NFR-A11Y-03: mode UI tidak disimpan di server).

### `sessions` (baru, patch G-07)
Server-side session store. Token plaintext tidak disimpan — hanya SHA-256.

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | CUID | — |
| `userId` | FK → `users` | — |
| `tokenHash` | TEXT UNIQUE | SHA-256(token_plaintext) |
| `createdAt` / `lastActiveAt` / `expiresAt` | TIMESTAMPTZ | TTL dari konfigurasi |
| `ipHash` | TEXT nullable | Abuse audit only; bukan PII |
| `userAgentHash` | TEXT nullable | Abuse audit only |

Portabilitas: setara Laravel session driver `database`.

### `email_verification_tokens` (baru, patch G-07)

| Kolom | Tipe | Catatan |
|---|---|---|
| `userId` | FK → `users` | — |
| `tokenHash` | TEXT UNIQUE | SHA-256(token_plaintext); plaintext tidak disimpan |
| `expiresAt` | TIMESTAMPTZ | — |
| `usedAt` | TIMESTAMPTZ nullable | Diisi saat dipakai; mencegah replay |

### `otp_requests` (baru, patch G-07)

| Kolom | Tipe | Catatan |
|---|---|---|
| `emailHash` | TEXT | SHA-256(email); bukan email plaintext |
| `codeHash` | TEXT | bcrypt/Argon2(otp_plaintext) |
| `expiresAt` | TIMESTAMPTZ | — |
| `usedAt` | TIMESTAMPTZ nullable | — |
| `attempts` | INT | Counter percobaan |

### `password_reset_tokens` (baru, AK-11 rev 0.3 — 2026-12-18)

Token reset password staf. Plaintext tidak disimpan — hanya SHA-256. Satu token aktif per akun;
token baru membatalkan token lama. Setelah reset sukses, semua sesi akun dicabut (AK-06).

| Kolom | Tipe | Catatan |
|---|---|---|
| `userId` | FK → `users` (Cascade) | — |
| `tokenHash` | TEXT UNIQUE | SHA-256(token_plaintext) |
| `expiresAt` | TIMESTAMPTZ | TTL dari config (`malang.auth.password_reset_ttl_minutes` [Asumsi: 60 mnt]) |
| `usedAt` | TIMESTAMPTZ nullable | Diisi saat dipakai; mencegah replay |

Retensi: hapus setelah dipakai atau kedaluwarsa + 1 jam [Asumsi].

### `mfa_backup_codes` (baru, patch G-07)

| Kolom | Tipe | Catatan |
|---|---|---|
| `userId` | FK → `users` | — |
| `codeHash` | TEXT | Argon2/bcrypt; plaintext tampil sekali saat setup, tidak disimpan |
| `usedAt` | TIMESTAMPTZ nullable | Kode satu-pakai |

### `login_attempts` (baru, patch G-07)
Counter rate limit login. Tidak ada IP mentah.

| Kolom | Tipe | Catatan |
|---|---|---|
| `emailHash` | TEXT | SHA-256(email) |
| `ipHash` | TEXT | SHA-256(ip) |
| `windowStart` | TIMESTAMPTZ | Awal window rate limit |
| `count` | INT | — |

---

## Kuota AI (ada di ai-guide.prisma)

```
ai_quota_usage:
  userRef    VARCHAR(64)  -- hex(HMAC-SHA256(MALANG_USER_REF_KEY, users.id))
  periodDate DATE         -- Tanggal di Asia/Jakarta
  count      INT
  PK: (userRef, periodDate)
```

**Penting:** `userRef` = HMAC dari `users.id`, bukan `users.id` itu sendiri (NFR-PRIV-03; gap G-08 sudah dipatch).

---

## Urutan Hapus Akun (AK-10 — Wajib Atomic)

```
1. DELETE sessions WHERE userId
2. Hitung userRef = HMAC(key, users.id)   ← SEBELUM hapus users
3. DELETE ai_quota_usage WHERE userRef
4. DELETE ai_conversations + ai_messages WHERE userId
5. DELETE otp_requests WHERE emailHash = SHA256(users.email)
6. DELETE email_verification_tokens WHERE userId
7. DELETE mfa_backup_codes WHERE userId
8. UPDATE users: nullify email, name, googleSub, mfaSecret; set deletedAt
9. UPDATE audit_logs SET actor = '[deleted]' WHERE actor = users.id
```

Langkah 2 wajib sebelum langkah 8 — setelah email di-null, `emailHash` tidak bisa dihitung ulang.
Seluruh 9 langkah dalam satu transaksi DB.

**Tambahan AK-11 (rev 0.3):** saat hapus akun, `password_reset_tokens` ikut dibersihkan lewat
FK `onDelete: Cascade` pada `userId` — tambahkan langkah eksplisit di rencana hapus bila migrasi
FK final berbeda.
