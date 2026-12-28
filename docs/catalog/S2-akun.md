---
doc: catalog/S2-akun.md
induk: Akun dan Identitas
rev: 0.3
tanggal: 2026-12-18
status: Usulan — semua isi
sumber-dibaca: >
  prompts/S2-akun.prompt.md v0.3; dokumentasi_proyek_malang_city_v1_3.md §8F/§9/§10;
  docs/tech/audit-teknis-schema.md §A.4.1–§A.4.4, §B.5, §B.6; catalog/S1-nfr.md rev 0.1-rekon.1;
  guide/00-konvensi-api.md rev 0.3; catalog/S5-ai-guide.md rev 0.3; KATALOG_STANDAR.md v0.2;
  PANDUAN_GUIDE_DEVELOPER.md rev 0.3; MalangCity/package.json (Next.js 16.4.6, Prisma 7.10.1);
  MalangCity/prisma/schema/core.prisma; MalangCity/src/shared/lib/env.ts
kesiapan: Bersyarat (Q-37, Q-55, Q-59, Q-63 masih terbuka; Q-64 kini punya default mock EmailSender; Q-65 dijawab default sesi 2026-12-18 — lihat §B/§G rev ini)
stack-mvp: Next.js 16.4.6 + Prisma 7.10.1 + PostgreSQL
---

# S2: Akun dan Identitas — rev 0.3

> **Catatan stack (rev 0.2, 2026-12-09).**
> Sesi ini menemukan kode MVP sudah ada di `MalangCity/` (Next.js 16.4.6 + Prisma 7 + PostgreSQL),
> bertentangan dengan pernyataan PROJECT_STATE "belum ada kode". Konflik ini dicatat sebagai
> **K-baru-01** di §J. Semua spec T2 di rev ini ditulis untuk **stack MVP Next.js + aturan
> portabilitas Laravel** sesuai arahan sesi. Kode yang sudah ada yang menyimpang dari spec kanonis
> dicatat sebagai gap skema di §J dan wajib di-patch sebelum fitur S2 dibangun.

---

## A. Ringkasan dan delta dari rev 0.1

**Tidak berubah dari rev 0.1:**
- Cakupan R0: login admin (email+password, Google), login pengguna (Google dulu; OTP email Should),
  RBAC 4 peran, hapus akun, `user_ref` HMAC.
- D2 FINAL tetap berlaku: AI Guide hanya untuk pengguna SUDAH LOGIN; `user_ref` satu-satunya kunci
  kuota; `ip_hash` hanya rate-limit penyalahgunaan.
- AK-02, AK-04, AK-05 ditunda ke R1+.

**Delta rev 0.2:**
- Tambah spec T2 lengkap untuk: AK-01c (OTP email), AK-01d (verifikasi email admin), AK-06
  (manajemen sesi), AK-07 (MFA TOTP admin), AK-08 (rate limit login), AK-10 (hapus akun).
- Penyesuaian stack MVP: antarmuka repositori TypeScript murni, modul domain tanpa import Next/Prisma,
  fixture JSON portabel ke Laravel.
- Tambah §J: gap skema Prisma yang ada vs spec kanonis.
- Tambah §K: MAPPING.md ringkas per modul.
- ID baru: Q-65 (satu-satunya Q baru; Q-60..Q-64 sudah dipakai sesi sebelumnya).

**Delta rev 0.3 (sesi 2026-12-18 — keputusan best-practice atas tiga titik terbuka):**
- Kartu spec baru **AK-11: Lupa Password Staf (reset via email)** — kartu §E.7 rev ini; menutup lubang pemulihan akun staf (sebelumnya tidak terspec sama sekali). Tabel data baru `password_reset_tokens` (model Prisma `PasswordResetToken` sudah ditambahkan ke `core.prisma`; migrasi DB tetap belum dijalankan).
- **Q-65 dijawab default [Usulan; menunggu ratifikasi Hisyam]:** auth = sesi server-side custom — token acak ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hanya hash SHA-256 di tabel `sessions`; TANPA library auth framework (`next-auth`/`iron-session` tidak dipakai; JWT stateless ditolak karena FR-AK06-04). Paket pendukung terverifikasi ada di registry npm pada 2026-12-18 (versi dipin saat install): `openid-client` (OIDC Google), `argon2` (hash password/OTP/backup code), `otplib` (TOTP AK-07), `qrcode` (QR MFA), `nodemailer` (SMTP), `vitest` (test runner).
- **Q-64 diberi default mock [Usulan]:** antarmuka `EmailSender` + implementasi mock (dev/test, outbox tanpa PII) agar AK-01c/AK-01d/AK-11 bisa dibangun dan diuji tanpa menunggu penyedia email; `nodemailer` (terverifikasi) sebagai implementasi SMTP produksi saat kredensial tersedia.
- **Keputusan UI sign-up [Usulan]:** tidak ada halaman registrasi terpisah — sesuai PRD; layar `/[locale]/login` ber-copy "Masuk / Daftar" (akun pengguna lahir dari login Google/OTP pertama; akun staf dibuat admin).
- **G-09 diberi default [Usulan]:** format `{ ok, error: { code, message } }` dipertahankan sebagai konvensi proyek untuk R0; migrasi ke problem-details ditinjau saat API publik pertama.
- User story baru **US-63** (staf lupa password) → kartu AK-11; tabel endpoint AK-01a/AK-01b dilengkapi di guide/02 rev 0.4.

---

## B. Pemeriksaan bloker (langkah C, diperbarui rev 0.3)

| Q | Isi | Struktural? | Default sementara |
|---|---|---|---|
| Q-37 | Metode login admin (email+MFA dulu atau Google?) | Tidak | Email + Google; MFA Should (NFR-SEC-04) |
| Q-55 | Syarat usia 18+ dan dasar pemrosesan (ahli hukum) | Tidak (blokir peluncuran, bukan pembangunan) | Tampilkan tanggal lahir opsional; verifikasi ke ahli |
| Q-59 | Ambang friksi login (K2/K3) — KRITIS | Tidak (blokir tinjau ulang D2, bukan blokir build) | Jika >50% [Asumsi] gagal "masuk lalu bertanya" → tinjau D2 |
| Q-63 | Rotasi kunci HMAC `user_ref` | Tidak | Tidak dirotasi di R0; rotasi = R1 |
| Q-64 | Penyedia email OTP (Biru Kreatif atau lainnya) | Tidak (blokir OTP email, bukan blokir Google login) | Default [Usulan, sesi 2026-12-18]: antarmuka `EmailSender` + implementasi mock untuk dev/test (outbox tanpa PII); `nodemailer` (terverifikasi registry npm) sebagai SMTP produksi saat kredensial tersedia; Q-29 terkait |
| Q-65 | Library auth Next.js MVP: pakai `iron-session`, `next-auth`, atau custom JWT? Versi belum diverifikasi | **Struktural ringan** (berdampak pada implementasi AK-01a/b/d/06/07 tetapi dapat dibalik sebelum PR pertama) | **Dijawab default [Usulan, sesi 2026-12-18; menunggu ratifikasi Hisyam]:** sesi server-side custom — token acak ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hash SHA-256 di tabel `sessions`, TTL/rolling dari konfigurasi; tanpa library auth framework dan tanpa JWT stateless (FR-AK06-04). OAuth Google via `openid-client`; hash `argon2`; TOTP `otplib`; email `nodemailer`; test `vitest`; QR `qrcode` — seluruhnya terverifikasi ada di registry npm 2026-12-18; versi dipin dan dicek kompatibilitasnya saat install |

**Hasil:** tidak ada bloker struktural tersisa tanpa default. Pekerjaan dilanjutkan dengan semua asumsi berlabel; Q-65 dan Q-64 kini punya default terpasang yang dapat dieksekusi build.

---

## C. Katalog fitur T2 (registry lengkap rev 0.3)

| ID | Fitur | Prio R0 | NFR utama | Status kartu |
|---|---|---|---|---|
| AK-01a | Login admin (email+password, Google) | Must | SEC-01/03/05, AUD-04 | guide/02 bagian 1 ✓ |
| AK-01b | Login pengguna via Google | Must | PRIV-01/02, AI-13 | guide/02 bagian 1 ✓ |
| AK-01c | OTP email (login pengguna, jalur kedua) | Should | SEC-05, SEC-07 | spec §E rev ini → guide/02 bagian 2 |
| AK-01d | Verifikasi email admin | Must | SEC-01, AUD-03 | spec §E rev ini → guide/02 bagian 2 |
| AK-03 | RBAC 4 peran, deny-by-default | Must | SEC-08, AUD-04 | guide/02 bagian 1 ✓ |
| AK-06 | Manajemen sesi (timeout, logout, cabut semua) | Must | SEC-02/03, AUD-03 | spec §E rev ini → guide/02 bagian 2 |
| AK-07 | MFA TOTP admin | Should | SEC-04 | spec §E rev ini → guide/02 bagian 2 |
| AK-08 | Rate limit login | Must | SEC-05 | spec §E rev ini → guide/02 bagian 2 |
| AK-09 | `user_ref` HMAC untuk kuota AI | Must | PRIV-03, COST-01, SEC-07 | guide/02 bagian 1 ✓ |
| AK-10 | Hapus akun dan data terkait | Must | PRIV-08, COMP-02 | spec §E.6 rev ini → guide/02 bagian 2 |
| AK-11 | Lupa password staf (reset via email) | Must | SEC-01/05, PRIV-01, AUD-03 | spec §E.7 rev ini → guide/02 bagian 2 |

---

## D. User stories (tambahan rev 0.2)

Nomor tertinggi dari rev 0.1: US-62. Rev 0.2 tidak menambah US baru. Rev 0.3 menambah satu:
**US-63** (staf lupa password) untuk kartu AK-11. Keterlacakan:

| US | Story | Kartu |
|---|---|---|
| US-58 | Wisatawan tanpa Google login via kode email | AK-01c |
| US-56 | Admin login dengan email+password atau Google | AK-01a + AK-01d |
| US-62 | Admin dilindungi kode TOTP | AK-07 |
| US-59 | Admin hanya akses sesuai peran | AK-03 + AK-06 |
| US-60 | Kuota AI tanpa ID asli atau IP di log | AK-09 (sudah ada) |
| US-61 | Pengguna hapus akun dan data | AK-10 |
| US-63 | Staf yang lupa password memulihkan akunnya sendiri lewat tautan email | AK-11 |

---

## E. Spec T2 (rev 0.3 — 7 kartu: 6 kartu rev 0.2 + kartu baru AK-11)

---

### E.1 — AK-01c: OTP Email (login pengguna, jalur kedua) [Should, R0-bersyarat]

```
meta:
  id: AK-01c
  induk: AK-01
  jenis: Pendukung
  prio: Should (R0 bersyarat: dikerjakan hanya bila waktu cukup atau uji K2/K3
        menunjukkan pengguna sasaran tidak punya akun Google [Hipotesis, Q-59])
  rilis: R0-bersyarat
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01b (Google login primer harus selesai lebih dulu), AK-08 (rate limit OTP)
  trace:
    us: US-58
    q: Q-59, Q-64
    h: H-06 (lansia)
    risiko: friksi login K2/K3; penyedia email (Q-64)
```

**1. Masalah dan hasil**

JTBD [Hipotesis]: pengguna sasaran (lansia, wisatawan mancanegara tanpa Google) butuh jalur masuk
selain Google agar bisa memakai AI Guide. Hasil terukur: tingkat keberhasilan "masuk lalu bertanya
satu hal" di uji K2/K3 ≥ ambang Q-59 [Belum ditetapkan].

**2. Scope**

In: permintaan OTP via email, validasi kode, pembuatan/penemuan akun, rate limit OTP.
Out (R0): OTP WhatsApp (K-1, R1), magic link, resend otomatis tanpa interaksi, pengiriman SMS.
Non-goals: pendaftaran mandiri dengan nama/foto/profil.

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK01c-01 | Pengguna memasukkan email → sistem mengirim kode 6 digit OTP, masa berlaku 10 menit [Asumsi; validasi: bandingkan dengan praktik umum; pemilik: Hisyam] | Must | Tes: OTP tersimpan (hash), waktu kedaluwarsa, email terkirim ke mock |
| FR-AK01c-02 | Kode valid + belum kedaluwarsa → akun dibuat (login pertama) atau ditemukan, sesi dibuat | Must | Tes: akun baru vs akun lama dengan email sama |
| FR-AK01c-03 | Kode salah, kedaluwarsa, atau sudah dipakai → error spesifik; percobaan ke-6 pada email+IP dalam 15 menit [Asumsi] → 429 | Must | Tes: kasus masing-masing; tes race condition (2 kode bersamaan) |
| FR-AK01c-04 | OTP di-hash (bcrypt atau argon2) di DB; plaintext tidak disimpan | Must | Inspeksi skema + tes |
| FR-AK01c-05 | Hanya satu OTP aktif per email; kode lama tidak valid ketika kode baru diterbitkan | Must | Tes: minta dua OTP berturut-turut → kode pertama ditolak |
| FR-AK01c-06 | Tautan kebijakan privasi tampil di halaman OTP (NFR-PRIV-01) | Must | Uji UI |
| FR-AK01c-07 | Penyedia email dikonfigurasi lewat env; tidak hardcode (NFR-COST-04 polanya) | Must | Inspeksi konfigurasi |

**4. Aturan bisnis**

- OTP plaintext tidak pernah masuk log.
- Email pengguna adalah PII biasa; tidak masuk log AI (NFR-PRIV-11).
- Rate limit OTP terpisah dari rate limit login password (AK-08); keduanya kumulatif per IP.
- Masa berlaku OTP dan batas percobaan bersumber dari konfigurasi (`malang.auth.otp_ttl_minutes`,
  `malang.auth.otp_max_attempts`), bukan hardcode [Asumsi; pemilik: Hisyam].

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK01c-1 (sukses)
Given pengguna memasukkan email terdaftar atau baru
When sistem mengirim OTP dan pengguna memasukkan kode yang benar dalam 10 menit
Then sesi aktif terbentuk dan pengguna diarahkan ke halaman asal

# AC-AK01c-2 (gagal — kode salah)
Given pengguna memasukkan OTP yang salah
When dicoba kurang dari batas percobaan
Then tampil pesan "kode tidak valid, N percobaan tersisa" tanpa menyebut apakah
     email terdaftar atau tidak

# AC-AK01c-3 (gagal — kedaluwarsa)
Given OTP sudah melewati masa berlaku
When pengguna memasukkan kode tersebut
Then ditolak dengan pesan "kode kedaluwarsa, minta kode baru"

# AC-AK01c-4 (batas/kosong — rate limit OTP)
Given alamat email+IP telah membuat 5 permintaan OTP dalam 15 menit
When permintaan ke-6 dikirim
Then 429 + Retry-After dikembalikan; tidak ada email OTP terkirim

# AC-AK01c-5 (penyalahgunaan — OTP sudah dipakai)
Given kode OTP yang valid sudah dipakai satu kali
When kode yang sama dikirim ulang
Then ditolak dengan pesan "kode sudah dipakai"

# AC-AK01c-6 (aksesibilitas)
Given halaman permintaan OTP
When dibuka tanpa JavaScript (atau screen reader di-simulasikan)
Then semua field input dan tombol dapat diakses dengan label yang tepat (WCAG 2.2 AA)
```

**6. Antarmuka (Usulan)**

Rute Next.js (App Router):
- `POST /api/v1/auth/otp/request` — terima `{ email }`, kirim OTP, kembalikan `{ ok, expires_at }`.
  Idempotency-Key wajib (KV-05).
- `POST /api/v1/auth/otp/verify` — terima `{ email, code }`, kembalikan `{ ok, session_created }`.
  Idempotency-Key wajib (KV-05).

Error spesifik (di luar KV-03):

| Kode | Arti |
|---|---|
| `otp_invalid` | Kode salah atau sudah dipakai |
| `otp_expired` | Kode kedaluwarsa |
| `otp_rate_limit` | Terlalu banyak permintaan OTP (429) |
| `email_blocked` | Email masuk daftar blokir operasional |

**7. Data**

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `otp_requests` (baru) | `email_hash` CHAR(64) | TEXT | Tidak (hash SHA-256 email [Asumsi]) | Hapus setelah masa berlaku + 1 jam [Asumsi; pemilik: Hisyam] |
| `otp_requests` | `code_hash` | TEXT | Tidak | Sama |
| `otp_requests` | `expires_at` | TIMESTAMPTZ | Tidak | Sama |
| `otp_requests` | `used_at` | TIMESTAMPTZ nullable | Tidak | Sama |
| `otp_requests` | `attempts` | INT | Tidak | Sama |
| `users` | `email` UNIQUE | TEXT | Biasa | Hapus saat hapus akun (AK-10) |

Catatan portabilitas: `otp_requests` bukan tabel permanen; bisa diimplementasi sebagai tabel DB atau
Redis dengan TTL. Untuk portabilitas Laravel, gunakan tabel DB (lebih mudah dimigrasi). Redis/cache
adalah optimisasi R1.

**8. NFR**

NFR-SEC-05 (rate limit), NFR-SEC-07 (kunci env), NFR-PRIV-01 (tautan privasi), NFR-PRIV-11
(IP tidak disimpan), NFR-DATA-03 (data uji tidak masuk produksi).

**9. Uji**

```
Unit: computeOtpHash(plaintext) → hash deterministik; verifyOtp(hash, plain, expiry) → true/false
Unit: isOtpExpired(expires_at, now) — fixture JSON portabel ke PHP
Integrasi: POST /api/v1/auth/otp/request → email terkirim ke mock, baris otp_requests terbentuk
Integrasi: POST /api/v1/auth/otp/verify (valid) → sesi terbentuk, akun dibuat
Integrasi: POST /api/v1/auth/otp/verify (kadaluarsa) → otp_expired
Integrasi: 6 permintaan OTP dari IP sama dalam 15 menit → 429
Fixture JSON (portabel): fixtures/otp/verify-cases.json
  - { input: { email_hash, code, expires_at_offset_min: 9 }, expected: "valid" }
  - { input: { …, expires_at_offset_min: -1 }, expected: "expired" }
  - { input: { …, used_at: "set" }, expected: "used" }
```

DATA CONTOH: `email = "test-otp@example.com"` (hanya di lingkungan test, `is_dummy = true`).

**10. Event analitik (tanpa PII)**

```
otp_requested: { locale, is_new_user: bool, source: "web" }
otp_verified:  { locale, is_new_user: bool, latency_ms }
otp_failed:    { reason: "invalid"|"expired"|"used", attempt_count }
```

**11. Catatan untuk agent**

- Modul domain `src/modules/auth/domain/otp.ts` — TANPA import Next/Prisma. Prisma/DB disuntik
  lewat antarmuka `OtpRepository`.
- Penyedia email disuntik lewat antarmuka `EmailSender`; implementasi konkreat di
  `src/modules/auth/infra/resend-email-sender.ts` (atau penyedia lain; penyedia [Tidak diketahui;
  Q-64]). Nama paket penyedia HARUS diverifikasi ke registry npm sebelum dipakai.
- Jangan menyimpan plaintext OTP di DB atau log dalam kondisi apa pun.
- Rate limit OTP: gunakan tabel `otp_requests` (hitung baris per email_hash + ip_hash dalam window);
  `ip_hash` di sini adalah penjaga penyalahgunaan (abuse protection), bukan kuota (NFR-PRIV-03).
- Port Laravel: `App\Services\OtpService`, `App\Mail\OtpMail`, fixture `tests/Unit/OtpTest.php`
  memakai fixture JSON yang sama.

**12. DoR dan DoD**

DoR: ☐ Q-64 (penyedia email) dijawab atau mock diterima sebagai default uji; ☐ env `MALANG_OTP_TTL_MINUTES` dan `MALANG_OTP_MAX_ATTEMPTS` didefinisikan; ☐ skema `otp_requests` di Prisma; ☐ antarmuka `OtpRepository` dan `EmailSender` tertulis; ☐ fixture verify-cases.json ada; ☐ AK-01b selesai.

DoD: semua AC hijau; fixture portabel lolos di test runner; `otp_requests` tidak memuat email plaintext; log tidak memuat OTP; audit: `auth.otp_requested` dan `auth.otp_verified` tercatat.

**13. Open question baru**

(Lihat §G rev ini — Q-65 tentang library auth.)

---

### E.2 — AK-01d: Verifikasi Email Admin [Must, R0]

```
meta:
  id: AK-01d
  induk: AK-01
  jenis: Pendukung
  prio: Must
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01a (login admin harus ada)
  trace:
    us: US-56
    q: Q-37, Q-64
    h: —
    risiko: email tidak sampai; Google login bypass verifikasi (perlu dipastikan)
```

**1. Masalah dan hasil**

JTBD: memastikan alamat email akun staf valid sebelum akun aktif, agar komunikasi operasional
(reset password, notifikasi audit) dapat diandalkan. Hasil: 0 akun staf aktif dengan
`email_verified_at = NULL` [Dapat diuji].

**2. Scope**

In: pengiriman email verifikasi saat akun staf dibuat, validasi token, aktivasi akun.
Out (R0): verifikasi ulang email bila email diganti (R1), verifikasi via SMS/WhatsApp.
Non-goals: email marketing.

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK01d-01 | Saat admin membuat akun staf baru, sistem mengirim email verifikasi dengan token sekali pakai (masa berlaku 24 jam [Asumsi; pemilik: Hisyam]) | Must | Tes: token terbentuk, email terkirim ke mock |
| FR-AK01d-02 | Klik tautan → `email_verified_at` diisi, akun aktif; token tidak bisa dipakai lagi | Must | Tes: klik sekali berhasil, klik kedua gagal |
| FR-AK01d-03 | Akun belum terverifikasi tidak bisa login (ditolak di lapisan servis, bukan hanya UI) | Must | Tes: login dengan akun unverified → 403 `email_unverified` |
| FR-AK01d-04 | Admin bisa mengirim ulang email verifikasi (tombol di panel admin) | Should | Tes: kirim ulang → token baru, token lama tidak valid |
| FR-AK01d-05 | Token verifikasi di-hash di DB; plaintext tidak disimpan | Must | Inspeksi skema |
| FR-AK01d-06 | Login Google untuk staf menganggap email sudah terverifikasi bila `email_verified = true` dari Google (tidak perlu email verifikasi terpisah) | Must | Tes: Google callback dengan email_verified=false → tolak |

**4. Aturan bisnis**

- Akun dibuat admin, bukan registrasi mandiri (dari rev 0.1).
- Token sekali pakai: satu token aktif per akun; token lama tidak valid saat token baru diterbitkan.
- Retensi token: hapus setelah dipakai atau kedaluwarsa + 1 jam [Asumsi; pemilik: Hisyam].

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK01d-1 (sukses)
Given admin membuat akun staf baru
When sistem mengirim email verifikasi dan staf mengklik tautan
Then email_verified_at terisi dan staf bisa login

# AC-AK01d-2 (gagal — akun belum verifikasi)
Given akun staf belum mengklik tautan verifikasi
When staf mencoba login
Then 403 dengan kode error email_unverified dan instruksi cek email

# AC-AK01d-3 (gagal — token kedaluwarsa)
Given token verifikasi sudah melewati 24 jam
When staf mengklik tautan
Then ditolak dengan pesan "tautan kedaluwarsa, minta kirim ulang"

# AC-AK01d-4 (batas — token dipakai dua kali)
Given token verifikasi sudah dipakai
When staf mengklik tautan yang sama
Then ditolak (token_used); tidak ada perubahan pada email_verified_at

# AC-AK01d-5 (penyalahgunaan — login Google email belum terverifikasi Google)
Given akun Google baru dengan email_verified=false pada callback
When sistem menerima callback OAuth
Then akun tidak dibuat dan sesi tidak terbentuk (sama dengan AC-AK01b-3)

# AC-AK01d-6 (aksesibilitas)
Given halaman konfirmasi verifikasi
When dibuka di screen reader
Then pesan sukses atau gagal dibacakan dengan benar (WCAG 2.2 AA)
```

**6. Antarmuka (Usulan)**

- `GET /api/v1/auth/verify-email?token=<token>` — validasi token, aktifkan akun.
  Redirect ke `/admin/login?verified=1` (sukses) atau `/admin/login?error=token_expired` (gagal).
- Token di query string [Asumsi; bukan di fragment karena divalidasi server-side; implikasi
  keamanan: token muncul di access log — mitigasi: TTL pendek + hapus segera setelah dipakai;
  bandingkan dengan §7 butir 1 konvensi API untuk change-requests].

Error spesifik:

| Kode | Arti |
|---|---|
| `token_expired` | Token melewati masa berlaku |
| `token_used` | Token sudah dipakai |
| `token_invalid` | Token tidak ditemukan |
| `email_unverified` | Login ditolak karena belum verifikasi (login endpoint) |

**7. Data**

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `email_verification_tokens` (baru) | `user_id` FK | UUID/CUID | Tidak langsung | Hapus setelah dipakai atau exp+1j |
| `email_verification_tokens` | `token_hash` CHAR(64) | TEXT | Tidak | Sama |
| `email_verification_tokens` | `expires_at` | TIMESTAMPTZ | Tidak | Sama |
| `email_verification_tokens` | `used_at` | TIMESTAMPTZ nullable | Tidak | Sama |
| `users` | `email_verified_at` | TIMESTAMPTZ nullable | Tidak | Tetap |

**8. NFR**

NFR-SEC-01 (hash password/token), NFR-AUD-03 (event login dicatat), NFR-PRIV-11 (IP tidak
disimpan), NFR-DATA-03 (data uji tidak masuk produksi).

**9. Uji**

```
Unit: generateVerificationToken() → token unik per panggilan
Unit: isTokenValid(token_hash, expires_at, used_at, now) → bool — fixture JSON portabel
Integrasi: POST /api/v1/users (admin buat staf baru) → email terkirim ke mock
Integrasi: GET /api/v1/auth/verify-email?token=valid → email_verified_at terisi
Integrasi: GET dengan token kedaluwarsa → 302 ke error page
Integrasi: login akun unverified → 403 email_unverified
Fixture JSON (portabel): fixtures/auth/verify-email-cases.json
```

**10. Event analitik**

```
email_verification_sent:    { is_resend: bool }
email_verification_success: { latency_from_send_ms }
email_verification_expired: { hours_since_send }
```

**11. Catatan untuk agent**

- Domain murni: `src/modules/auth/domain/email-verification.ts` tanpa import Next/Prisma.
- Jangan menyimpan token plaintext. Hash dengan SHA-256 [Asumsi; verifikasi: bcrypt tidak cocok
  untuk token acak; SHA-256 cukup bila token panjang ≥ 32 byte acak; pemilik: Hisyam].
- Port Laravel: `App\Notifications\VerifyEmail`, `App\Actions\VerifyEmailToken`; fixture sama.

**12. DoR dan DoD**

DoR: ☐ AK-01a selesai; ☐ skema `email_verification_tokens` di Prisma; ☐ penyedia email diketahui (Q-64) atau mock diterima; ☐ fixture verify-email-cases.json ada.

DoD: semua AC hijau; `email_verification_tokens` tidak memuat plaintext; login akun unverified gagal di tes servis (bukan hanya UI); `audit_logs` memuat `auth.email_verified`.

**13. Open question**

Q-65 (library auth — lihat §G).

---

### E.3 — AK-06: Manajemen Sesi [Must, R0]

```
meta:
  id: AK-06
  induk: AK
  jenis: Pendukung
  prio: Must
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01a, AK-01b (sesi dibuat oleh login)
  trace:
    us: US-59
    q: Q-37, Q-65
    h: —
    risiko: TTL sesi; perangkat banyak (hotel); browser tanpa JavaScript
```

**1. Masalah dan hasil**

JTBD: pengguna dan admin bisa mengendalikan sesi aktif — logout, timeout otomatis, dan cabut
semua sesi dari perangkat yang hilang. Hasil: 0 sesi aktif tersisa setelah logout eksplisit
[Dapat diuji di DB / store sesi].

**2. Scope**

In: logout, timeout inaktif, cabut semua sesi (AK-06), daftar sesi aktif (Usulan).
Out (R0): notifikasi login baru via email/push (R1), pembatasan per-perangkat (R1).
Non-goals: transfer sesi antar perangkat.

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK06-01 | Logout eksplisit menghapus token sesi dari store; cookie sesi tidak valid setelahnya | Must | Tes: request dengan cookie lama setelah logout → 401 |
| FR-AK06-02 | TTL inaktif: sesi kedaluwarsa setelah `malang.auth.session_idle_minutes` menit tidak aktif [Belum ditetapkan; Asumsi: 60 menit untuk pengguna, 30 menit untuk admin; pemilik: Hisyam] | Must | Tes: request setelah TTL → 401 session_expired |
| FR-AK06-03 | TTL absolut: sesi kedaluwarsa setelah `malang.auth.session_max_days` hari [Belum ditetapkan; Asumsi: 7 hari; pemilik: Hisyam] | Should | Tes: tanggal dibuat-maju → 401 |
| FR-AK06-04 | "Cabut semua sesi" menginvalidasi seluruh sesi aktif akun (semua perangkat) | Must | Tes: 2 sesi dibuat, cabut semua → keduanya 401 |
| FR-AK06-05 | Sesi diidentifikasi dengan token acak (bukan ID akun) di cookie; `HttpOnly`, `Secure`, `SameSite=Lax` [Asumsi; pemilik: Hisyam] | Must | Inspeksi header Set-Cookie |
| FR-AK06-06 | Perpanjangan sesi (rolling): setiap request aktif menggeser TTL inaktif | Should | Tes: request tiap 10 menit selama 90 menit → sesi tetap aktif |

**4. Aturan bisnis**

- Token sesi = nilai acak (≥ 32 byte), disimpan di-hash (SHA-256) di tabel `sessions` atau store
  lainnya [Asumsi; pemilik: Hisyam; verifikasi: bergantung Q-65 — library auth mungkin menangani ini].
- Sesi tidak disimpan di JWT stateless (tidak bisa dicabut per-sesi); store server-side wajib.
- Event `auth.logout` dan `auth.session_revoked_all` dicatat di `audit_logs` tanpa PII (NFR-AUD-03).
- TTL dibaca dari konfigurasi, tidak hardcode.

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK06-1 (sukses — logout)
Given pengguna memiliki sesi aktif
When POST /api/v1/auth/logout dipanggil
Then cookie sesi tidak valid, permintaan berikutnya dengan cookie lama → 401
And audit_logs memuat auth.logout

# AC-AK06-2 (gagal — sesi kedaluwarsa karena inaktif)
Given sesi tidak dipakai selama TTL inaktif
When pengguna mengirim request
Then 401 dengan kode session_expired

# AC-AK06-3 (gagal — sesi dicabut)
Given admin mencabut semua sesi akun
When perangkat lain mencoba request
Then 401 dengan kode session_revoked

# AC-AK06-4 (batas — TTL absolut)
Given sesi berumur lebih dari session_max_days
When request dikirim
Then 401 session_expired meski ada aktivitas

# AC-AK06-5 (penyalahgunaan — replay token)
Given token sesi bocor dan dipakai di perangkat lain setelah logout
When request dikirim dengan token yang sudah di-logout
Then 401; tidak ada eskalasi hak akses

# AC-AK06-6 (aksesibilitas)
Given halaman yang membutuhkan login, sesi expired
When pengguna diarahkan ke login
Then redirect ke login dengan pesan "sesi berakhir" yang dapat dibaca screen reader
```

**6. Antarmuka (Usulan)**

- `POST /api/v1/auth/logout` — hapus sesi aktif; tidak butuh body.
- `DELETE /api/v1/auth/sessions` — cabut semua sesi (harus login; Idempotency-Key wajib).
- `GET /api/v1/auth/sessions` — daftar sesi aktif (Usulan R0-bersyarat; bila waktu cukup).

Error spesifik:

| Kode | Arti |
|---|---|
| `session_expired` | Sesi kedaluwarsa karena TTL |
| `session_revoked` | Sesi dicabut oleh aksi eksplisit |
| `no_session` | Tidak ada sesi aktif (cabut semua dipanggil tanpa sesi) |

**7. Data**

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `sessions` (baru) | `token_hash` CHAR(64) | TEXT | Tidak | Hapus saat logout/dicabut/kedaluwarsa |
| `sessions` | `user_id` FK | CUID | Tidak langsung | Sama |
| `sessions` | `created_at`, `last_active_at`, `expires_at` | TIMESTAMPTZ | Tidak | Sama |
| `sessions` | `ip_hash` CHAR(64) nullable | TEXT | Tidak (hash; abuse only) | Sama |
| `sessions` | `user_agent_hash` CHAR(64) nullable | TEXT | Tidak (hash) | Sama |

Catatan: `ip_hash` dan `user_agent_hash` hanya untuk audit abuse (NFR-PRIV-03). Tidak disajikan
ke UI atau masuk `user_ref` / kuota.

Portabilitas: gunakan tabel `sessions` di DB untuk kemudahan porting ke Laravel (Laravel Session
driver `database` memakai tabel serupa). Hindari driver sesi yang hanya tersedia di ekosistem Node.

**8. NFR**

NFR-SEC-02 (CSRF + cookie), NFR-SEC-03 (sesi dapat dikelola), NFR-AUD-03 (login/logout/hapus
dicatat), NFR-PRIV-11 (IP tidak disimpan mentah).

**9. Uji**

```
Unit: isSessionValid(expires_at, last_active_at, idle_ttl, abs_ttl, now) → bool — fixture JSON
Unit: rotateSessionToken() → token baru ≠ token lama
Integrasi: logout → cookie tidak valid pada request berikutnya
Integrasi: idle TTL habis → 401
Integrasi: cabut semua → 2 sesi keduanya 401
Integrasi: FR-AK06-05 — header Set-Cookie diperiksa
Fixture JSON (portabel): fixtures/auth/session-cases.json
  - { created_at_offset: 0, last_active_offset: -61, idle_ttl: 60 } → expired
  - { created_at_offset: -8*24*60, abs_ttl: 7*24*60 } → expired
```

**10. Event analitik**

```
session_created:          { login_method: "google"|"email"|"password", role }
session_expired:          { reason: "idle"|"absolute", role }
session_revoked_all:      { session_count }
```

**11. Catatan untuk agent**

- Domain murni: `src/modules/auth/domain/session.ts` tanpa import Next/Prisma.
- Implementasi konkret bergantung Q-65 (library auth). Jangan binding ke API sesi Next.js spesifik
  karena tidak portabel ke Laravel. Gunakan tabel `sessions` + cookie manual atau library yang bisa
  dipisah dari framework.
- Port Laravel: `App\Http\Middleware\EnsureSessionValid`, driver session `database`.

**12. DoR dan DoD**

DoR: ☐ Q-65 dijawab atau default ditetapkan; ☐ skema `sessions` di Prisma; ☐ TTL dikonfigurasi
di env/config; ☐ AK-01a + AK-01b selesai.

DoD: semua AC hijau; store sesi tidak menyimpan token plaintext; `audit_logs` memuat logout
dan revoke; TTL dibaca dari konfigurasi (bukan hardcode); tes FR-AK06-04 (TTL absolut) hijau.

---

### E.4 — AK-07: MFA TOTP Admin [Should, R0]

```
meta:
  id: AK-07
  induk: AK
  jenis: Pendukung
  prio: Should
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01a, AK-01d (login admin harus selesai)
  trace:
    us: US-62
    q: Q-37, Q-55
    h: —
    risiko: kehilangan perangkat TOTP; tim kecil — prosedur pemulihan wajib ada
```

**1. Masalah dan hasil**

JTBD: akun admin dilindungi faktor kedua sehingga pencurian password saja tidak cukup untuk
mengambil alih akun. Hasil: 0 akun admin aktif tanpa MFA setelah setup wajib [Dapat diuji,
bila MFA diwajibkan — default: Should/tidak wajib; Q-37].

**2. Scope**

In: setup TOTP (QR code, rahasia tersimpan terenkripsi), verifikasi TOTP saat login, kode
pemulihan (backup codes), nonaktifkan TOTP oleh admin lain.
Out (R0): push notification, SMS OTP sebagai faktor kedua, WebAuthn/hardware key (R1).
Non-goals: MFA untuk peran `pengguna`.

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK07-01 | Admin bisa mengaktifkan TOTP: sistem menghasilkan rahasia TOTP, tampilkan QR, admin memasukkan kode pertama untuk konfirmasi | Must | Tes: QR valid di TOTP app (uji manual pre-demo) |
| FR-AK07-02 | Rahasia TOTP disimpan terenkripsi di DB (kolom `mfa_secret`; kunci enkripsi dari env) | Must | Inspeksi kolom: plaintext tidak tersimpan |
| FR-AK07-03 | Login admin dengan TOTP aktif: setelah password/Google berhasil, minta kode TOTP; sesi tidak terbentuk sampai TOTP valid | Must | Tes: skip langkah TOTP → tidak ada sesi |
| FR-AK07-04 | Kode TOTP salah 5 kali berturut-turut → akun dikunci sementara `malang.auth.mfa_lockout_minutes` menit [Belum ditetapkan; Asumsi: 15 menit; pemilik: Hisyam] | Should | Tes: 5 percobaan gagal → 429 |
| FR-AK07-05 | Sediakan kode pemulihan (8 kode, satu pakai; hashed) saat setup | Must | Tes: kode pemulihan valid → bypass TOTP, kode dipakai tidak valid lagi |
| FR-AK07-06 | Admin dengan akses lain bisa menonaktifkan TOTP akun staf (untuk pemulihan); tercatat di audit | Should | Tes: nonaktifkan TOTP → login tanpa TOTP berhasil; `mfa.disabled` di audit log |
| FR-AK07-07 | Konfigurasi window toleransi TOTP dari env (`malang.auth.totp_window`; default 1 step = ±30 detik [Asumsi]) | Must | Inspeksi konfigurasi |

**4. Aturan bisnis**

- `mfa_secret` terenkripsi; kunci enkripsi di env `MALANG_MFA_KEY`, minimal 32 byte (NFR-SEC-07
  polanya). Aplikasi gagal start bila kunci kosong.
- Kode pemulihan di-hash (bcrypt atau Argon2); plaintext hanya tampil sekali saat setup.
- Library TOTP: belum diverifikasi; **harus dicek ke registry npm/packagist sebelum dipakai**.
  Contoh kandidat Node: `otplib` (belum diverifikasi versi). Contoh PHP: `robthree/twofactorauth`
  (belum diverifikasi). Jangan mengarang nama paket.
- TOTP kompatibel RFC 6238 [belum diverifikasi nomor RFC; verifikasi ke sumber resmi].

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK07-1 (sukses — setup dan login)
Given admin mengaktifkan TOTP dan memasukkan kode konfirmasi pertama
When admin login berikutnya memasukkan kode TOTP yang valid
Then sesi admin terbentuk dan audit_logs memuat auth.mfa_success

# AC-AK07-2 (gagal — kode TOTP salah)
Given admin mencoba login dengan kode TOTP salah
When dicoba 1–4 kali
Then sesi tidak terbentuk; pesan "kode tidak valid, N percobaan tersisa"

# AC-AK07-3 (gagal — dikunci setelah batas percobaan)
Given admin gagal TOTP sebanyak batas maksimum
Then 429 + Retry-After; audit_logs memuat auth.mfa_locked

# AC-AK07-4 (batas — kode pemulihan)
Given admin kehilangan perangkat TOTP
When admin memasukkan kode pemulihan yang valid
Then sesi terbentuk; kode pemulihan yang dipakai tidak valid lagi
And audit_logs memuat auth.recovery_code_used

# AC-AK07-5 (penyalahgunaan — replay kode TOTP)
Given kode TOTP valid sudah dipakai dalam window waktu
When kode sama dicoba lagi dalam window yang sama
Then ditolak (TOTP library harus enforce one-use per window)

# AC-AK07-6 (aksesibilitas)
Given halaman input kode TOTP
When dibuka tanpa CSS atau screen reader
Then field input berlabel "Kode autentikator" dan tombol submit dapat diakses (WCAG 2.2 AA)
```

**6. Antarmuka (Usulan)**

- `POST /api/v1/auth/mfa/setup` — hasilkan rahasia + QR; kembalikan `{ qr_data_url, backup_codes }`.
  Hanya bisa dipanggil dengan sesi login penuh (pre-MFA step).
- `POST /api/v1/auth/mfa/confirm` — konfirmasi kode pertama untuk aktivasi.
- `POST /api/v1/auth/mfa/verify` — verifikasi kode saat login (dipanggil setelah password/Google OK,
  sebelum sesi aktif).
- `POST /api/v1/auth/mfa/disable` — nonaktifkan TOTP; hanya admin lain atau super-admin.

**7. Data**

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `users` | `mfa_secret` | TEXT (terenkripsi) nullable | Sensitif | Hapus saat hapus akun (AK-10) |
| `users` | `mfa_enabled_at` | TIMESTAMPTZ nullable | Tidak | Tetap |
| `mfa_backup_codes` (baru) | `user_id` FK, `code_hash`, `used_at` nullable | — | Tidak | Hapus saat MFA dinonaktifkan atau akun dihapus |

**8. NFR**

NFR-SEC-04 (TOTP Should), NFR-SEC-07 (kunci env), NFR-PRIV-07 (enkripsi data sensitif),
NFR-AUD-03 (login/logout dicatat), NFR-AUD-04 (perubahan peran/MFA dicatat).

**9. Uji**

```
Unit: generateTotpSecret() → panjang ≥ 20 byte
Unit: verifyTotp(secret, code, window) → true/false — fixture JSON portabel
Unit: hashBackupCode(plaintext) → hash; verifyBackupCode(hash, plain) → bool
Integrasi: setup + konfirmasi → mfa_enabled_at terisi
Integrasi: login tanpa TOTP setelah MFA aktif → sesi tidak terbentuk
Integrasi: kode pemulihan dipakai → sesi terbentuk, kode tidak valid lagi
Integrasi: 5 percobaan gagal → 429
Fixture JSON (portabel): fixtures/auth/totp-cases.json
  - { secret, code_offset_step: 0 } → valid
  - { secret, code_offset_step: 2 } → invalid (di luar window)
```

DATA CONTOH: rahasia TOTP dari `TEST_MFA_SECRET` env di lingkungan test saja.

**10. Event analitik**

```
mfa_enabled:         { role }
mfa_disabled:        { by_self: bool, role }
mfa_login_success:   { method: "totp"|"recovery" }
mfa_login_failed:    { attempt_count }
```

**11. Catatan untuk agent**

- Domain murni: `src/modules/auth/domain/mfa.ts` tanpa import Next/Prisma.
- Enkripsi `mfa_secret`: gunakan AES-256-GCM atau algoritma yang didukung kedua stack
  [Asumsi; verifikasi: cek Node.js `crypto` built-in dan PHP OpenSSL; pemilik: Hisyam].
  Kunci dari env `MALANG_MFA_KEY`.
- Library TOTP HARUS diverifikasi ke registry (npm dan packagist) sebelum dipakai — jangan
  mengarang nama paket.
- Port Laravel: `App\Services\MfaService`, fixture `tests/Unit/MfaTest.php` memakai fixture JSON
  yang sama.

**12. DoR dan DoD**

DoR: ☐ Library TOTP dipilih dan diverifikasi ke registry; ☐ env `MALANG_MFA_KEY` didefinisikan;
☐ skema `mfa_backup_codes` di Prisma; ☐ AK-01a selesai.

DoD: semua AC hijau; `mfa_secret` tidak pernah tersimpan plaintext; backup codes satu-pakai;
kunci TOTP tidak ada di repo; tes replay kode dalam window sama gagal.

---

### E.5 — AK-08: Rate Limit Login [Must, R0]

```
meta:
  id: AK-08
  induk: AK
  jenis: Pendukung
  prio: Must
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01a, AK-01b, AK-01c
  trace:
    us: US-56, US-57, US-58
    q: —
    h: —
    risiko: NAT hotel (banyak IP sama); lockout pengguna sah
```

**1. Masalah dan hasil**

JTBD: membatasi percobaan login brute-force tanpa mengunci pengguna sah secara berlebihan.
Hasil: 0 akun dikompromis via brute-force yang berhasil melewati batas percobaan [Dapat diuji
dengan set uji].

**2. Scope**

In: rate limit per-email (semua jalur login), rate limit per-IP-hash (abuse protection), lockout
sementara, respons 429 + Retry-After.
Out (R0): CAPTCHA, notifikasi email saat lockout (R1), IP allowlist permanen.
Non-goals: proteksi DDoS jaringan (infrastruktur).

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK08-01 | Percobaan login gagal ke-6 dalam 1 menit [Asumsi; pemilik: Hisyam] pada email yang sama → 429 + Retry-After 60 detik [Asumsi] | Must | Tes: 6 percobaan → 429 |
| FR-AK08-02 | Percobaan dari IP-hash yang sama > `malang.auth.ip_rate_limit` dalam `malang.auth.ip_rate_window` → 429 (abuse; longgar untuk NAT hotel) [Belum ditetapkan; Asumsi: 20/menit dari satu IP; pemilik: Hisyam] | Should | Tes: 21 percobaan dari IP sama → 429 |
| FR-AK08-03 | Respons untuk email tidak terdaftar sama dengan email terdaftar dengan password salah (pesan sama, timing sama — anti-enumeration) | Must | Tes: timing assertion (error ≤ 50ms selisih [Asumsi]) |
| FR-AK08-04 | Semua batas dibaca dari konfigurasi (`malang.auth.*`), tidak hardcode | Must | Inspeksi konfigurasi |
| FR-AK08-05 | Counter login gagal direset setelah login berhasil pada email tersebut | Should | Tes: 5 gagal → berhasil → percobaan baru tidak langsung 429 |
| FR-AK08-06 | Rate limit OTP terpisah dari rate limit password (tidak saling mempengaruhi) | Must | Tes: 6 OTP gagal tidak mengunci login password, dan sebaliknya |

**4. Aturan bisnis**

- `ip_hash` adalah hash IP yang tidak menyimpan IP mentah (NFR-PRIV-11).
- Semua batas bersumber dari konfigurasi; deployment dapat menyesuaikan untuk NAT hotel (K5).
- Lockout bersifat sementara, bukan permanen.

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK08-1 (sukses — login berhasil tidak dikunci)
Given akun valid dengan password benar
When login pertama kali
Then 200; counter gagal tidak terbentuk

# AC-AK08-2 (gagal — percobaan password gagal)
Given akun valid, 5 kali password salah
When percobaan ke-6 dalam 1 menit
Then 429 + Retry-After; pesan "terlalu banyak percobaan"

# AC-AK08-3 (gagal — email tidak terdaftar)
Given email tidak ada di DB
When login dicoba
Then pesan error sama persis dengan password salah (anti-enumeration)

# AC-AK08-4 (batas — NAT hotel banyak pengguna)
Given 15 pengguna berbeda dari IP hotel yang sama masing-masing gagal 1x
When pengguna ke-16 mencoba
Then hanya dikunci bila total dari IP melebihi ip_rate_limit (tidak per-akun)

# AC-AK08-5 (penyalahgunaan — brute force email spesifik)
Given 5 percobaan gagal dalam 30 detik pada email yang sama
When percobaan ke-6 dikirim
Then 429 meski dari IP berbeda

# AC-AK08-6 (aksesibilitas)
Given halaman login setelah dikunci
When pesan lockout tampil
Then dapat dibaca screen reader; pesan menyebut waktu tunggu secara eksplisit
```

**6. Antarmuka**

Tidak ada endpoint tambahan. Rate limit diterapkan sebagai middleware pada endpoint login yang
sudah ada (AK-01a, AK-01b, AK-01c).

Header pada respons 429:

```
Retry-After: <detik>
X-RateLimit-Limit: <batas>
X-RateLimit-Remaining: 0
X-RateLimit-Reset: <epoch>
```

**7. Data**

Penyimpanan counter: tabel `login_attempts` atau Redis (dengan TTL) [Asumsi; Redis perlu diverifikasi
tersedia di hosting; Q-29a terkait]. Untuk portabilitas, tabel DB sebagai default:

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `login_attempts` (baru) | `email_hash` CHAR(64) | TEXT | Tidak | TTL window + 5 menit [Asumsi] |
| `login_attempts` | `ip_hash` CHAR(64) | TEXT | Tidak | Sama |
| `login_attempts` | `window_start` | TIMESTAMPTZ | Tidak | Sama |
| `login_attempts` | `count` | INT | Tidak | Sama |

**8. NFR**

NFR-SEC-05 (rate limit), NFR-PRIV-11 (IP hash only), NFR-DATA-03 (data uji tidak masuk produksi).

**9. Uji**

```
Unit: shouldRateLimit(attempts, limit, window, now) → bool — fixture JSON portabel
Unit: sameErrorMessage(email_known, email_unknown) → timing assertion
Integrasi: 6 percobaan → 429 + Retry-After
Integrasi: 5 gagal + 1 berhasil → counter direset
Integrasi: OTP rate limit tidak mempengaruhi password rate limit
Fixture JSON (portabel): fixtures/auth/rate-limit-cases.json
  - { attempts: 5, limit: 5, window_sec: 60, elapsed_sec: 30 } → rate_limited
  - { attempts: 5, limit: 5, window_sec: 60, elapsed_sec: 61 } → allowed (window fresh)
```

**10. Event analitik**

```
login_rate_limited:    { reason: "per_email"|"per_ip", role_attempted }
login_succeeded:       { method, role }
login_failed:          { method, attempt_count_in_window }
```

**11. Catatan untuk agent**

- Modul domain murni: `src/modules/auth/domain/rate-limit.ts` tanpa import Next/Prisma.
- Jangan mengandalkan Redis di R0 kecuali Q-29a memastikan ketersediaannya. Tabel DB sebagai
  fallback portabel.
- Port Laravel: `App\Http\Middleware\LoginRateLimiter` (Laravel built-in `RateLimiter`; verifikasi
  API-nya sebelum dipakai).
- Timing-safe comparison untuk anti-enumeration: gunakan `timingSafeEqual` dari Node `crypto`
  atau padanan PHP `hash_equals`.

**12. DoR dan DoD**

DoR: ☐ Skema `login_attempts` di Prisma atau Redis ditetapkan; ☐ batas rate dari konfigurasi;
☐ AK-01a selesai.

DoD: semua AC hijau; pesan error anti-enumeration (timing sama); counter dari konfigurasi;
tidak ada IP mentah di `login_attempts`; tes FR-AK08-06 (isolasi counter OTP vs password) hijau.

---

### E.6 — AK-10: Hapus Akun dan Data Terkait [Must, R0]

```
meta:
  id: AK-10
  induk: AK
  jenis: Pendukung
  prio: Must
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01b, AK-06 (pencabutan sesi), AK-09 (pembersihan kuota)
  trace:
    us: US-61
    q: Q-30, Q-55
    h: —
    risiko: relasi DB; baris pseudonim (user_ref); retensi log audit (I-4)
```

**1. Masalah dan hasil**

JTBD: pengguna dapat menghapus akun dan seluruh data pribadi mereka sesuai hak subjek data
(UU PDP 27/2022; verifikasi ke ahli hukum). Hasil terukur: setelah hapus akun, `SELECT` pada
semua tabel terkait `user_id` mengembalikan nol baris; `user_ref` di `ai_quota_usage` juga
bersih; `audit_logs` tetap ada (append-only, I-4) tetapi `actor` di-anonymize.

**2. Scope**

In: permintaan hapus oleh pengguna sendiri, verifikasi konfirmasi, penghapusan data PII,
pembersihan `user_ref` di tabel kuota, pencabutan semua sesi, anonimisasi `audit_logs`.
Out (R0): permintaan hapus admin untuk akun orang lain (R1; audit terpisah), pemulihan akun
setelah hapus, export data sebelum hapus (R1 — portabilitas data UU PDP, ahli hukum).
Non-goals: penghapusan listing atau fakta yang diterbitkan oleh staf (data publik, bukan PII).

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK10-01 | Pengguna mengkonfirmasi hapus akun (konfirmasi eksplisit, bukan satu klik); konfirmasi melalui re-autentikasi atau ketik email | Must | Tes: tanpa konfirmasi → 400; dengan konfirmasi → proses hapus dimulai |
| FR-AK10-02 | Akun admin terakhir tidak bisa dihapus (penjaga agar sistem tidak tanpa admin) | Must | Tes: satu-satunya admin coba hapus akun → 403 last_admin |
| FR-AK10-03 | Semua sesi aktif dicabut segera setelah hapus (panggil AK-06 cabut semua sesi) | Must | Tes: request dengan cookie lama setelah hapus → 401 |
| FR-AK10-04 | PII di `users` di-nullify atau baris dihapus (email, name, google_sub, mfa_secret); `email` unik dilepas | Must | Tes + inspeksi DB setelah hapus |
| FR-AK10-05 | Baris di `ai_quota_usage` dengan `user_ref` yang diturunkan dari akun yang dihapus ikut dihapus | Must | Tes: `SELECT` pada `ai_quota_usage` WHERE user_ref = <ref> → 0 baris |
| FR-AK10-06 | `audit_logs` yang merujuk akun: kolom `actor` di-set ke nilai sentinel `[deleted]`; baris tidak dihapus (I-4 append-only) | Must | Tes: `audit_logs` masih ada; `actor` = `[deleted]` |
| FR-AK10-07 | `ai_conversations` dan `ai_messages` terkait akun dihapus (atau `purge_after` dipercepat) | Must | Tes: `SELECT` → 0 baris setelah hapus |
| FR-AK10-08 | Proses hapus dijalankan dalam transaksi; bila salah satu langkah gagal, tidak ada perubahan parsial | Must | Tes: simulasi gagal di tengah transaksi → rollback |
| FR-AK10-09 | Email konfirmasi hapus dikirim ke alamat yang dihapus (bila masih bisa dikirim sebelum dihapus) [Should; bergantung Q-64] | Should | Tes: mock email terkirim sebelum data dihapus |

**4. Aturan bisnis**

- Hapus akun = tindakan ireversibel. Tidak ada "soft delete" untuk data PII pengguna.
  `audit_logs` tidak dihapus (I-4).
- Urutan wajib: (1) cabut semua sesi → (2) hapus/nullify PII → (3) hapus kuota → (4) hapus
  percakapan → (5) anonimisasi audit log → (6) invalidasi `email` unique constraint.
- `user_ref` tidak disimpan di tabel `users`; diturunkan saat dibutuhkan (HMAC). Pembersihan
  `ai_quota_usage` dilakukan dengan menghitung `user_ref` dari `users.id` **sebelum** baris
  `users` dihapus.
- Retensi `ai_messages`: ikuti kebijakan Q-30 [Open]. Default fail-closed: hapus saat akun hapus
  (atau `purge_after` sudah lewat — mana lebih cepat).

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK10-1 (sukses)
Given pengguna memiliki sesi aktif, kuota AI, dan riwayat percakapan
When permintaan hapus akun dikonfirmasi
Then seluruh PII dihapus/nullified; sesi dicabut; kuota bersih; percakapan dihapus;
And audit_logs.actor = '[deleted]' untuk baris terkait
And response 200 { message: "akun dihapus" }

# AC-AK10-2 (gagal — akun admin terakhir)
Given satu-satunya akun dengan role admin
When meminta hapus akun
Then 403 last_admin; tidak ada perubahan data

# AC-AK10-3 (gagal — tanpa konfirmasi)
Given pengguna mengirim DELETE /api/v1/auth/account tanpa body konfirmasi
Then 400 confirmation_required

# AC-AK10-4 (batas — transaksi gagal)
Given proses hapus gagal di langkah ke-4 (simulasi error DB)
Then rollback; semua data masih ada; tidak ada perubahan parsial

# AC-AK10-5 (penyalahgunaan — hapus akun orang lain)
Given pengguna A mencoba menghapus akun pengguna B
Then 403; tidak ada perubahan data

# AC-AK10-6 (aksesibilitas)
Given halaman konfirmasi hapus akun
When dibuka tanpa CSS atau screen reader
Then pesan konsekuensi permanen dapat dibaca; tombol konfirmasi berlabel jelas (WCAG 2.2 AA)
```

**6. Antarmuka (Usulan)**

- `DELETE /api/v1/auth/account` — hapus akun sendiri.
  Body: `{ confirm: true, verification?: <password atau email> }`.
  Idempotency-Key wajib (KV-05; operasi hapus adalah non-idempoten tanpa kunci — kunci mencegah
  double-delete bila request retry).
  Response sukses: `{ ok: true, data: { message: "akun dihapus" } }`.

Error spesifik:

| Kode | Arti |
|---|---|
| `confirmation_required` | Body tidak berisi konfirmasi |
| `last_admin` | Satu-satunya admin, tidak bisa dihapus |
| `deletion_failed` | Transaksi gagal (coba lagi; akan idempoten jika pakai Idempotency-Key) |

**7. Data**

Tabel yang disentuh (urutan hapus):

| Tabel | Aksi | Catatan |
|---|---|---|
| `sessions` | DELETE WHERE user_id | FR-AK10-03 |
| `ai_quota_usage` | DELETE WHERE user_ref = computed | FR-AK10-05 — hitung dulu sebelum hapus users |
| `ai_messages` / `ai_conversations` | DELETE WHERE conversation.user_id | FR-AK10-07 |
| `otp_requests` | DELETE WHERE email_hash = hash(users.email) | Pembersihan |
| `email_verification_tokens` | DELETE WHERE user_id | Pembersihan |
| `mfa_backup_codes` | DELETE WHERE user_id | Pembersihan |
| `users` | UPDATE: nullify email, name, google_sub, mfa_secret; set deleted_at | FR-AK10-04 — atau DELETE penuh |
| `audit_logs` | UPDATE actor = '[deleted]' WHERE actor = user_id | FR-AK10-06 — pengecualian I-4 |

Klasifikasi PII: `users.email` = biasa; `users.google_sub` = biasa; `users.mfa_secret` = sensitif.

**8. NFR**

NFR-PRIV-08 (hapus akun memurnikan user_ref), NFR-COMP-02 (UU PDP, verifikasi ahli hukum),
NFR-AUD-03 (event hapus dicatat), NFR-DATA-03 (data uji tidak masuk produksi).
⚑ NFR-lokal-AK10-01: transaksi hapus akun wajib atomic; bila engine tidak mendukung transaksi
lintas tabel, gunakan saga dengan kompensasi. (Pindahkan ke S1 saat S99.)

**9. Uji**

```
Unit: computeUserRef(hmacKey, userId) konsisten (sama dengan AK-09)
Unit: buildDeletionPlan(userId) → list langkah dengan urutan
Integrasi: DELETE /api/v1/auth/account (confirmed) → semua tabel bersih; audit_logs intact
Integrasi: transaksi gagal → rollback; tidak ada baris dihapus
Integrasi: akun admin terakhir → 403
Integrasi: request tanpa konfirmasi → 400
Fixture JSON (portabel): fixtures/auth/account-deletion-cases.json
  - { is_last_admin: true } → expected: "last_admin"
  - { missing_confirmation: true } → expected: "confirmation_required"
  - { transaction_fail_step: 4 } → expected: "rollback"
```

**10. Event analitik**

```
account_deletion_requested: { role, has_conversations: bool }
account_deletion_completed: { role, conversations_purged: int }
account_deletion_failed:    { reason, step }
```

**11. Catatan untuk agent**

- Domain murni: `src/modules/auth/domain/account-deletion.ts` tanpa import Next/Prisma.
- Urutan hapus wajib dijalankan dalam satu transaksi DB.
- Hitung `user_ref` sebelum menghapus baris `users`.
- `audit_logs.actor` di-set ke `'[deleted]'` (string literal), bukan NULL — agar baris tetap
  traceable sebagai "oleh akun yang sudah dihapus".
- Port Laravel: `App\Actions\DeleteUserAccount` (invokable action), fixture PHP sama.
  Pastikan cascade delete di FK Laravel sesuai urutan di atas.

**12. DoR dan DoD**

DoR: ☐ AK-06 (sesi) + AK-09 (kuota) selesai; ☐ Q-30 punya default (atau fail-closed diterima);
☐ tes transaksi rollback bisa dijalankan; ☐ fixture account-deletion-cases.json ada.

DoD: semua AC hijau; `users.email` NULL setelah hapus; `ai_quota_usage` bersih; `audit_logs`
tidak dihapus tetapi `actor` = `[deleted]`; transaksi rollback diuji; akun admin terakhir tidak
bisa dihapus.

---

---

### E.7 — AK-11: Lupa Password Staf (reset via email) [Must, R0]

> Kartu baru rev 0.3 (2026-12-18). Sebelum rev ini TIDAK ada kartu lupa password di S2 — lubang
> pemulihan akun staf dilaporkan sesi 2026-12-18 dan ditutup kartu ini. Hanya akun staf yang
> punya password (AK-01a); pengguna Google-only tidak punya password sehingga di luar scope.

```
meta:
  id: AK-11
  induk: AK
  jenis: Pendukung
  prio: Must
  rilis: R0
  status: Usulan
  owner: [Belum ditetapkan]
  dep: AK-01a (password staf), AK-01d (email terverifikasi prasyarat pengiriman),
       AK-06 (pencabutan semua sesi saat reset), AK-08 (rate limit request reset)
  trace:
    us: US-63
    q: Q-64 (default mock EmailSender berlaku)
    h: —
    risiko: email tidak sampai; enumerasi email staf; token bocor via access log
```

**1. Masalah dan hasil**

JTBD: staf yang lupa password dapat memulihkan akses akunnya secara mandiri lewat email, tanpa
harus menunggu intervensi admin lain — jalur pemulihan standar industri untuk akun berpassword.
Hasil terukur: 0 akun staf terkunci permanen karena lupa password [Dapat diuji dengan set uji];
0 kebocoran keberadaan email staf dari endpoint forgot (respons generik identik).

**2. Scope**

In: halaman forgot/reset, permintaan tautan via email, token sekali pakai, set password baru,
pencabutan semua sesi setelah reset.
Out (R0): reset via SMS/WhatsApp, pertanyaan keamanan (security questions), admin-triggered reset
dari panel admin (dicatat sebagai hutang spec S3 Admin — diaktifkan hanya setelah guide/03-admin
ada; berfungsi juga sebagai jalur pemulihan bila email staf tidak terjangkau).
Non-goals: reset password untuk pengguna Google-only (tidak punya password; jalurnya AK-01b/AK-01c),
notifikasi email saat password berubah (R1).

**3. FR**

| ID | Persyaratan | MoSCoW | Cara verifikasi |
|---|---|---|---|
| FR-AK11-01 | Staf memasukkan email di halaman forgot → sistem SELALU merespons pesan generik yang sama, baik email terdaftar maupun tidak (anti-enumeration; body dan timing di-balance) | Must | Tes: asersi body + timing email dikenal vs tidak dikenal |
| FR-AK11-02 | Email terdaftar pada akun staf terverifikasi → kirim email berisi tautan reset dengan token sekali pakai; masa berlaku `malang.auth.password_reset_ttl_minutes` [Asumsi: 60 menit; pemilik: Hisyam] | Must | Tes: email masuk outbox mock; baris token terbentuk |
| FR-AK11-03 | Token = nilai acak ≥32 byte; hanya hash SHA-256 (`token_hash`) disimpan; satu token aktif per akun; token baru membatalkan token lama | Must | Inspeksi skema + tes dua permintaan berturut-turut → token pertama ditolak |
| FR-AK11-04 | Set password baru: panjang minimal dari konfigurasi `malang.auth.password_min_length` [Asumsi: 12; pemilik: Hisyam]; disimpan sebagai hash argon2 di `users.passwordHash` | Must | Tes: hash berubah setelah reset; plaintext tidak pernah tersimpan |
| FR-AK11-05 | Setelah reset sukses: SEMUA sesi akun dicabut (memanggil revoke-all AK-06); pengguna dipaksa login ulang | Must | Tes: cookie sesi lama → 401 setelah reset |
| FR-AK11-06 | Permintaan forgot ke-6 dalam window rate limit (AK-08, counter per-email yang sama) → 429 + Retry-After; tidak ada email terkirim | Must | Tes: 6 permintaan → 429 |
| FR-AK11-07 | Token terpakai / kedaluwarsa / tidak ditemukan → error spesifik; pengguna bisa meminta token baru | Must | Tes: tiga kasus masing-masing |
| FR-AK11-08 | Email milik pengguna Google-only (`passwordHash` NULL) tidak menghasilkan token; respons tetap generik | Must | Tes: tidak ada baris token; body respons identik |
| FR-AK11-09 | Tautan kebijakan privasi tampil di halaman forgot dan reset (NFR-PRIV-01) | Must | Uji UI |

**4. Aturan bisnis**

- Hanya akun staf (role ≠ `pengguna`) dengan `email_verified_at` terisi yang menerima email reset.
- Token plaintext tidak pernah masuk DB maupun log; token di query string memakai mitigasi yang
  sama dengan AK-01d §6 (TTL pendek + hapus segera setelah dipakai).
- Permintaan reset untuk email tidak terdaftar tetap menjalankan pekerjaan setara (hash dummy)
  agar timing tidak membedakan keberadaan akun.
- Rate limit forgot memakai counter AK-08 per-email-hash; terpisah dari counter OTP login.
- Pengiriman email lewat antarmuka `EmailSender` (Q-64 default mock; SMTP produksi via nodemailer).

**5. Acceptance criteria (Gherkin)**

```gherkin
# AC-AK11-1 (sukses)
Given staf terverifikasi lupa password
When staf meminta reset dan mengklik tautan dari email lalu mengisi password baru yang valid
Then passwordHash berubah, seluruh sesi akun dicabut, staf bisa login dengan password baru
And audit_logs memuat auth.password_reset_completed

# AC-AK11-2 (gagal — token salah/kedaluwarsa)
Given tautan reset dengan token salah atau melewati masa berlaku
When staf mengirim password baru
Then ditolak dengan reset_token_invalid / reset_token_expired; pesan menawarkan minta tautan baru

# AC-AK11-3 (batas — token dipakai dua kali)
Given token reset yang valid sudah dipakai sekali
When token yang sama dipakai lagi
Then ditolak reset_token_used; tidak ada perubahan password

# AC-AK11-4 (penyalahgunaan — enumerasi email)
Given penyerang mencoba beberapa email di halaman forgot
When sistem merespons
Then body respons identik untuk email terdaftar/tidak, timing tidak membedakan (FR-AK11-01)
And permintaan ke-6 dalam window → 429 tanpa email terkirim

# AC-AK11-5 (penyalahgunaan — sesi lama bertahan)
Given penyerang memegang sesi aktif korban saat password direset oleh pemilik akun
When reset selesai
Then sesi penyerang tidak valid lagi (401) — dicabut oleh FR-AK11-05

# AC-AK11-6 (aksesibilitas)
Given halaman forgot dan halaman reset password
When dibuka tanpa CSS atau dengan screen reader
Then semua field berlabel jelas dan tombol dapat diakses; pesan error dibacakan benar (WCAG 2.2 AA)
```

**6. Antarmuka (Usulan)**

Endpoint Next.js (App Router):
- `POST /api/v1/auth/password/forgot` — terima `{ email }`; respons SELALU
  `{ ok: true, data: { message: "jika email terdaftar, tautan reset telah dikirim" } }` — 200.
  Idempotency-Key wajib (KV-05).
- `POST /api/v1/auth/password/reset` — terima `{ token, new_password }`; respons
  `{ ok: true, data: { message: "password diganti" } }` + revoke sesi. Idempotency-Key wajib.

Halaman UI: `/[locale]/forgot-password` (input email), `/[locale]/reset-password?token=<token>`
(form password baru); tautan "Lupa password?" pada layar login.

Error spesifik:

| Kode | HTTP | Arti |
|---|---|---|
| `reset_token_invalid` | 400 | Token tidak ditemukan |
| `reset_token_expired` | 400 | Token melewati masa berlaku |
| `reset_token_used` | 400 | Token sudah dipakai |
| `password_too_weak` | 400 | Password baru di bawah panjang minimal konfigurasi |
| `reset_rate_limited` | 429 | Terlalu banyak permintaan forgot (lihat AK-08) |

**7. Data**

| Tabel | Field | Tipe | PII | Retensi |
|---|---|---|---|---|
| `password_reset_tokens` (baru, rev 0.3) | `user_id` FK | CUID | Tidak langsung | Hapus setelah dipakai atau kedaluwarsa + 1 jam [Asumsi; pemilik: Hisyam] |
| `password_reset_tokens` | `token_hash` CHAR(64) | TEXT unique | Tidak (SHA-256) | Sama |
| `password_reset_tokens` | `expires_at` | TIMESTAMPTZ | Tidak | Sama |
| `password_reset_tokens` | `used_at` | TIMESTAMPTZ nullable | Tidak | Sama |
| `users` | `password_hash` | TEXT nullable | Sensitif (hash) | Nullify saat AK-10 |

Catatan: model Prisma `PasswordResetToken` sudah ditambahkan ke `MalangCity/prisma/schema/core.prisma`
pada 2026-12-18; migrasi DB belum dijalankan (sama dengan tabel rev 0.2 lainnya). FK `onDelete: Cascade`.

**8. NFR**

NFR-SEC-01 (hash password/token), NFR-SEC-05 (rate limit), NFR-SEC-07 (kunci dari env),
NFR-PRIV-01 (tautan privasi di halaman), NFR-PRIV-11 (IP hanya hash), NFR-AUD-03 (event reset dicatat).

**9. Uji**

```
Unit: isResetTokenValid(token_hash, expires_at, used_at, now) → bool — fixture JSON portabel
Unit: sameResetResponse(email_known, email_unknown) → timing assertion
Integrasi: forgot (email staf terverifikasi) → email masuk outbox mock; baris token terbentuk
Integrasi: forgot (email tidak terdaftar / pengguna Google-only) → respons generik; tidak ada baris token
Integrasi: reset valid → passwordHash berubah; semua sesi akun → 401
Integrasi: token terpakai ulang / kedaluwarsa → ditolak dengan kode spesifik
Integrasi: 6 permintaan forgot dalam window → 429; tidak ada email terkirim
Fixture JSON (portabel): fixtures/auth/password-reset-cases.json
  - { token_state: "valid" } → expected: "reset_ok"
  - { token_state: "expired" } → expected: "reset_token_expired"
  - { token_state: "used" } → expected: "reset_token_used"
  - { token_state: "missing" } → expected: "reset_token_invalid"
  - { password_length: 8, min_length: 12 } → expected: "password_too_weak"
```

**10. Event analitik (tanpa PII)**

```
password_reset_requested: { locale }
password_reset_completed: { role }
password_reset_failed:    { reason: "invalid"|"expired"|"used"|"weak_password" }
```

**11. Catatan untuk agent**

- Domain murni: `src/modules/auth/domain/password-reset.ts` — TANPA import Next/Prisma.
- Pencabutan sesi dilakukan di dalam service reset (bukan hanya di UI) lewat service AK-06.
- Hash password memakai argon2 (terverifikasi registry npm 2026-12-18; fallback bcrypt bila build
  native gagal di Windows — verifikasi paket fallback ke registry sebelum install).
- Email dikirim lewat antarmuka `EmailSender` (mock dev/test; nodemailer SMTP produksi).
- Jangan menyimpan token plaintext di DB/log; jangan membedakan timing email dikenal/tidak dikenal.
- Port Laravel: `App\Notifications\ResetPassword` + `App\Actions\ResetPasswordAction`;
  fixture `tests/Unit/PasswordResetTest.php` memakai fixture JSON yang sama.

**12. DoR dan DoD**

DoR: ☐ AK-01a selesai; ☐ AK-01d selesai (prasyarat email terverifikasi); ☐ AK-06 selesai (revoke-all);
☐ AK-08 selesai (rate limit); ☐ model `PasswordResetToken` di Prisma + migrasi dijalankan;
☐ antarmuka `EmailSender` + mock tersedia; ☐ fixture password-reset-cases.json ada.

DoD: semua AC hijau; respons forgot identik (body + timing) untuk email dikenal/tidak; token
plaintext tidak pernah tersimpan; seluruh sesi akun mati setelah reset; `audit_logs` memuat
`auth.password_reset_completed`; passwordHash baru berupa hash argon2.

**13. Open question baru**

Tidak ada Q baru; Q-64 berjalan dengan default mock (§B rev ini).

---

## F. Matriks peran × aksi (tidak berubah dari rev 0.1)

Lihat catalog/S2-akun.md rev 0.1 §E — tidak ada perubahan.

---

## G. Open questions (diperbarui rev 0.3)

| ID | Pertanyaan | Pemilik | Blokir apa |
|---|---|---|---|
| Q-65 | Library auth Next.js MVP: pakai `iron-session`, `next-auth` v5, atau custom JWT + cookie? Versi dan paket harus diverifikasi ke registry npm. Penentu: AK-01a/b/d, AK-06, AK-07 | Hisyam | **TERJAWAB DEFAULT [Usulan, sesi 2026-12-18; menunggu ratifikasi]:** sesi server-side custom (token opaque ≥32 byte di cookie HttpOnly/Secure/SameSite=Lax, hash SHA-256 di tabel `sessions`); OAuth Google via `openid-client`; hash `argon2`; TOTP `otplib`; email `nodemailer`; test `vitest`; QR `qrcode` — seluruh paket terverifikasi ada di registry npm 2026-12-18. Tidak lagi memblokir implementasi AK-01a/b |

Q-60..Q-64 sudah tercatat di rev 0.1 (§G). Q-64 kini punya default mock EmailSender (lihat §B).
Tidak ada Q baru di rev 0.3 selain penutupan default Q-65.

---

## H. Risiko (diperbarui rev 0.3)

Dari rev 0.1 tetap berlaku; tambahan:
- Transaksi hapus akun (AK-10): bila ada relasi FK yang terlewat, rollback bisa gagal atau data
  bocor — wajib uji per tabel terdampak.
- Library TOTP dan library auth (Q-65): nama paket npm bisa dikarang AI — WAJIB cek registry.
- OTP email (AK-01c): bergantung penyedia email (Q-64, Q-29) yang belum diketahui; bangun
  dengan antarmuka mock terlebih dulu.
- Tambahan rev 0.3: `argon2` adalah modul native — verifikasi build di Windows saat install;
  fallback `bcrypt` (verifikasi ke registry sebelum dipakai). Nomor versi paket hasil verifikasi
  2026-12-18 hanya membuktikan keberadaan di registry; pin versi dan cek resolusi dependensi
  terhadap Next 16/React 19 saat install.
- Tambahan rev 0.3: token reset/verifikasi di query string dapat muncul di access log — mitigasi
  TTL pendek + hapus setelah dipakai (pola AK-01d §6 dipakai juga AK-11).

---

## I. Rekonsiliasi untuk S99 (diperbarui rev 0.2)

Tidak ada konflik baru. Konflik rev 0.1 (AK-01 anonim vs D2) sudah ditutup.
Gap baru dicatat di §J.

---

## J. Gap skema Prisma (MalangCity/prisma/schema/core.prisma vs spec kanonis)

> Ditemukan pada sesi 2026-12-09: kode MVP sudah ada, bertentangan dengan pernyataan PROJECT_STATE
> "belum ada kode". **K-baru-01**: wajib dicatat di PROJECT_STATE dan dilaporkan ke Hisyam.

**K-baru-01** — `PROJECT_STATE.md` menyatakan "belum ada kode" tetapi `MalangCity/` sudah memuat:
Next.js 16.4.6, Prisma 7.10.1, `src/modules/`, `prisma/schema/`. Semua spec T2 di rev ini
diselaraskan dengan stack yang ada. Status: perlu konfirmasi Hisyam apakah codebase ini diterima
sebagai MVP sah atau akan diganti ulang.

| Gap | Lokasi | Spec kanonis (audit §A.4.3 / D2) | Kode saat ini | Dampak | Tindakan |
|---|---|---|---|---|---|
| G-01 | `core.prisma` UserRole enum | Kolom `role` TEXT enum portabel | Prisma `enum UserRole` (native Postgres enum, tidak portabel ke MySQL) | Melanggar aturan portabilitas #4 | Ganti ke `String` + constraint Zod/check |
| G-02 | `core.prisma` User.largeTextMode | NFR-A11Y-03: `ui_mode` TIDAK disimpan di server R0 | `largeTextMode Boolean` tersimpan di DB | Melanggar NFR-A11Y-03 | Hapus kolom; mode UI hanya di client state |
| G-03 | `core.prisma` User.preferredLocale | NFR-A11Y-03 (terkait); data minimalisasi | `preferredLocale String` di DB | Usulan: boleh disimpan bila opsional dan tidak melanggar minimalisasi; tapi perlu keputusan (Q-55 terkait) | Tinjau dengan Hisyam; bila dipertahankan, tambah `consent_version` |
| G-04 | `ai-guide.prisma` AiChatSession.guestKey | D2 FINAL: tanpa akses anonim AI Guide | `guestKey String?` tersedia | Melanggar D2 FINAL | Hapus kolom `guestKey`; `userId` wajib NOT NULL |
| G-05 | `env.ts` | NFR-SEC-07: `MALANG_USER_REF_KEY` wajib | Tidak ada `MALANG_USER_REF_KEY` di env schema | Aplikasi bisa start tanpa kunci HMAC → fail-open melanggar NFR | Tambah ke `envSchema` sebagai required |
| G-06 | `env.ts` | NFR-SEC-07 pola: kunci MFA env | Tidak ada `MALANG_MFA_KEY` | Sama | Tambah ke `envSchema` |
| G-07 | `core.prisma` / skema | Tabel `sessions`, `otp_requests`, `email_verification_tokens`, `login_attempts`, `mfa_backup_codes`, `password_reset_tokens` (rev 0.3) | Belum ada di DB | Blokir build AK-01c/d, AK-06, AK-07, AK-08, AK-11 | Tambah via migrasi Prisma |
| G-08 | `ai-guide.prisma` AiQuotaUsage.subjectKey | Spec: `user_ref` hanya akun; kolom = `user_ref CHAR(64)` | `subjectKey String` (ambigu, bisa userId atau hash) | Berpotensi menyimpan userId langsung (melanggar NFR-PRIV-03) | Rename ke `user_ref`, tambah constraint panjang 64 |
| G-09 | `api-response.ts` | KV-03: format problem-details (RFC belum diverifikasi) | Format `{ ok, error: { code, message } }` (bukan problem-details) | Penyimpangan dari konvensi KV; dapat dibalik sebelum API publik pertama | Tinjau: ganti ke problem-details atau tetapkan sebagai konvensi proyek |

**Prioritas patch skema (urut dari yang melanggar invarian/D2):**
1. G-04 (guestKey — melanggar D2 FINAL) — WAJIB sebelum AK-01b di-build
2. G-01 (enum UserRole — portabilitas) — WAJIB sebelum migrasi demo
3. G-02 (largeTextMode — NFR-A11Y-03) — WAJIB
4. G-05, G-06 (kunci env HMAC/MFA) — WAJIB sebelum AK-09/AK-07 di-build
5. G-07 (tabel baru) — dikerjakan bersama kartu masing-masing
6. G-08 (user_ref rename) — WAJIB sebelum AK-09 di-build
7. G-03, G-09 — tinjau dengan Hisyam

---

## K. MAPPING.md ringkas (aturan portabilitas #8)

| Modul domain (TypeScript) | Laravel padanan | Risiko porting | Usaha [Asumsi] |
|---|---|---|---|
| `auth/domain/otp.ts` | `App\Services\OtpService` + `App\Mail\OtpMail` | Penyedia email berbeda; penyesuaian antarmuka | Rendah (antarmuka sudah dipisah) |
| `auth/domain/email-verification.ts` | `App\Notifications\VerifyEmail` | Laravel punya trait built-in; bisa konflik | Rendah-menengah |
| `auth/domain/session.ts` | Laravel session driver `database` | TTL/rolling session beda API | Menengah (konfigurasi TTL harus dipetakan) |
| `auth/domain/mfa.ts` | `App\Services\MfaService` | Library TOTP harus tersedia di PHP (verifikasi) | Menengah (enkripsi kunci harus kompatibel AES) |
| `auth/domain/rate-limit.ts` | `App\Http\Middleware\LoginRateLimiter` | Laravel `RateLimiter` API berbeda; counter DB portabel | Rendah (sama-sama tabel DB) |
| `auth/domain/password-reset.ts` (rev 0.3) | `App\Notifications\ResetPassword` + `App\Actions\ResetPasswordAction` | Laravel punya notifikasi bawaan yang bisa tumpang tindih; alur token sama pola verify-email | Rendah |
| `auth/domain/account-deletion.ts` | `App\Actions\DeleteUserAccount` | Urutan FK dan cascade harus diverifikasi ulang | Menengah-tinggi (relasi DB bisa berbeda) |
| `auth/domain/user-ref.ts` | `App\Services\UserRefService` | HMAC-SHA256 tersedia di keduanya; kunci env sama | Sangat rendah |

MAPPING.md penuh (dengan detail risiko per baris) akan ditulis sebagai file terpisah
`MalangCity/MAPPING.md` saat implementasi AK-01a mulai.

---

## L. Lint mandiri (rev 0.2)

| Butir | Hasil |
|---|---|
| 1. ID unik, tidak dipakai ulang | Lolos: AK-01c/d, AK-06..08, AK-10 lanjut dari AK-05; AK-11 baru rev 0.3 (lanjutan tertinggi AK-10); US-63 baru (lanjutan US-62); Q-65 lanjut Q-64; tidak ada Q baru |
| 2. Setiap Must+R0 punya T2 atau Ditahan | Lolos: 7 kartu Must/Should semuanya punya T2 di §E (6 kartu rev 0.2 + AK-11 rev 0.3) |
| 3. Setiap T2 memenuhi 5 kategori AC | Lolos: sukses, 2+ gagal, kosong/batas, penyalahgunaan, aksesibilitas — semua 7 kartu |
| 4. Setiap angka berlabel | Lolos (spot-check): TTL 10 menit [Asumsi], 24 jam [Asumsi], 60 menit [Asumsi], batas 6 percobaan [Asumsi], window 15 menit [Asumsi] — semua berlabel |
| 5. Tidak ada Usulan tertulis Final | Lolos |
| 6. Semua lensa terisi | Lolos: L1 alur inti, L2 siklus hidup (sesi/hapus akun), L3 identitas RBAC, L4 kegagalan, L5 penyalahgunaan, L6 privasi PII, L7 aksesibilitas, L8 audit log, L9 portabilitas Laravel |
| 7. Dependensi tidak siklik | Lolos: AK-01c dep AK-01b; AK-07 dep AK-01a; AK-10 dep AK-06 + AK-09 — tidak siklik |
| 8. PII ditandai | Lolos: email (biasa), google_sub (biasa), mfa_secret (sensitif) di setiap §7 |
| 9. Nama berkas sesuai tabel alias KATALOG §1 | Lolos |
| 10. Konflik antarberkas dilaporkan | Lolos: K-baru-01 (kode ada vs PROJECT_STATE) + 9 gap skema dilaporkan di §J |

**Peringatan:** isi asli tabel `users` di audit §A.4.3 tidak mendefinisikan kolom `sessions` —
desain sessions sebagai tabel terpisah adalah [Asumsi; alasan: portabilitas ke Laravel; pemilik: Hisyam].

---

## Changelog

| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.3 | 2026-12-18 | Kartu baru §E.7 AK-11 (lupa password staf; tabel `password_reset_tokens`); US-63; Q-65 dijawab default (sesi custom + `openid-client`/`argon2`/`otplib`/`nodemailer`/`vitest`/`qrcode` — terverifikasi registry npm 2026-12-18); Q-64 default mock `EmailSender`; keputusan UI tanpa halaman sign-up terpisah; default G-09 (envelope `{ok,error}` dipertahankan R0); §B/§G/§H/§J/§K/§L diperbarui |
| 0.2 | 2026-12-09 | Tambah spec T2 §E untuk AK-01c/d/06/07/08/10; penyesuaian stack MVP Next.js+Prisma; gap skema §J; MAPPING ringkas §K; Q-65; K-baru-01 |
| 0.1 | 2026-11-26 | Versi awal (rev 0.1) |
