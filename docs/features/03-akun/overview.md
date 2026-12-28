---
doc: docs/features/03-akun/overview.md
rev: 0.2
tanggal: 2026-12-18
status: Usulan
baca-bila: Mulai atau tinjau modul auth; pertanyaan "bagaimana akun bekerja di proyek ini?"
sumber: catalog/S2-akun.md rev 0.3; dokumentasi_proyek_malang_city_v1_3.md §8F
---

# Akun & Identitas — Overview

## Problem Statement

Dua kebutuhan yang mendorong modul akun:

1. **Staf (admin, kurator, editor)** butuh akses terkontrol ke panel manajemen listing
   tanpa registrasi terbuka untuk publik.
2. **Pengguna AI Guide** harus bisa diidentifikasi untuk penegakan kuota — tanpa menyimpan
   ID asli atau IP di tabel kuota (privasi).

Tantangan utama: keseimbangan antara **keamanan akun** dan **friksi login seminimal mungkin**,
terutama untuk wisatawan lansia yang menjadi target utama (Q-59 KRITIS).

---

## Keputusan Kunci

| ID | Keputusan | Dampak |
|---|---|---|
| D2 FINAL | AI Guide hanya untuk pengguna **SUDAH LOGIN** | Tanpa anonim; friksi lansia KRITIS |
| — | Google login = jalur pertama untuk pengguna | Minim password; OAuth standard |
| — | Email OTP = jalur kedua (Should, R0-bersyarat) | Hanya bila uji K2/K3 menunjukkan perlu |
| — | `user_ref` = HMAC-SHA256(key, users.id) | Kunci kuota; bukan ID asli |
| — | Akun staf dibuat oleh admin, bukan registrasi mandiri | Kontrol akses penuh ke panel |
| — (sesi 2026-12-18) | Tanpa halaman sign-up terpisah; layar login ber-copy "Masuk / Daftar" | Akun pengguna lahir dari login Google/OTP pertama; friksi minimal (Q-59) |
| **Q-65 RATIFIED 2026-12-23** | Auth = sesi server-side custom — token opaque ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hash SHA-256 di tabel `sessions`; **tanpa next-auth / JWT** (JWT stateless ditolak FR-AK06-04); tanpa library auth framework. Unblocks AK-01a, AK-01b, AK-01d, AK-06, AK-07. | Mendukung revoke-all sesi dan portabilitas Laravel; keputusan final tidak dapat dibalik di R0. |
| — (sesi 2026-12-18) | Lupa password staf = reset mandiri via email token sekali pakai (AK-11) | Menutup lubang pemulihan akun staf; admin-triggered reset dicatat sebagai hutang S3 |

---

## Jalur Login

```
Pengguna AI Guide:
  Google OAuth → callback → buat/temukan akun → sesi aktif → AI Guide

  (opsional, R0-bersyarat):
  Input email → OTP 6 digit → verifikasi → buat/temukan akun → sesi aktif

Staf (admin/kurator/editor):
  Admin buat akun → email verifikasi → login email+password atau Google
  → (bila MFA aktif) TOTP → sesi aktif → panel admin

  Lupa password (AK-11, sesi 2026-12-18):
  Input email di /forgot-password → respons generik → email tautan reset (token sekali pakai)
  → password baru → semua sesi dicabut → login ulang
```

---

## Peran (RBAC)

| Peran | Akses utama |
|---|---|
| `admin` | Semua; kelola peran; konfigurasi; audit log penuh |
| `kurator` | Verifikasi listing; buat/ubah fakta; audit log sebagian |
| `editor` | Buat/ubah draf listing; tidak bisa ubah status verifikasi |
| `pengguna` | AI Guide; melihat direktori publik |

Deny-by-default: cek di lapisan servis (bukan hanya middleware/UI).
Satu peran per akun di R0 (tidak ada multi-role).

---

## Prinsip Privasi

- `users.id` **tidak pernah** masuk tabel kuota — hanya `user_ref` HMAC
- IP tidak disimpan mentah — hanya `ip_hash` (abuse protection)
- Scope Google OAuth: `openid email` saja — tidak ambil nama, foto, kontak
- MFA secret tersimpan **terenkripsi** (kunci `MALANG_MFA_KEY`)

---

## Status Implementasi

| Kartu | Status | Catatan |
|---|---|---|
| AK-01a: Login admin | Spec + kartu selesai | guide/02-akun.md bagian 1 |
| AK-01b: Login pengguna Google | Spec + kartu selesai | guide/02-akun.md bagian 1 |
| AK-01c: OTP email | Spec selesai | guide/02-akun.md bagian 2; Q-64 open |
| AK-01d: Verifikasi email admin | Spec selesai | guide/02-akun.md bagian 2 |
| AK-03: RBAC | Spec + kartu selesai | guide/02-akun.md bagian 1 |
| AK-06: Manajemen sesi | Spec selesai | guide/02-akun.md bagian 2; **Q-65 RESOLVED** |
| AK-07: MFA TOTP | Spec selesai | guide/02-akun.md bagian 2; **Q-65 RESOLVED**; library `otplib` dipilih |
| AK-08: Rate limit login | Spec selesai | guide/02-akun.md bagian 2 |
| AK-09: user_ref HMAC | Spec + kartu selesai | guide/02-akun.md bagian 1 |
| AK-10: Hapus akun | Spec selesai | guide/02-akun.md bagian 2; Q-30 open |
| AK-11: Lupa password staf (reset via email) | Spec selesai (baru 2026-12-18) | guide/02-akun.md bagian 2; catalog/S2 rev 0.3 §E.7; Q-64 default mock |

**Keputusan build (2026-12-18, [Usulan]):** Q-65 terjawab default — sesi server-side custom
(tabel `sessions`, cookie token opaque) + `openid-client`/`argon2`/`otplib`/`nodemailer`/`vitest`/
`qrcode` (terverifikasi registry npm). Tanpa halaman sign-up terpisah. Envelope error
`{ ok, error: { code, message } }` dipertahankan untuk R0 (default G-09).

**Gap skema Prisma yang perlu dipatch sebelum build dimulai:** G-01, G-02, G-04, G-05, G-06, G-07, G-08
(sudah dipatch di `core.prisma` dan `ai-guide.prisma` pada 2026-12-09; model baru
`PasswordResetToken` untuk AK-11 ditambahkan 2026-12-18 — perlu migrasi DB).

---

*Lanjut: `features.md` untuk daftar lengkap; `data-schema.md` untuk skema DB; `user-stories.md` untuk AC.*
