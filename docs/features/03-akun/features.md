---
doc: docs/features/03-akun/features.md
rev: 0.2
tanggal: 2026-12-18
status: Usulan
baca-bila: Cek fitur auth mana yang sudah ada spec-nya dan mana yang belum
sumber: catalog/S2-akun.md rev 0.3 §C
---

# Akun — Daftar Fitur

## R0 (Must)

| ID | Fitur | Prio | Spec | Kartu |
|---|---|---|---|---|
| AK-01a | Login admin (email+password, Google) | Must | S2 §E (rev 0.1) | guide/02-akun.md |
| AK-01b | Login pengguna via Google | Must | S2 §E (rev 0.1) | guide/02-akun.md |
| AK-01d | Verifikasi email admin | Must | S2 §E.2 | guide/02-akun.md bagian 2 |
| AK-03 | RBAC 4 peran, deny-by-default | Must | S2 §E (rev 0.1) | guide/02-akun.md |
| AK-06 | Manajemen sesi (timeout, logout, cabut semua) | Must | S2 §E.3 | guide/02-akun.md bagian 2 |
| AK-08 | Rate limit login | Must | S2 §E.5 | guide/02-akun.md bagian 2 |
| AK-09 | `user_ref` HMAC untuk kuota AI | Must | S2 §E (rev 0.1) | guide/02-akun.md |
| AK-10 | Hapus akun dan data terkait | Must | S2 §E.6 | guide/02-akun.md bagian 2 |
| AK-11 | Lupa password staf (reset via email) | Must | S2 §E.7 (rev 0.3, 2026-12-18) | guide/02-akun.md bagian 2 |
| AK-12 | Registrasi pengguna email+password (verifikasi email wajib) | Must | **Keputusan pemilik via sesi 2026-12-18; kode sudah ada; kartu spec formal menyusul (hutang S2 rev berikutnya)** | kode: `src/modules/auth/services/auth.service.ts` (signupWithEmail) |

## R0 (Should — bersyarat)

| ID | Fitur | Kondisi | Spec |
|---|---|---|---|
| AK-01c | OTP email (login pengguna, jalur kedua) | Hanya bila uji K2/K3 menunjukkan perlu atau waktu cukup | S2 §E.1 |
| AK-07 | MFA TOTP admin | Should (bisa diwajibkan via config — Q-37) | S2 §E.4 |

## R1+ (Referensi)

| ID | Fitur | Prioritas |
|---|---|---|
| AK-02 | Profil pengguna (nama, negara, preferensi) | P1 |
| AK-04 | Verifikasi akun komunitas/instansi | P2 |
| AK-05 | Reputasi pengguna | P2 (Ide) |

## Open Questions yang Masih Blokir Build

| Q | Status | Siapa |
|---|---|---|
| Q-65 | **Terjawab default [Usulan, 2026-12-18; menunggu ratifikasi]:** sesi custom + `openid-client`/`argon2`/`otplib`/`nodemailer`/`vitest`/`qrcode` (terverifikasi registry npm) — tidak lagi memblokir build | Hisyam (ratifikasi) |
| Q-64 | Punya default [Usulan, 2026-12-18]: `EmailSender` mock untuk dev/test; `nodemailer` SMTP produksi — OTP/verifikasi/reset email bisa dibangun tanpa menunggu penyedia | Hisyam |
| Q-37 | MFA wajib atau opsional untuk admin? (AK-07 tetap Should) | Hisyam |
| K-baru-01 | Codebase `MalangCity/` diterima sebagai sah? | Hisyam |
