---
doc: docs/tech/KEAMANAN-PROSEDUR.md
judul: Panduan Keamanan dan Prosedur Operasional — malang.city
rev: 0.1
tanggal: 2026-12-09
status: Usulan (belum diratifikasi Hisyam)
acuan: >
  catalog/S2-akun.md rev 0.2 §J; catalog/S1-nfr.md (NFR-SEC-*, NFR-PRIV-*);
  guide/00-konvensi-api.md rev 0.3; docs/tech/audit-teknis-schema.md §A.4.3;
  KATALOG_STANDAR.md v0.2 §2 (aturan keras keamanan/privasi)
audiens: Seluruh tim (Hisyam, Fahry, anggota lain); AI coding agent
---

# Panduan Keamanan dan Prosedur Operasional — malang.city

> **Cara baca dokumen ini.**
> Tiap bagian diawali ikon:
> 🔴 = tindakan berisiko tinggi, wajib baca sebelum eksekusi
> 🟡 = perlu perhatian, ada jebakan umum
> 🟢 = prosedur rutin, ikuti langkah berurutan
> 📋 = ceklis, centang sebelum lanjut
>
> Dokumen ini **bukan nasihat hukum**. Hal yang menyangkut UU PDP, UU ITE,
> PSE, dan kontrak penyedia layanan: verifikasi ke ahli hukum (Q-02).

---

## 1. Prinsip Dasar (Tidak Boleh Dilanggar)

| # | Prinsip | Dasar |
|---|---|---|
| P-1 | Rahasia tidak pernah masuk kode atau repo | NFR-SEC-07; `.gitignore` wajib |
| P-2 | IP mentah tidak pernah disimpan di DB atau log — hanya `ip_hash` | NFR-PRIV-11 |
| P-3 | PII tidak pernah masuk log AI, URL, atau body error | KV-03, KV-08 |
| P-4 | Kuota fail-closed: tanpa konfigurasi = tolak, bukan layani tanpa batas | NFR-L-AI-03 |
| P-5 | Data uji tidak pernah masuk produksi (`is_dummy = true` → boot gagal) | NFR-DATA-03 |
| P-6 | AI Guide hanya untuk pengguna SUDAH LOGIN — tanpa akses anonim | D2 FINAL |
| P-7 | `audit_logs` append-only: tidak ada UPDATE atau DELETE di tabel ini | I-4 |
| P-8 | Otorisasi dicek di lapisan servis, bukan hanya di UI | NFR-SEC-08 |

Jika ada situasi yang mendorong Anda melanggar salah satu prinsip di atas:
**berhenti, catat sebagai open question, dan tanyakan ke Hisyam** sebelum melanjutkan.

---

## 2. 🔑 Manajemen Kunci Kriptografi

### 2.1 Daftar kunci rahasia proyek

| Variabel env | Fungsi | Panjang min | Rotasi |
|---|---|---|---|
| `MALANG_USER_REF_KEY` | HMAC-SHA256 untuk `user_ref` (kunci kuota AI) | 32 byte / 64 hex | Lihat §2.4 |
| `MALANG_MFA_KEY` | Enkripsi `mfa_secret` (AES-256-GCM [Asumsi]) | 32 byte / 64 hex | Lihat §2.4 |
| `DATABASE_URL` | Koneksi database — mengandung password | — | Ikuti kebijakan Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Akses penuh Supabase (bypass RLS) | — | Segera setelah bocor |
| `AI_PROVIDER_API_KEY` | Akses LLM API (biaya nyata) | — | Segera setelah bocor |

### 2.2 🟢 Cara generate kunci baru

```bash
# Generate satu kunci 32 byte (64 karakter hex)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Jalankan **dua kali** untuk mendapatkan dua nilai berbeda (`USER_REF_KEY` dan `MFA_KEY`).
Jangan memakai nilai yang sama untuk dua kunci berbeda.

### 2.3 📋 Ceklis sebelum menyimpan kunci baru

- [ ] Nilai dihasilkan dari `crypto.randomBytes(32)` atau setara — bukan kata sandi yang diketik manual
- [ ] Panjang ≥ 64 karakter (hex) atau ≥ 32 karakter (base64)
- [ ] Disimpan hanya di `.env` (lokal) atau secret manager (produksi)
- [ ] `.env` ada di `.gitignore` dan tidak ter-stage di git
- [ ] Tidak dikirim via chat, email, atau PR comment
- [ ] Tim lain yang butuh nilai: bagikan lewat password manager (1Password, Bitwarden, dll.)

```bash
# Verifikasi .env tidak ter-stage
git status --short | Select-String ".env"
# Hasil harus kosong. Jika ada .env di output → jalankan: git rm --cached .env
```

### 2.4 🔴 Prosedur rotasi kunci

**Kapan merotasi:**
- Kunci diduga atau dikonfirmasi bocor (masuk repo, terkirim via chat, tercetak di log)
- Anggota tim keluar dari proyek
- Akses ke mesin/server tidak terkendali

**Dampak rotasi `MALANG_USER_REF_KEY`:**
> ⚠️ Semua `user_ref` yang ada berubah. Kuota hari itu di tabel `ai_quota_usage` tidak bisa
> dikaitkan ke akun lama — counter efektif ter-reset untuk hari itu. Ini adalah trade-off
> yang diterima (Q-63: rotasi kunci tidak diimplementasi di R0).

**Langkah rotasi:**
1. Generate nilai baru (§2.2)
2. Jadwalkan maintenance window (AI Guide tidak tersedia sementara)
3. Update nilai di semua environment (lokal semua developer, staging, produksi)
4. Deploy ulang aplikasi
5. Hapus baris `ai_quota_usage` lama yang tidak bisa direkonsiliasi (opsional; atau biarkan expire)
6. Verifikasi aplikasi start tanpa error (jalankan `npm run typecheck` + tes smoke)
7. Catat tanggal rotasi di CHANGELOG.md

**Langkah rotasi `MALANG_MFA_KEY`:**
> ⚠️ Semua `mfa_secret` yang terenkripsi tidak bisa didekripsi dengan kunci lama.
> Seluruh pengguna dengan MFA aktif harus setup ulang TOTP.

1. Notifikasi pengguna admin yang punya MFA aktif
2. Nonaktifkan MFA semua akun (`UPDATE users SET mfa_secret = NULL, mfa_enabled_at = NULL`)
3. Generate kunci baru dan deploy
4. Minta pengguna setup MFA ulang

### 2.5 🔴 Jika kunci sudah bocor ke repo

```
1. JANGAN panic-commit "hapus kunci" — kunci tetap ada di git history
2. Rotasi kunci SEKARANG (§2.4) — anggap sudah diketahui pihak lain
3. Jalankan: git filter-repo atau BFG Repo Cleaner untuk hapus dari history
   (hati-hati: ini menulis ulang history; koordinasi dengan seluruh tim dulu)
4. Force-push ke semua remote HANYA setelah seluruh tim pull ulang
5. Catat insiden di CHANGELOG.md dengan tanggal
6. Jika `AI_PROVIDER_API_KEY` yang bocor: periksa tagihan API untuk penggunaan mencurigakan
```

---

## 3. 🗄️ Database dan Migrasi

### 3.1 🔴 Aturan wajib sebelum migrasi

**Jangan jalankan migrasi produksi sebelum:**
- [ ] Q-29a dijawab (engine DB target dan versi dikonfirmasi)
- [ ] Migrasi sudah diuji di environment staging dengan data nyata
- [ ] Backup snapshot diambil (lihat §3.2)
- [ ] Waktu rollback diestimasi dan prosedur rollback ditulis

**Migrasi yang perlu review manusia (tingkat risiko 1):**
- Perubahan tabel `users`, `audit_logs`, `ai_messages`, `sessions`
- Penambahan atau perubahan kolom yang menyimpan PII
- Migrasi yang melibatkan hapus kolom atau tabel
- Perubahan foreign key constraint

### 3.2 🟢 Prosedur backup sebelum migrasi

```bash
# Supabase: gunakan dashboard → Database → Backups → Create backup
# Atau via pg_dump (ganti nilai koneksi dari .env):
pg_dump "$DATABASE_URL" --no-owner --no-acl -F c -f backup-$(date +%Y%m%d-%H%M%S).dump

# Simpan backup di luar repo (jangan commit file .dump)
```

### 3.3 🟡 Peringatan skema saat ini (2026-12-09)

Skema Prisma di `MalangCity/prisma/schema/` **belum pernah dimigrasi ke database produksi**.
Status tiap gap:

| Gap | Status | Blokir build? |
|---|---|---|
| G-01: `UserRole` → `String` | ✅ Dipatch di `core.prisma` | Wajib migrate sebelum AK-03 build |
| G-02: hapus `largeTextMode` | ✅ Dipatch | Wajib migrate |
| G-04: hapus `guestKey` | ✅ Dipatch di `ai-guide.prisma` | Wajib migrate sebelum AK-01b build |
| G-05+G-06: kunci env | ✅ Ada di `env.ts` + `.env` | Sudah selesai |
| G-07: tabel baru Auth | ✅ Ditambah di `core.prisma` | Wajib migrate sebelum AK-01c/d/06/07/08 build |
| G-08: `subjectKey` → `userRef` | ✅ Dipatch di `ai-guide.prisma` | Wajib migrate sebelum AK-09 build |
| G-03: `preferredLocale` di DB | 🟡 Menunggu keputusan Hisyam | Belum blokir |
| G-09: format error response | 🟡 Menunggu keputusan Hisyam | Belum blokir |

```bash
# Generate dan jalankan migrasi dev (hanya di environment lokal/staging)
npx prisma migrate dev --name "s2-auth-tables" --config prisma7.config.ts

# JANGAN jalankan migrate dev di produksi — gunakan migrate deploy
npx prisma migrate deploy --config prisma7.config.ts
```

### 3.4 🔴 Tabel yang tidak boleh di-UPDATE atau DELETE langsung

| Tabel | Alasan | Cara modifikasi yang benar |
|---|---|---|
| `audit_logs` | I-4: append-only | Hanya INSERT; anonymize kolom `actor` via UPDATE khusus AK-10 |
| `listing_facts` | I-3: fakta append-only | Tambah baris baru + set `current_marker` lama ke NULL |
| `listing_opening_hours` | Sama dengan `listing_facts` | Sama |

---

## 4. 🔐 Autentikasi dan Sesi

### 4.1 🟡 Jebakan umum implementasi auth

| Jebakan | Yang benar |
|---|---|
| Simpan token sesi di JWT stateless | Gunakan tabel `sessions` di DB — sesi harus bisa dicabut (AK-06) |
| Simpan `users.id` mentah sebagai kunci kuota | Gunakan `user_ref` = HMAC(key, users.id) — bukan ID langsung (NFR-PRIV-03) |
| Cek peran hanya di middleware Next.js | Cek juga di lapisan servis — middleware bisa di-bypass (NFR-SEC-08) |
| Simpan OTP atau token verifikasi plaintext | Selalu hash sebelum simpan (bcrypt/Argon2 untuk OTP; SHA-256 untuk token acak) |
| Pesan error berbeda untuk "email tidak ada" vs "password salah" | Pesan harus identik — anti-enumeration (AK-08 FR-AK08-03) |
| `guestKey` atau sesi anonim untuk AI Guide | D2 FINAL melarang — 401 `auth_required` untuk request tanpa sesi |

### 4.2 📋 Ceklis sebelum PR auth baru

- [ ] Tidak ada token/secret di URL (path atau query string) — kecuali token verifikasi email dengan TTL pendek yang langsung dihapus setelah dipakai
- [ ] Cookie sesi: `HttpOnly`, `Secure`, `SameSite=Lax` (minimum)
- [ ] Rate limit aktif pada semua endpoint login dan OTP
- [ ] Tes: pesan error anti-enumeration (timing sama antara email dikenal/tidak dikenal)
- [ ] Tes: cabut sesi — cookie lama ditolak setelah logout
- [ ] Tes: akun tanpa verifikasi email tidak bisa login
- [ ] Tidak ada `console.log` yang bisa mencetak token, kode OTP, atau PII

### 4.3 🟢 Verifikasi env auth sebelum start

```bash
# Jalankan dari MalangCity/
npx tsx scripts/verify-env.ts

# Output yang diharapkan:
# ENV OK
# NODE_ENV: development
# NEXT_PUBLIC_APP_URL: http://localhost:3000
# DATABASE_URL set: true
# AI_DAILY_COST_CAP_IDR: 100000
# SUPABASE_SERVICE_ROLE_KEY length: <angka>
```

> ⚠️ `verify-env.ts` saat ini belum memeriksa `MALANG_USER_REF_KEY` dan `MALANG_MFA_KEY`.
> Lihat §4.4 untuk skrip verifikasi lengkap.

### 4.4 🟢 Verifikasi kunci auth (jalankan setelah clone atau rotasi kunci)

```bash
node -e "
const fs = require('fs');
const lines = fs.readFileSync('.env', 'utf8').split('\n');
const get = (k) => { const l = lines.find(x => x.startsWith(k+'=')); return l ? l.split('=')[1].replace(/\"/g,'') : ''; };
const k1 = get('MALANG_USER_REF_KEY');
const k2 = get('MALANG_MFA_KEY');
console.log('MALANG_USER_REF_KEY:', k1.length >= 32 ? '✓ OK ('+k1.length+' chars)' : '✗ KURANG PANJANG atau KOSONG');
console.log('MALANG_MFA_KEY:', k2.length >= 32 ? '✓ OK ('+k2.length+' chars)' : '✗ KURANG PANJANG atau KOSONG (opsional tapi diisi sebelum build MFA)');
"
```

---

## 5. 🤖 AI Guide — Penjaga Keamanan

### 5.1 Invarian yang WAJIB punya tes otomatis (tidak boleh dilanggar CI)

| ID | Invarian | Tes |
|---|---|---|
| I-1 | Hanya listing `published` + data terverifikasi yang tampil | Boot-check `is_dummy` di produksi |
| I-2 | Sumber dan tanggal di jawaban AI dirender server dari DB, bukan ditulis LLM | Set uji emas + validator klaim |
| I-3 | Fakta append-only — tidak ada UPDATE/DELETE di `listing_facts` | Tes arsitektur: role DB tidak punya UPDATE/DELETE |
| I-4 | `audit_logs` append-only | Sama |
| I-6 | Uang = integer rupiah; waktu = UTC | Tes serialisasi |
| I-7 | Konten pemilik tidak masuk `ai_visible` tanpa persetujuan kurator | Tes pipeline: teks mentah → tidak lolos |
| I-8 | Pencatatan chat fail-closed bila retensi belum dikonfigurasi | Tes: config kosong → 0 baris `ai_messages` |

### 5.2 🔴 Yang tidak boleh dilakukan pada pipeline AI

```
❌ Jangan kirim users.id, email, atau nama ke LLM sebagai bagian konteks
❌ Jangan tampilkan jawaban LLM sebelum validator klaim berjalan
❌ Jangan izinkan LLM menulis angka harga, jam, atau koordinat langsung ke respons
❌ Jangan memakai streaming sebelum validator selesai (KV-09)
❌ Jangan buat panggilan LLM setelah kuota/budget habis
❌ Jangan menyebut "pemandu resmi" atau "berlisensi" di teks produk (NFR-AI-08)
```

### 5.3 🟡 Saat menambah fakta baru ke pipeline

Setiap kali menambah `fact_key` baru ke `fact_definitions`:
1. Pastikan `ai_visible` di-set secara eksplisit (`true` atau `false`) — jangan biarkan default ambigu
2. Jika fakta mengandung data sensitif: `is_sensitive = true` → ditolak sampai ada keputusan hukum (I-5)
3. Pastikan `measurement_protocol` ditulis sebelum pencatatan lapangan dimulai (NFR-DATA-04)
4. Tambah kasus ke set uji emas untuk fakta baru tersebut

---

## 6. 🗂️ Log dan Observability

### 6.1 🔴 Yang tidak boleh ada di log

```
❌ IP mentah (hanya ip_hash)
❌ Token sesi (hanya session_id samar, bukan nilai token)
❌ Kode OTP atau token verifikasi email
❌ Email, nama, atau google_sub pengguna
❌ Teks pertanyaan AI mentah (hanya normalized_hash di unanswered_queries)
❌ Isi jawaban LLM mentah (hanya outcome enum + validator_result)
❌ Stack trace yang mengandung nama kolom DB atau nilai data
```

### 6.2 🟢 Yang boleh ada di log

```
✓ request_id (UUID, korelasi lintas layanan)
✓ user_ref (pseudonim; bukan users.id)
✓ outcome enum (answered / refused_no_data / refused_stale / dll.)
✓ latency_ms, token counts
✓ ip_hash (hash satu arah, bukan IP mentah)
✓ Pesan error generik tanpa data pengguna
```

### 6.3 📋 Ceklis sebelum menambah log statement baru

- [ ] Nilai yang dilog tidak mengandung PII (email, nama, phone, koordinat akurat)
- [ ] Token/secret tidak tercetak bahkan dalam mode development
- [ ] Log level sesuai: `error` untuk kegagalan yang perlu tindakan; `warn` untuk degradasi; `info` untuk event penting; `debug` untuk development saja
- [ ] Log `debug` dimatikan di produksi (`NODE_ENV=production`)

---

## 7. 🚀 Deployment dan Pra-Demo

### 7.1 🔴 Gerbang wajib sebelum deploy ke environment publik

Jangan deploy ke produksi/staging publik sebelum semua item ini selesai:

- [ ] **Q-29a** dijawab: engine DB, versi, dan kuota LLM dikonfirmasi
- [ ] **Q-30** dijawab: kebijakan retensi log chat (ahli hukum) — tanpa ini, `ai_messages` tidak boleh disimpan (I-8 fail-closed)
- [ ] **Q-55** ditinjau ahli hukum: syarat usia pengguna (sulit dibalik)
- [ ] Migrasi skema diuji di staging (bukan hanya `prisma migrate dev`)
- [ ] `is_dummy = true` tidak ada di data produksi (boot-check I-1)
- [ ] `show_hard_stale` = false di konfigurasi produksi (D4, fail-closed)
- [ ] Semua kunci kriptografi terisi dan panjangnya ≥ 32 byte
- [ ] Tidak ada `console.log` yang tertinggal di kode produksi
- [ ] Rate limit login dan kuota AI diuji di staging

### 7.2 🟢 Urutan deploy aman

```
1. Backup database (§3.2)
2. Jalankan migrasi di staging → verifikasi 5 menit
3. Jalankan tes smoke (login, kuota AI, hapus akun)
4. Deploy ke produksi
5. Jalankan tes smoke lagi
6. Monitor log 15 menit pertama
7. Jika ada error kritis → rollback ke versi sebelumnya
```

### 7.3 🟡 Lingkungan yang perlu kunci terpisah

| Lingkungan | Kunci | Catatan |
|---|---|---|
| Lokal developer | Nilai unik per developer | Jangan bagikan antar mesin |
| Staging | Nilai unik, berbeda dari produksi | Rotasi bebas |
| Produksi | Nilai paling aman, akses terbatas | Simpan di secret manager |
| CI/CD | Inject via secret CI (GitHub Actions secrets, dll.) | Jangan hardcode di workflow YAML |

---

## 8. 🆘 Respons Insiden

### 8.1 Klasifikasi insiden

| Level | Contoh | Respons pertama |
|---|---|---|
| 🔴 Kritis | Kunci bocor ke repo; data pengguna bocor; `ai_messages` tersimpan tanpa kebijakan retensi | Rotasi kunci sekarang + notif Hisyam |
| 🟠 Tinggi | LLM menjawab tanpa grounding; kuota tidak terbatas; login bypass | Matikan fitur terdampak via kill switch (AK-03/S3) |
| 🟡 Sedang | Rate limit tidak aktif; email verifikasi gagal terkirim; sesi tidak kedaluwarsa | Catat issue + hotfix dalam 24 jam |
| 🟢 Rendah | Pesan error terlalu verbose; log level salah | Catat + perbaiki di sprint berikutnya |

### 8.2 🔴 Kill switch — cara mematikan AI Guide tanpa mematikan direktori

```
1. Set env: AI_GUIDE_ENABLED=false (bila sudah ada config key-nya)
   ATAU
2. Di Supabase/DB: UPDATE config SET value = 'false' WHERE key = 'ai_guide_enabled'
   ATAU (darurat)
3. Blokir endpoint /api/v1/guide/messages di layer reverse proxy/firewall

Direktori (GET /api/v1/listings) tetap berjalan.
```

### 8.3 🟢 Ceklis pasca-insiden

- [ ] Rotasi semua kunci yang mungkin terdampak
- [ ] Periksa `audit_logs` untuk aktivitas mencurigakan (IP aneh, waktu tidak wajar)
- [ ] Periksa `unanswered_queries` — ada pola injeksi yang berhasil?
- [ ] Catat kronologi insiden di CHANGELOG.md (tanggal, dampak, tindakan)
- [ ] Evaluasi apakah perlu notifikasi pengguna (tanya ahli hukum jika PII terlibat)

---

## 9. 📦 Dependensi dan Paket

### 9.1 🔴 Aturan penambahan paket npm baru

```
1. Verifikasi nama paket di npmjs.com — AI coding agent bisa mengarang nama paket
2. Cek versi aktual (jangan pakai versi yang AI sebut tanpa verifikasi)
3. Cek jumlah download mingguan dan tanggal last publish — hindari paket abandoned
4. Jalankan: npm audit setelah install
5. Catat paket baru di PR description dengan alasan dan versi
```

### 9.2 🟡 Paket yang belum dipilih dan wajib diverifikasi sebelum dipakai

| Fungsi | Status | Catatan |
|---|---|---|
| Library auth (Q-65) | Belum dipilih | `iron-session` / `next-auth` v5 — cek registry |
| Library TOTP (AK-07) | Belum dipilih | `otplib` atau lainnya — cek registry npm + packagist |
| Penyedia email OTP (Q-64) | Belum dipilih | Bergantung Q-29 (Biru Kreatif) |
| Penyedia LLM (Q-29) | Belum dipilih | Bergantung fasilitas Biru Kreatif |

---

## 10. 🔄 Portabilitas ke Laravel (Pengingat)

Saat menulis modul domain baru, selalu tanya: *"Apakah ini bisa dipakai ulang di Laravel?"*

| Boleh di modul domain | Tidak boleh di modul domain |
|---|---|
| TypeScript murni, tanpa import | Import dari `next/`, `react`, `@prisma/client` |
| Input/output via interface/parameter | Langsung akses DB lewat `prisma.*` |
| Fixture JSON yang bisa dibaca PHP | Mock yang hanya jalan di Jest |
| Logika bisnis murni | Server Action Next.js sebagai satu-satunya jalur |

File domain: `src/modules/auth/domain/*.ts`
File infrastruktur (boleh pakai Next/Prisma): `src/modules/auth/infra/*.ts`, `src/modules/auth/repositories/*.ts`

Pemetaan lengkap: lihat `catalog/S2-akun.md` §K dan MAPPING.md (dibuat saat implementasi AK-01a mulai).

---

## Changelog

| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-12-09 | Dokumen awal: 10 bagian (prinsip, kunci, DB/migrasi, auth, AI, log, deploy, insiden, paket, portabilitas) |
