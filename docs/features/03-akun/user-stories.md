---
doc: docs/features/03-akun/user-stories.md
rev: 0.2
tanggal: 2026-12-18
status: Usulan
baca-bila: Verifikasi AC auth; menyusun test cases
sumber: catalog/S2-akun.md rev 0.3 §D; docs/product/user-stories.md
---

# Akun — User Stories

## R0

| ID | Story | Kartu |
|---|---|---|
| US-56 | Sebagai admin, saya login dengan email+password atau Google agar bisa memverifikasi listing | AK-01a + AK-01d |
| US-57 | Sebagai wisatawan, saya login sekali dengan Google agar bisa memakai AI Guide | AK-01b |
| US-58 | Sebagai wisatawan tanpa Google, saya login lewat kode email (OTP) | AK-01c |
| US-59 | Sebagai admin, saya hanya bisa mengakses fitur sesuai peran saya | AK-03 + AK-06 |
| US-60 | Sebagai pengguna, kuota AI saya dihitung tanpa ID asli atau IP saya disimpan di log AI | AK-09 |
| US-61 | Sebagai pengguna, saya bisa menghapus akun dan data saya | AK-10 |
| US-62 | Sebagai admin, akun saya dilindungi kode TOTP | AK-07 |
| US-63 | Sebagai staf, saya bisa memulihkan akun saya sendiri saat lupa password lewat tautan email | AK-11 (baru rev 0.3, 2026-12-18) |
| US-19 | Sebagai wisatawan di fase awal, saya ingin memakai AI Guide secara gratis dalam batas kuota yang wajar | AK-01b + AK-09 |

## Catatan Keterlacakan

- US-57 + US-58 adalah **titik kritis Q-59** — lebih dari 50% [Asumsi] peserta uji K2/K3
  gagal "masuk lalu bertanya satu hal" → tinjau ulang D2 FINAL
- US-60 mensyaratkan `user_ref` HMAC (AK-09) **sudah selesai sebelum** AI Guide dipakai
- US-61 mensyaratkan urutan hapus AK-10 berjalan atomic (9 langkah dalam 1 transaksi)
- US-56 mensyaratkan AK-01d (verifikasi email) selesai — akun staf tanpa verifikasi tidak bisa login
- US-63 (baru 2026-12-18) mensyaratkan AK-11 selesai — reset password staf via token email
  sekali pakai; respons permintaan reset wajib generik (anti-enumeration)
