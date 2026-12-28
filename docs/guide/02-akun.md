---
file: guide/02-akun.md
revisi: 0.4
tanggal: 2026-12-18
status: Usulan
acuan: catalog/S2-akun.md rev 0.3, catalog/S1-nfr.md rev 0.1-rekon.1, guide/00-konvensi-api.md rev 0.3
stack-mvp: Next.js 16.4.6 + Prisma 7.10.1 + PostgreSQL
catatan: >
  Bagian 1 (AK-01a, AK-01b, AK-03, AK-09) tidak berubah dari rev 0.2, kecuali tabel endpoint
  AK-01a/AK-01b yang ditambahkan rev 0.4. Bagian 2 (AK-01c, AK-01d, AK-06, AK-07, AK-08, AK-10)
  diisi pada rev 0.3 dari spec catalog/S2-akun.md rev 0.2 §E; kartu AK-11 (lupa password staf)
  ditambahkan rev 0.4 dari spec catalog/S2-akun.md rev 0.3 §E.7. Keputusan Q-65/Q-64/G-09/UI
  sign-up dicatat sesi 2026-12-18.
---

# Guide Developer 02: Akun

Konvensi umum:
- Stack MVP: Next.js 16.4.6 + Prisma 7.10.1 + PostgreSQL.
  **Q-65 terjawab default [Usulan, sesi 2026-12-18; menunggu ratifikasi Hisyam]:** auth = sesi
  server-side custom — token acak ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hanya hash
  SHA-256 di tabel `sessions`; TANPA `next-auth`/`iron-session`; JWT stateless dilarang (FR-AK06-04).
  Paket terverifikasi ada di registry npm per 2026-12-18 (pin versi + cek kompatibilitas saat
  install): `openid-client` (OIDC Google), `argon2` (hash password/OTP/backup code; fallback bcrypt
  bila build native gagal — verifikasi paket fallback dulu), `otplib` (TOTP), `qrcode` (QR MFA),
  `nodemailer` (SMTP), `vitest` (test runner).
- Error memakai format KV dari guide/00 (KV-03). Format saat ini `{ ok, error: { code, message } }`
  ada di `src/shared/lib/api-response.ts` — **default G-09 [Usulan, 2026-12-18]:** format ini
  dipertahankan sebagai konvensi proyek untuk R0; migrasi ke problem-details ditinjau saat API
  publik pertama.
- **Keputusan UI sign-up [Usulan, 2026-12-18]:** TIDAK ada halaman registrasi terpisah. Layar
  `/[locale]/login` ber-copy "Masuk / Daftar": akun pengguna lahir dari login Google pertama (AK-01b)
  atau verifikasi OTP pertama (AK-01c); akun staf dibuat admin. Layar login menampilkan tombol
  Google, form email+password untuk staf, tautan "Lupa password?" (AK-11), dan tautan kebijakan
  privasi (NFR-PRIV-01).
- Semua key konfigurasi di modul konfigurasi tunggal (NFR-DEV-03). Untuk Next.js MVP:
  `src/shared/lib/env.ts` (Zod schema). Rahasia di env, **tidak di kode**.
- Modul domain (`src/modules/auth/domain/`) TANPA import Next/Prisma/React.
  Dependensi DB disuntik lewat antarmuka repositori.
- Tingkat risiko: **1** = wajib review manusia (auth, kuota, hapus akun, MFA);
  **2** = review AI + CI; **3** = CI saja.

---

## Bagian 1 (tidak berubah dari rev 0.2)

---

### Kartu AK-01a: Login admin
**Konteks.** Staf (admin, kurator, editor) login untuk mengelola listing.

**Batasan.**
- Email + password (bcrypt/argon default framework; versi belum diverifikasi) atau Google.
- Hanya akun dengan role ≠ `pengguna` yang boleh masuk `/admin`.
- Proteksi CSRF dan session cookie mengikuti NFR-SEC-02/03.

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Tanpa login | Login staf email+password; Idempotency-Key wajib (KV-05); rate limit via AK-08 |

**Request**: `{ email: string (maks 254), password: string (maks 128) }` [Asumsi batas panjang].

**Response** sukses: `{ ok: true, data: { session_created: true, role } }` + Set-Cookie sesi.
Bila MFA aktif (AK-07): respons langkah pertama `{ ok: true, data: { mfa_required: true } }`;
sesi hanya terbentuk setelah `mfa/verify` sukses.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `invalid_credentials` | 400 | Email/password salah ATAU email tidak terdaftar (pesan identik — anti-enumeration AK-08) |
| `email_unverified` | 403 | Akun staf belum verifikasi email (AK-01d) |
| `account_unavailable` | 403 | Akun soft-deleted / bukan staf (role `pengguna` ke panel admin) |
| `login_rate_limited` | 429 | Terlalu banyak percobaan (AK-08) |

**Non-goals.** Registrasi mandiri staf (akun staf dibuat oleh admin), reset password via SMS.

**Acceptance criteria.**
- AC-AK01a-1: Kredensial benar dan role staf → redirect ke `/admin`, lalu event `auth.login` tercatat di audit log.
- AC-AK01a-2: Role `pengguna` yang mencoba `/admin` → 403.
- AC-AK01a-3: Pesan untuk password salah sama dengan pesan untuk email tidak terdaftar, supaya keberadaan akun tidak bocor.
- AC-AK01a-4: Percobaan ke-6 dalam satu menit → 429 dengan `Retry-After` (detail di kartu AK-08).
- AC-AK01a-5: Google login dengan email staf yang sudah ada → akun ditautkan via `google_sub`. Email yang tidak dikenal tidak membuat akun staf.

**Urutan kerja.** Migrasi `users` → guard/middleware auth → handler login → middleware `role:staff` → tes.

**Tes.** Feature test untuk kelima AC.

**DoD.** Ikuti S1 §G.1.

**Tingkat risiko.** 1.

---

### Kartu AK-01b: Login pengguna via Google
**Konteks.** D2 FINAL menetapkan bahwa AI Guide wajib akun, dan Google menjadi jalur pertama.

**Batasan.**
- OAuth Google dengan scope `openid email` saja (NFR-PRIV-02).
- Simpan hanya `google_sub`, `email`, dan `email_verified_at`. Nama boleh null.
- Tautan kebijakan privasi wajib tampil di layar login (NFR-PRIV-01).
- Login pertama otomatis membuat akun dengan role `pengguna`.
- **Gap G-04 (catalog/S2 §J):** `guestKey` di skema saat ini harus dihapus sebelum kartu ini dibangun.

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| GET | `/api/v1/auth/google/start` | Tanpa login | Redirect ke Google consent (scope `openid email` saja); set cookie `state` sekali pakai |
| GET | `/api/v1/auth/google/callback` | Tanpa login (validasi `state`) | Tukar kode → find-or-create akun by `google_sub`; buat sesi; redirect ke halaman asal |

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `oauth_state_invalid` | 400 | Parameter `state` tidak cocok — tolak tanpa login |
| `google_email_unverified` | 403 | Callback dengan `email_verified=false` — akun tidak dibuat (AC-AK01b-3/AK01d-5) |

**Non-goals.** Foto profil, daftar kontak, Login with Apple.

**Acceptance criteria.**
- AC-AK01b-1: Callback sukses → akun dibuat atau ditemukan berdasarkan `google_sub`, lalu redirect ke halaman asal (AI Guide).
- AC-AK01b-2: Parameter `state` OAuth divalidasi. Jika tidak cocok → 400 dan tidak login.
- AC-AK01b-3: Email Google tidak terverifikasi → tolak dengan pesan ramah.
- AC-AK01b-4: `POST /api/v1/guide/messages` tanpa sesi → 401 (NFR-AI-13).
- AC-AK01b-5: Akun yang soft-deleted tidak bisa login lagi, kecuali lewat jalur pemulihan [Belum ditetapkan].

**Risiko.** Uji friksi lansia memakai ambang Q-59. Google OAuth membutuhkan consent screen dan verifikasi aplikasi [belum diverifikasi — cek dokumentasi Google sebelum demo].

**Tes.** Mock provider OAuth untuk callback sukses, state salah, dan email belum verifikasi.

**Tingkat risiko.** 1.

---

### Kartu AK-03: RBAC
**Konteks.** Ada 4 peran sesuai matriks di catalog S2 §E.

**Batasan.**
- Kolom `role` **TEXT** (bukan enum native — portabilitas; lihat gap G-01 catalog/S2 §J).
  Nilai valid: `admin`, `kurator`, `editor`, `pengguna`. Default `pengguna`.
  Validasi nilai via Zod di lapisan servis.
- Deny by default (NFR-SEC-08): cek peran di lapisan servis, bukan hanya di UI.
- Cek peran di server (middleware Next.js Route Handler atau lapisan servis).

**Acceptance criteria.**
- AC-AK03-1: Setiap sel matriks §E punya satu tes (✓ → 200, — → 403).
- AC-AK03-2: Perubahan peran hanya bisa dilakukan admin dan tercatat sebagai `role.changed` (dengan nilai sebelum/sesudah) di audit log (NFR-AUD-04).
- AC-AK03-3: Admin tidak bisa menurunkan perannya sendiri jika ia satu-satunya admin.
- AC-AK03-4: Rute baru tanpa policy/middleware gagal di tes (tes iterasi daftar rute).

**Open.** Q-62 (kurator dan editor digabung?). Jika digabung, cukup mengubah nilai enum dan matriks.

**Tingkat risiko.** 1.

---

### Kartu AK-09: user_ref untuk kuota AI
**Konteks.** D2 FINAL + NFR-PRIV-03: kunci kuota tidak boleh berupa ID akun atau IP mentah.

**Batasan.**
- `user_ref = hex(HMAC-SHA256(key = env.MALANG_USER_REF_KEY, msg = String(users.id)))`.
- `MALANG_USER_REF_KEY` wajib ada di env, minimal 32 byte; aplikasi gagal start bila kosong
  (NFR-SEC-07). **Gap G-05** di catalog/S2 §J: belum ada di `env.ts` — tambahkan sebelum build.
- Kuota disimpan di `ai_quota_usage` (`user_ref` CHAR(64), `date` DATE, `count` INT).
  PK: `(user_ref, date)`. Increment atomik (upsert).
  **Gap G-08:** kolom saat ini bernama `subjectKey` — harus di-rename ke `user_ref` sebelum build.
- Batas harian dari `env.AI_DAILY_QUOTA` [Belum ditetapkan; default config 20 — Asumsi, NFR-COST-01].

**Non-goals.** Kuota berbasis IP, kuota per sesi anonim.

**Acceptance criteria.**
- AC-AK09-1: Akun yang sama selalu menghasilkan `user_ref` yang sama. Akun berbeda menghasilkan nilai berbeda.
- AC-AK09-2: Pertanyaan ke-21 di hari yang sama → 429 dengan kode kuota dan `Retry-After` sampai 00:00 WIB.
- AC-AK09-3: Pada 100 request paralel, hitungan akhir tepat 100 (tidak ada race condition).
- AC-AK09-4: Grep log AI dan tabel kuota tidak menemukan `users.id`, email, maupun IP.
- AC-AK09-5: Jika `MALANG_USER_REF_KEY` tidak di-set, aplikasi gagal start, tidak diam-diam memakai default.

**Open.** Q-63 (rotasi kunci).

**Tingkat risiko.** 1.

---

## Bagian 2 — Kartu yang sebelumnya TODO-stub

> Semua kartu di bawah adalah proyeksi dari catalog/S2-akun.md (rev 0.2 §E.1–E.6; kartu AK-11 dari
> rev 0.3 §E.7).
> AC Gherkin lengkap ada di catalog. Kartu di sini: endpoint, aturan wajib, data, DoD.

---

### Kartu AK-01c: OTP Email (login pengguna, jalur kedua)
**Rilis: R0-bersyarat (Should) | Tingkat risiko: 1**

**Konteks.** Jalur login kedua untuk pengguna AI Guide, hanya bila uji K2/K3 menunjukkan pengguna sasaran tidak punya akun Google [Hipotesis, Q-59]. AK-01b (Google) harus selesai lebih dulu.

**Batasan.**
- OTP 6 digit, masa berlaku `malang.auth.otp_ttl_minutes` menit [Asumsi: 10], hash (bcrypt/Argon2) di DB.
- Hanya satu OTP aktif per email; kode lama hangus saat kode baru diterbitkan.
- Rate limit OTP terpisah dari rate limit password (AK-08).
- Penyedia email dikonfigurasi lewat env [Tidak diketahui; Q-64].
- OTP plaintext **tidak pernah** masuk log.
- Tautan kebijakan privasi wajib tampil di halaman OTP (NFR-PRIV-01).

**Non-goals.** OTP WhatsApp (K-1, R1), magic link, resend otomatis.

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | `/api/v1/auth/otp/request` | Tanpa login | Minta OTP; Idempotency-Key wajib |
| POST | `/api/v1/auth/otp/verify` | Tanpa login | Verifikasi kode; Idempotency-Key wajib |

**Request**
- `otp/request`: `{ email: string }` (email divalidasi format; maks 254 karakter [Asumsi]).
- `otp/verify`: `{ email: string, code: string (6 digit) }`.

**Response**
- `otp/request` sukses: `{ ok: true, data: { expires_at: ISO8601 } }` — 200.
- `otp/verify` sukses: `{ ok: true, data: { session_created: true } }` — 200 + Set-Cookie sesi.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `otp_invalid` | 400 | Kode salah atau sudah dipakai |
| `otp_expired` | 400 | Kode kedaluwarsa |
| `otp_rate_limit` | 429 | Terlalu banyak permintaan OTP |
| `email_blocked` | 403 | Email dalam daftar blokir operasional |

**Aturan wajib**
- NFR-SEC-05 (rate limit), NFR-SEC-07 (env key), NFR-PRIV-01 (tautan privasi),
  NFR-PRIV-11 (IP tidak disimpan mentah — hanya `ip_hash` untuk rate limit abuse).
- Domain murni: `src/modules/auth/domain/otp.ts` — tanpa import Next/Prisma.
- Antarmuka: `OtpRepository` (disuntik Prisma konkret), `EmailSender` (disuntik implementasi penyedia).

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `otp_requests` (baru) | Tulis | email_hash (hash — tidak PII langsung) | TTL exp + 1 jam |
| `users` | Baca/Tulis (buat akun baru) | email (biasa) | Hapus saat AK-10 |

**Selesai bila:** AC-AK01c-1..6 di catalog/S2-akun.md rev 0.2 §E.1 semua hijau; `otp_requests` tidak memuat email plaintext; fixture `fixtures/auth/otp/verify-cases.json` ada dan lolos.

**Jangan:** menyimpan OTP plaintext; mengirim OTP ke log (console.log, file log, monitoring); mengasumsikan penyedia email tanpa Q-64 dijawab atau mock diterima.

**Status siap:** Bersyarat (Q-64 penyedia email; Q-59 ambang friksi; AK-01b selesai; gap G-07 migrasi tabel baru selesai).

---

### Kartu AK-01d: Verifikasi Email Admin
**Rilis: R0 (Must) | Tingkat risiko: 1**

**Konteks.** Memastikan email akun staf valid sebelum akun aktif. Akun dibuat oleh admin
(bukan registrasi mandiri). Login Google untuk staf menganggap email sudah terverifikasi
bila `email_verified = true` dari Google.

**Batasan.**
- Token verifikasi: nilai acak ≥ 32 byte, hash SHA-256 di DB, masa berlaku `malang.auth.email_verify_ttl_hours` [Asumsi: 24 jam].
- Satu token aktif per akun; token lama tidak valid saat token baru diterbitkan.
- Akun belum terverifikasi tidak bisa login (dicek di lapisan servis, bukan hanya UI).
- Token plaintext **tidak pernah** disimpan di DB.

**Non-goals.** Verifikasi ulang bila email diganti (R1), verifikasi SMS.

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| GET | `/api/v1/auth/verify-email` | Tanpa login (token di query string) | Validasi token, aktifkan akun |
| POST | `/api/v1/admin/users/:id/resend-verification` | Admin | Kirim ulang token verifikasi |

**Request**
- `verify-email`: query param `?token=<token-plaintext>`.
- `resend-verification`: tidak butuh body.

**Response**
- `verify-email` sukses: redirect ke `/admin/login?verified=1`.
- `verify-email` gagal: redirect ke `/admin/login?error=<kode>`.
- `resend-verification` sukses: `{ ok: true, data: { message: "email dikirim ulang" } }`.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `token_expired` | 400 (via redirect) | Token melewati masa berlaku |
| `token_used` | 400 (via redirect) | Token sudah dipakai |
| `token_invalid` | 400 (via redirect) | Token tidak ditemukan |
| `email_unverified` | 403 | Login ditolak karena belum verifikasi |

**Aturan wajib**
- NFR-SEC-01 (hash token), NFR-AUD-03 (event `auth.email_verified` dicatat).
- Token di query string: TTL pendek + hapus segera setelah dipakai — mitigasi munculnya
  token di access log (lihat catalog/S2 §E.2 poin 6 untuk pertimbangan keamanan).
- Domain murni: `src/modules/auth/domain/email-verification.ts` — tanpa import Next/Prisma.

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `email_verification_tokens` (baru) | Tulis | Tidak langsung (user_id FK) | Hapus saat dipakai atau exp+1j |
| `users` | Baca/Tulis | email_verified_at | Tetap |

**Selesai bila:** AC-AK01d-1..6 di catalog/S2-akun.md §E.2 semua hijau; login akun unverified gagal di tes servis (bukan hanya UI); `audit_logs` memuat `auth.email_verified`.

**Jangan:** menyimpan token plaintext; mengizinkan login akun unverified meski dari `admin` guard; mengasumsikan redirect aman tanpa validasi `verified=1` parameter.

**Status siap:** Bersyarat (Q-64 penyedia email untuk pengiriman; gap G-07 migrasi tabel; AK-01a selesai).

---

### Kartu AK-06: Manajemen Sesi
**Rilis: R0 (Must) | Tingkat risiko: 1**

**Konteks.** Pengguna dan admin bisa logout, sesi kedaluwarsa otomatis, dan akun bisa mencabut
semua sesi. Implementasi bergantung Q-65 (library auth). Gunakan store server-side (tabel `sessions`)
agar bisa dicabut per-sesi — JWT stateless tidak memenuhi FR-AK06-04.

**Batasan.**
- Cookie sesi: `HttpOnly`, `Secure`, `SameSite=Lax` [Asumsi; pemilik: Hisyam].
- Token sesi = nilai acak ≥ 32 byte; disimpan di-hash (SHA-256) di tabel `sessions`.
- TTL inaktif: `malang.auth.session_idle_minutes` [Belum ditetapkan; Asumsi: 60 mnt pengguna / 30 mnt admin].
- TTL absolut: `malang.auth.session_max_days` [Belum ditetapkan; Asumsi: 7 hari].
- Perpanjangan rolling: setiap request aktif menggeser TTL inaktif.
- Event `auth.logout` dan `auth.session_revoked_all` dicatat di `audit_logs` tanpa PII.

**Non-goals.** Daftar perangkat UI (R1), notifikasi login baru (R1).

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | `/api/v1/auth/logout` | Login | Hapus sesi aktif; Idempotency-Key wajib |
| DELETE | `/api/v1/auth/sessions` | Login | Cabut semua sesi; Idempotency-Key wajib |

**Request**
- `logout`: tidak butuh body.
- `DELETE /sessions`: tidak butuh body; hanya akun sendiri.

**Response**
- Logout/cabut sukses: `{ ok: true, data: { message: "sesi dihapus" } }` + hapus cookie.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `session_expired` | 401 | Sesi kedaluwarsa karena TTL |
| `session_revoked` | 401 | Sesi dicabut oleh aksi eksplisit |
| `no_session` | 400 | Tidak ada sesi aktif saat cabut semua |

**Aturan wajib**
- NFR-SEC-02 (CSRF + cookie), NFR-SEC-03 (sesi dapat dikelola), NFR-AUD-03 (login/logout dicatat),
  NFR-PRIV-11 (IP tidak disimpan mentah — `ip_hash` nullable di `sessions`, hanya audit abuse).
- Domain murni: `src/modules/auth/domain/session.ts` — tanpa import Next/Prisma.
- **Jangan** bind ke API sesi Next.js spesifik; gunakan tabel `sessions` + cookie manual atau
  library yang bisa dilepas dari framework (portabilitas Laravel).

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `sessions` (baru) | Baca/Tulis | Tidak (token_hash, ip_hash — keduanya hash) | Hapus saat logout/dicabut/kedaluwarsa |

Portabilitas: tabel `sessions` di DB adalah pemetaan langsung ke Laravel session driver `database`.

**Selesai bila:** AC-AK06-1..6 di catalog/S2-akun.md §E.3 semua hijau; store sesi tidak menyimpan token plaintext; TTL dari konfigurasi (tidak hardcode); tes rolling TTL dan TTL absolut keduanya hijau.

**Jangan:** menyimpan token sesi plaintext; menggunakan JWT stateless sebagai pengganti (tidak bisa dicabut per-sesi); menghardcode TTL.

**Status siap:** Bersyarat (Q-65 library auth; gap G-07 migrasi tabel `sessions`; AK-01a + AK-01b selesai).

---

### Kartu AK-07: MFA TOTP Admin
**Rilis: R0 (Should) | Tingkat risiko: 1**

**Konteks.** Faktor kedua untuk akun admin. Default: Should (tidak wajib); dapat diwajibkan
melalui konfigurasi (Q-37). Pilih library TOTP dengan verifikasi ke registry npm dan packagist
sebelum menginstall — jangan mengarang nama paket.

**Batasan.**
- `mfa_secret` disimpan terenkripsi (AES-256-GCM [Asumsi; verifikasi: cek Node.js crypto + PHP OpenSSL]);
  kunci dari env `MALANG_MFA_KEY`, minimal 32 byte (gap G-06 — belum ada di `env.ts`).
  Aplikasi gagal start bila `MALANG_MFA_KEY` tidak di-set.
- 8 kode pemulihan, satu-pakai, di-hash (Argon2 atau bcrypt).
- Kode TOTP: toleransi ±1 step (±30 detik) [Asumsi]; konfigurasi `malang.auth.totp_window`.
- Kode TOTP valid tidak boleh dipakai dua kali dalam window yang sama (library harus enforce).
- Login admin: sesi tidak terbentuk sampai TOTP valid (setelah password/Google OK).

**Non-goals.** MFA untuk peran `pengguna`, WebAuthn, SMS OTP sebagai faktor kedua (R1).

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | `/api/v1/auth/mfa/setup` | Login penuh (pre-MFA) | Hasilkan rahasia + QR + backup codes |
| POST | `/api/v1/auth/mfa/confirm` | Login penuh (pre-MFA) | Konfirmasi kode pertama untuk aktivasi |
| POST | `/api/v1/auth/mfa/verify` | Pasca password/Google OK, pra-sesi aktif | Verifikasi kode TOTP saat login |
| POST | `/api/v1/auth/mfa/disable` | Admin lain atau super-admin | Nonaktifkan TOTP akun staf |

**Request**
- `mfa/confirm` + `mfa/verify`: `{ code: string (6 digit) }`.
- `mfa/disable`: `{ user_id: string }`.

**Response**
- `mfa/setup` sukses: `{ ok: true, data: { qr_data_url: string, backup_codes: string[] } }`.
  Backup codes ditampilkan sekali; plaintext tidak disimpan di server.
- `mfa/verify` sukses: `{ ok: true, data: { session_created: true } }` + Set-Cookie sesi.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `mfa_invalid` | 400 | Kode TOTP salah |
| `mfa_locked` | 429 | Terlalu banyak percobaan TOTP gagal |
| `mfa_not_enabled` | 400 | Mencoba verify/disable tapi MFA belum aktif |
| `recovery_code_invalid` | 400 | Kode pemulihan salah atau sudah dipakai |

**Aturan wajib**
- NFR-SEC-04 (TOTP Should), NFR-PRIV-07 (enkripsi data sensitif), NFR-AUD-03 (MFA events dicatat).
- Domain murni: `src/modules/auth/domain/mfa.ts` — tanpa import Next/Prisma.
- Library TOTP: **WAJIB verifikasi ke registry npm dan packagist** sebelum dipakai. Contoh kandidat
  yang perlu dicek (bukan rekomendasi): `otplib` (npm), `robthree/twofactorauth` (packagist) —
  verifikasi ketersediaan dan versi aktual.

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `users` | Baca/Tulis | mfa_secret (sensitif, terenkripsi), mfa_enabled_at | Hapus saat AK-10 |
| `mfa_backup_codes` (baru) | Tulis | Tidak (code_hash, user_id) | Hapus saat MFA dinonaktifkan atau akun dihapus |

**Selesai bila:** AC-AK07-1..6 di catalog/S2-akun.md §E.4 semua hijau; `mfa_secret` tidak pernah tersimpan plaintext; backup codes satu-pakai; `MALANG_MFA_KEY` tidak ada di repo; replay kode dalam window sama ditolak.

**Jangan:** menyimpan `mfa_secret` plaintext; menampilkan backup codes lebih dari sekali; memakai library TOTP tanpa verifikasi ke registry; menghardcode window toleransi.

**Status siap:** Bersyarat (library TOTP dipilih; `MALANG_MFA_KEY` di env; gap G-06 + G-07 selesai; AK-01a selesai).

---

### Kartu AK-08: Rate Limit Login
**Rilis: R0 (Must) | Tingkat risiko: 2**

**Konteks.** Membatasi percobaan login brute-force. Berlaku untuk semua jalur login (AK-01a,
AK-01b, AK-01c). Rate limit OTP terpisah dari rate limit password — keduanya tidak saling
mempengaruhi counter.

**Batasan.**
- Semua batas bersumber dari konfigurasi (`malang.auth.*`), tidak hardcode.
- Batas per-email: `malang.auth.login_max_attempts` percobaan dalam `malang.auth.login_window_minutes`
  menit [Belum ditetapkan; Asumsi: 5/menit; pemilik: Hisyam].
- Batas per-IP-hash: longgar untuk NAT hotel [Belum ditetapkan; Asumsi: 20/menit dari satu IP].
- Respons error anti-enumeration: pesan sama antara email tidak terdaftar dan password salah.
- Counter direset setelah login berhasil pada email tersebut.
- Penyimpanan counter: tabel `login_attempts` di DB (default portabel ke Laravel; Redis opsi R1
  bila Q-29a memastikan ketersediaan).

**Non-goals.** CAPTCHA (R1), notifikasi email saat lockout (R1), IP allowlist permanen.

**Endpoint.** Tidak ada endpoint baru. Rate limit diterapkan sebagai middleware pada endpoint
login yang ada (AK-01a, AK-01b, AK-01c).

**Header pada respons 429:**
```
Retry-After: <detik>
X-RateLimit-Limit: <batas>
X-RateLimit-Remaining: 0
X-RateLimit-Reset: <epoch>
```

**Error spesifik** (rate limit saja; login error lain di kartu masing-masing)

| Kode | HTTP | Arti |
|---|---|---|
| `login_rate_limited` | 429 | Terlalu banyak percobaan login (per-email) |
| `ip_rate_limited` | 429 | Terlalu banyak percobaan dari IP yang sama (abuse) |

**Aturan wajib**
- NFR-SEC-05 (rate limit), NFR-PRIV-11 (IP tidak disimpan mentah — hanya `ip_hash`).
- Domain murni: `src/modules/auth/domain/rate-limit.ts` — tanpa import Next/Prisma.
- Timing-safe comparison untuk anti-enumeration: `crypto.timingSafeEqual` (Node built-in).
- Port Laravel: `App\Http\Middleware\LoginRateLimiter` + Laravel built-in `RateLimiter`
  (verifikasi API sebelum pakai).

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `login_attempts` (baru) | Baca/Tulis | Tidak (email_hash, ip_hash — hash only) | TTL window + 5 menit |

**Selesai bila:** AC-AK08-1..6 di catalog/S2-akun.md §E.5 semua hijau; pesan error anti-enumeration timing sama; counter dari konfigurasi; tes isolasi counter OTP vs password hijau.

**Jangan:** menyimpan IP mentah; hardcode batas percobaan; menggunakan Redis tanpa Q-29a memastikan ketersediaannya; membiarkan timing berbeda antara email dikenal/tidak dikenal.

**Status siap:** Bersyarat (gap G-07 migrasi tabel `login_attempts`; batas konfigurasi ditetapkan; AK-01a selesai).

---

### Kartu AK-10: Hapus Akun dan Data Terkait
**Rilis: R0 (Must) | Tingkat risiko: 1**

**Konteks.** Hak subjek data (UU PDP 27/2022; verifikasi ke ahli hukum) agar pengguna bisa
menghapus akun dan seluruh PII. Proses wajib atomic. `audit_logs` tidak dihapus (I-4), tetapi
`actor` dianonimkan.

**Batasan.**
- Konfirmasi eksplisit sebelum hapus (tidak boleh satu klik).
- Akun admin terakhir tidak bisa dihapus.
- Urutan hapus wajib dijalankan dalam satu transaksi DB:
  1. Cabut semua sesi (panggil AK-06 cabut semua)
  2. Hitung `user_ref` dari `users.id` **sebelum** baris dihapus
  3. Hapus `ai_quota_usage` WHERE `user_ref = computed`
  4. Hapus `ai_conversations` + `ai_messages` terkait akun
  5. Hapus `otp_requests`, `email_verification_tokens`, `mfa_backup_codes`
  6. Nullify atau hapus baris `users` (email, google_sub, mfa_secret, name)
  7. Update `audit_logs.actor = '[deleted]'` WHERE `actor = user_id`
- Bila transaksi gagal di langkah mana pun → rollback; tidak ada perubahan parsial.
- `audit_logs` tetap ada (I-4 append-only); `actor` di-set ke string literal `'[deleted]'`.

**Non-goals.** Export data sebelum hapus (R1 — portabilitas data UU PDP), hapus akun orang
lain oleh admin (R1), pemulihan akun setelah hapus.

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| DELETE | `/api/v1/auth/account` | Login (akun sendiri) | Hapus akun dan semua data terkait; Idempotency-Key wajib |

**Request**
```json
{ "confirm": true }
```
(Opsional: `"verification": "<password atau email>"` sebagai konfirmasi tambahan [Usulan].)

**Response**
- Sukses: `{ ok: true, data: { message: "akun dihapus" } }` — 200.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `confirmation_required` | 400 | Body tidak berisi `confirm: true` |
| `last_admin` | 403 | Satu-satunya admin, tidak bisa dihapus |
| `deletion_failed` | 500 | Transaksi gagal (coba lagi dengan Idempotency-Key sama) |

**Aturan wajib**
- NFR-PRIV-08 (hapus akun memurnikan user_ref), NFR-COMP-02 (UU PDP; verifikasi ahli hukum),
  NFR-AUD-03 (event `auth.account_deleted` dicatat).
- I-4: `audit_logs` TIDAK dihapus.
- Domain murni: `src/modules/auth/domain/account-deletion.ts` — tanpa import Next/Prisma.
- Hitung `user_ref` sebelum menghapus baris `users`.

**Data — tabel yang disentuh (urutan wajib)**

| Tabel | Aksi | Field PII | Catatan |
|---|---|---|---|
| `sessions` | DELETE | Tidak | Langkah 1 |
| `ai_quota_usage` | DELETE WHERE user_ref | Tidak | Langkah 3 |
| `ai_conversations` + `ai_messages` | DELETE | Tidak (content terenkripsi) | Langkah 4 |
| `otp_requests` | DELETE WHERE email_hash | Tidak | Langkah 5 |
| `email_verification_tokens` | DELETE | Tidak | Langkah 5 |
| `mfa_backup_codes` | DELETE | Tidak | Langkah 5 |
| `users` | UPDATE nullify / DELETE | email (biasa), google_sub (biasa), mfa_secret (sensitif) | Langkah 6 |
| `audit_logs` | UPDATE actor = '[deleted]' | actor di-anonymize | Langkah 7 |

**Selesai bila:** AC-AK10-1..6 di catalog/S2-akun.md §E.6 semua hijau; `users.email` NULL setelah hapus; `ai_quota_usage` bersih; `audit_logs` tidak dihapus tetapi `actor = '[deleted]'`; rollback diuji; akun admin terakhir tidak bisa dihapus.

**Jangan:** menghapus `audit_logs` (melanggar I-4); membiarkan proses hapus non-atomic (tidak dalam satu transaksi); menghitung `user_ref` setelah baris `users` dihapus; menerima `confirm: false` sebagai konfirmasi.

**Indikator sukses:** (a) tes integrasi hapus akun lengkap lolos di CI; (b) grep pada semua tabel terkait mengembalikan 0 baris PII setelah hapus [Dapat diuji].

**Status siap:** Bersyarat (AK-06 + AK-09 selesai; Q-30 punya default atau fail-closed diterima; tes transaksi rollback bisa dijalankan).

---

---

### Kartu AK-11: Lupa Password Staf (reset via email)
**Rilis: R0 (Must) | Tingkat risiko: 1**

**Konteks.** Kartu baru sesi 2026-12-18 (catalog/S2 rev 0.3 §E.7). Sebelumnya lupa password tidak
terspec sama sekali — hanya staf yang punya password, sehingga tanpa kartu ini staf yang lupa
password terkunci tanpa jalur pemulihan mandiri. Pengguna Google-only di luar scope (tidak punya
password; jalurnya AK-01b/AK-01c).

**Batasan.**
- Permintaan reset SELALU dibalas respons generik identik (anti-enumeration; body + timing di-balance).
- Hanya akun staf (role ≠ `pengguna`) dengan `email_verified_at` terisi yang menerima email reset.
- Token: nilai acak ≥32 byte; hanya hash SHA-256 (`tokenHash`) disimpan; TTL
  `malang.auth.password_reset_ttl_minutes` [Asumsi: 60 menit]; satu token aktif per akun.
- Password baru: minimal `malang.auth.password_min_length` [Asumsi: 12]; disimpan sebagai hash argon2.
- Setelah reset sukses: SEMUA sesi akun dicabut (panggil AK-06 revoke-all); dipaksa login ulang.
- Rate limit forgot memakai counter AK-08 per-email-hash; terpisah dari counter OTP.
- Email lewat antarmuka `EmailSender` (Q-64 default mock; `nodemailer` SMTP produksi).

**Non-goals.** Reset via SMS/WhatsApp, security questions, reset untuk pengguna Google-only,
admin-triggered reset dari panel (hutang S3 Admin — diaktifkan saat guide/03-admin ada).

**Endpoint**

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | `/api/v1/auth/password/forgot` | Tanpa login | Minta tautan reset; respons selalu generik; Idempotency-Key wajib |
| POST | `/api/v1/auth/password/reset` | Tanpa login (token di body) | Set password baru; revoke semua sesi; Idempotency-Key wajib |

**Request**
- `forgot`: `{ email: string }`.
- `reset`: `{ token: string, new_password: string }`.

**Response**
- `forgot` (selalu): `{ ok: true, data: { message: "jika email terdaftar, tautan reset telah dikirim" } }` — 200.
- `reset` sukses: `{ ok: true, data: { message: "password diganti" } }` — 200.

**Error spesifik**

| Kode | HTTP | Arti |
|---|---|---|
| `reset_token_invalid` | 400 | Token tidak ditemukan |
| `reset_token_expired` | 400 | Token melewati masa berlaku |
| `reset_token_used` | 400 | Token sudah dipakai |
| `password_too_weak` | 400 | Password baru di bawah panjang minimal konfigurasi |
| `reset_rate_limited` | 429 | Terlalu banyak permintaan forgot (AK-08) |

**Aturan wajib**
- NFR-SEC-01 (hash token/password), NFR-SEC-05 (rate limit), NFR-PRIV-01 (tautan privasi di
  halaman forgot/reset), NFR-PRIV-11 (IP hanya hash), NFR-AUD-03 (`auth.password_reset_*` dicatat).
- Domain murni: `src/modules/auth/domain/password-reset.ts` — tanpa import Next/Prisma.
- Token plaintext tidak pernah masuk DB/log; token di query string memakai mitigasi TTL pendek +
  hapus setelah dipakai (pola AK-01d).

**Data**

| Tabel | Dibaca/Ditulis | Field PII | Retensi |
|---|---|---|---|
| `password_reset_tokens` (baru, model `PasswordResetToken` di core.prisma) | Tulis/Baca | Tidak langsung (user_id FK; token_hash = SHA-256) | Hapus setelah dipakai atau exp+1j [Asumsi] |
| `users` | Baca/Tulis | passwordHash (sensitif, hash), email (biasa) | Nullify saat AK-10 |

**Selesai bila:** AC-AK11-1..6 di catalog/S2-akun.md rev 0.3 §E.7 semua hijau; respons forgot identik
(body + timing) untuk email dikenal/tidak; seluruh sesi akun mati setelah reset; token plaintext
tidak pernah tersimpan; fixture `fixtures/auth/password-reset-cases.json` ada dan lolos.

**Jangan:** menyimpan token plaintext; membedakan body/timing respons forgot; mengizinkan reset
untuk pengguna Google-only; mencabut hanya cookie aktif tanpa revoke-all (FR-AK11-05).

**Status siap:** Bersyarat (AK-01a + AK-01d + AK-06 + AK-08 selesai; migrasi tabel
`password_reset_tokens` dijalankan; antarmuka `EmailSender` + mock tersedia).

---

## Konflik dan gap yang perlu ditindaklanjuti

Semua gap skema Prisma aktual vs spec kanonis dicatat di catalog/S2-akun.md rev 0.3 §J (G-01..G-09).
Prioritas patch sebelum build dimulai: G-04 (guestKey), G-01 (enum UserRole), G-02 (largeTextMode),
G-05+G-06 (kunci env HMAC/MFA), G-08 (rename subjectKey → user_ref) — semua sudah dipatch di skema
dan env.ts (2026-12-09); migrasi DB tetap belum dijalankan. Model baru `PasswordResetToken`
(AK-11) ditambahkan ke `core.prisma` pada 2026-12-18 dan ikut migrasi pertama.

Konvensi Laravel (Socialite, Fortify) di bagian 1 menunggu patch hutang dokumen terpisah
(ditulis ketika stack final ratifikasi — PANDUAN hutang spesifikasi).

## Changelog

| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.4 | 2026-12-18 | Tabel endpoint AK-01a (`/api/v1/auth/login` + error codes) dan AK-01b (`google/start`+`callback` + error codes) ditambahkan. Kartu AK-11 (lupa password staf) dari catalog/S2 rev 0.3 §E.7. Resolusi Q-65 default (sesi custom + paket terverifikasi npm 2026-12-18), default Q-64 mock `EmailSender`, default G-09 (envelope dipertahankan R0), keputusan UI tanpa halaman sign-up terpisah |
| 0.3 | 2026-12-09 | Bagian 2 diisi: AK-01c, AK-01d, AK-06, AK-07, AK-08, AK-10 dari spec S2 rev 0.2 §E. Stack MVP Next.js+Prisma ditambahkan. Konvensi kolom `role` TEXT (bukan enum native). Gap G-01..G-09 dirujuk. Q-65 dicatat. |
| 0.2 | 2026-12-05 | Bagian 1 utuh (AK-01a/b, AK-03, AK-09); bagian 2 TODO-stub |
| 0.1 | 2026-11-26 | Versi awal |
