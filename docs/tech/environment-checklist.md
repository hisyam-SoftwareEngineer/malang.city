---
doc: docs/tech/environment-checklist
rev: 0.1
tanggal: 2026-12-23
status: Usulan (belum diperiksa Hisyam)
pemilik: Hisyam
tujuan: >
  Checklist infrastruktur yang wajib dikonfirmasi Hisyam sebelum go-live R0.
  Mencakup database, penyedia LLM, kuota token, batas laju, backup, dan akses migrasi.
---

# Checklist Lingkungan — Infrastruktur R0

Checklist ini ditujukan kepada **Hisyam** selaku pemilik proyek dan keputusan infrastruktur.
Setiap baris harus diisi sebelum demo Januari 2027. Kolom **Status** diisi: `✅ OK`, `⚠️ Perlu tindak lanjut`, atau `❌ Belum`.

## 1. Database

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Engine database | ❌ Belum | — | Konfirmasi: PostgreSQL atau Supabase Postgres? Versi mayor? |
| Versi PostgreSQL | ❌ Belum | — | Minimal 15 direkomendasikan untuk fitur JSON dan partisi |
| Connection string (`DATABASE_URL`) | ❌ Belum | — | Format: `postgresql://user:pass@host:5432/db?schema=public` |
| Supabase project URL | ❌ Belum | — | `NEXT_PUBLIC_SUPABASE_URL` |
| Supabase anon key | ❌ Belum | — | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Supabase service role key | ❌ Belum | — | `SUPABASE_SERVICE_ROLE_KEY` — simpan di secret manager, JANGAN di repo |
| Akses migrasi (`prisma migrate deploy`) | ❌ Belum | — | Apakah role DB punya hak DDL? Siapa yang menjalankan migrasi di produksi? |
| Backup otomatis | ❌ Belum | — | Frekuensi backup dan retensi (mis. harian, 7 hari)? Siapa yang memverifikasi restore? |
| Region/datacenter | ❌ Belum | — | Pilih region terdekat pengguna (Asia Tenggara) untuk latensi |

## 2. Penyedia LLM

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Nama penyedia | ❌ Belum | — | Contoh: OpenAI, Azure OpenAI, Groq, Together AI, dsb. (Q-29a) |
| Model yang digunakan | ❌ Belum | — | `AI_PROVIDER_MODEL` — mis. `gpt-4o-mini`, `llama-3-8b` |
| Base URL endpoint | ❌ Belum | — | `AI_PROVIDER_BASE_URL` — format OpenAI-compatible, mis. `https://api.openai.com/v1` |
| API key tersedia | ❌ Belum | — | `AI_PROVIDER_API_KEY` — simpan di secret manager |
| Format endpoint OpenAI-compatible | ❌ Belum | — | Konfirmasi: `/chat/completions` tersedia di URL di atas? |
| Harga per 1.000 token (input/output) | ❌ Belum | — | Diperlukan untuk kalibrasi `AI_DAILY_COST_CAP_IDR` (Q-04) |

## 3. Kuota Token Harian

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Kuota per akun per hari | ❌ Belum | 20 [Asumsi] | `AI_DAILY_QUOTA` — validasi angka dari log uji coba (Q-04) |
| Budget biaya global harian (IDR) | ❌ Belum | Rp 100.000 [Asumsi] | `AI_DAILY_COST_CAP_IDR` — circuit breaker jika budget habis |
| Jendela reset kuota | ❌ Belum | 00:00 WIB [Asumsi] | Konfirmasi zona waktu reset dengan Hisyam |
| Mekanisme penghitung kuota | ❌ Belum | — | Redis/Upstash atau tabel DB? Driver cache harus dikonfirmasi (Q-29a) |

## 4. Batas Laju (Rate Limit) IP

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Rate limit IP (abuse protection) | ❌ Belum | — | Hanya perlindungan penyalahgunaan, BUKAN kuota per IP (D2 FINAL) |
| Batas request per menit per IP | ❌ Belum | — | Angka dari penyedia hosting atau konfigurasi reverse proxy |
| Layanan rate-limit eksternal | ❌ Belum | — | Apakah memakai Vercel Edge, Cloudflare, atau lainnya? |

## 5. Backup dan Pemulihan

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Jadwal backup database | ❌ Belum | — | Harian minimum; konfirmasi dengan tim Supabase/hosting |
| Retensi backup | ❌ Belum | — | Berapa hari? Minimum 7 hari untuk R0 |
| Prosedur restore pernah diuji | ❌ Belum | — | Wajib diuji setidaknya sekali sebelum go-live |
| Backup konfigurasi environment | ❌ Belum | — | Secret (API key, kunci HMAC) disimpan di mana selain `.env`? |
| Pemulihan kunci HMAC (`MALANG_USER_REF_KEY`) | ❌ Belum | — | Jika hilang, semua `user_ref` tidak dapat direkonstruksi |

## 6. Akses Migrasi Database

| Item | Status | Nilai | Catatan |
|---|---|---|---|
| Siapa yang menjalankan `prisma migrate deploy` di produksi | ❌ Belum | — | Harus ada SOP tertulis |
| Role database untuk migrasi | ❌ Belum | — | Apakah memakai role terpisah dengan hak DDL terbatas? |
| Rollback migrasi | ❌ Belum | — | Prisma tidak mendukung rollback otomatis; apakah ada skrip SQL manual? |
| Akses `listing_facts` dan `listing_opening_hours` | ❌ Belum | — | Role aplikasi TIDAK boleh punya UPDATE/DELETE pada tabel ini (I-3) |
| Validasi skema sebelum deploy | ❌ Belum | — | `npx prisma validate` harus exit 0 sebelum setiap deploy |

---

## Cara menggunakan checklist ini

1. Isi kolom **Nilai** dengan nilai aktual (bukan asumsi).
2. Ubah **Status** ke `✅ OK` bila nilai sudah dikonfirmasi dan aman.
3. Baris dengan status `❌ Belum` pada hari demo = **blokir demo**.
4. Simpan nilai sensitif (API key, kunci HMAC) di secret manager — JANGAN tulis di berkas ini.

*Rev 0.1 — 2026-12-23. Dibuat oleh sesi agen atas delegasi pemilik; menunggu ratifikasi Hisyam.*
