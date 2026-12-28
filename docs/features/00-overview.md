---
doc: docs/features/00-overview.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan — dirangkum dari dokumentasi_proyek_malang_city_v1_3.md
baca-bila: Orientasi proyek; pertanyaan "ini untuk siapa?"; memulai sesi baru
---

# malang.city — Gambaran Proyek

## Apa ini?

Platform digital untuk **Kota Malang** dengan dua nilai inti:
1. **Direktori terverifikasi** — data tempat/usaha yang dicek langsung, bukan dikumpulkan otomatis
2. **AI Guide (RAG)** — pemandu percakapan berbasis data terverifikasi, bukan pengetahuan umum LLM

Independen dari pemerintah, bukan kanal resmi, bukan pesaing SAMBAT Online.

---

## Segmen Pengguna Utama

| Segmen | Kebutuhan inti | Prioritas riset |
|---|---|---|
| Wisatawan mancanegara | Panduan dalam bahasa sendiri, info lokal akurat | K1 (utama) |
| Wisatawan luar daerah | Rekomendasi dan navigasi terverifikasi | K1 |
| Wisatawan lansia + pendamping | Antarmuka sangat sederhana, info kenyamanan fisik | K2/K3 (KRITIS Q-59) |
| Perantara (hotel, homestay, agen) | QR/tautan untuk tamu — kurangi pertanyaan berulang | K5 (kandidat pembayar B2B) |
| Pelaku UMKM/usaha wisata Klojen | Terlihat akurat, terverifikasi, terjemahan Inggris | Pembayar paket tenant |

Segmen **warga & komunitas** (pelaporan masalah kota) ada tetapi dibekukan s/d pasca-demo.

---

## Target Demo — Januari 2027

**Satu alur utuh yang bisa didemonstrasikan:**
- 25–30 listing terverifikasi nyata di **Kecamatan Klojen**
- AI Guide (RAG) yang menjawab hanya dari data tersebut
- Login pengguna (Google) + kuota AI per akun

Tim inti: 3 orang. Tenggat: ~5 minggu dari Desember 2026.

---

## Keputusan Final (tidak boleh dilanggar)

Sumber: `dokumentasi_proyek_malang_city_v1_3.md` Bagian 4. Hanya Hisyam yang bisa mengubahnya.

| ID | Keputusan | Dampak |
|---|---|---|
| — | Fokus Kota Malang; Klojen sebagai contoh awal | Bukan Malang Raya |
| — | Wisatawan = segmen pengguna utama | UI berpusat pada wisata |
| — | AI Guide masuk MVP pertama | Direktori terverifikasi adalah prasyaratnya |
| — | Ruang Laporan: minimal 10 orang untuk membuat ruang | — |
| — | Pembayar: pelaku usaha + sponsor; wisatawan bisa bayar via freemium/subscription | Belum diimplementasi di R0 |
| D2 FINAL | AI Guide **hanya untuk pengguna SUDAH LOGIN** | Tanpa akses anonim; friksi lansia = risiko KRITIS (Q-59) |
| D3 | Navigasi via **Google Maps URLs** dari koordinat | Bukan rute dari LLM |
| D4 | `show_hard_stale` **default false** | Data kedaluwarsa tidak ditampilkan kecuali saklar aktif |
| D1 | Konteks AI Guide **stateless N=3** | Klien kirim 3 pasangan konteks tiap request |

---

## Keputusan Kerja (Usulan — menunggu ratifikasi Hisyam)

| ID | Isi |
|---|---|
| D2a | **Progressive disclosure untuk QR concierge (Q-59, D2 FINAL pelunakan terbatas):** Sesi anonim HANYA diizinkan bila pengguna datang lewat referral code dengan `referral_sources.type IN ('hotel','homestay','agent')`. Satu kuota AI gratis per sesi anonim (`AI_ANON_QUOTA`, default 1). Setelah kuota habis: `outcome: 'auth_required'` + inline banner konversi (teks: `ai.anonQuotaReached`). Sesi anonim diidentifikasi via `anonSessionHash` (HMAC-SHA256 dari referral code, kunci `MALANG_USER_REF_KEY`), kedaluwarsa di `anonExpiresAt`. Tidak ada kuota berbasis `ip_hash`. Direktori tetap terbuka tanpa login. D2 FINAL (login wajib untuk akun penuh) tidak berubah. |
| D5 | Default untuk Q-42/Q-50/Q-52/Q-53/Q-54 pakai nilai S5 §G |
| Pembekuan | S7 (pelaporan), S8 (ruang laporan), S10 (notifikasi) tidak dikerjakan s/d pasca-demo |
| Stack MVP | Next.js 16.4.6 + Prisma 7.10.1 + PostgreSQL (aset portabel ke Laravel) |
| Q-65 **RATIFIED 2026-12-23** | Auth = custom opaque session tokens — token ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hash SHA-256 di tabel `sessions`; tanpa next-auth/JWT; JWT stateless ditolak (FR-AK06-04). Unblocks AK-01a, AK-01b, AK-01d, AK-06, AK-07. |
| Q-39/Q-40 | Reserved-empty; Q baru mulai Q-66 |

---

## Status Open Question Kritis

| Q | Pertanyaan | Blokir apa |
|---|---|---|
| Q-59 | Ambang friksi login — >50% peserta uji K2/K3 gagal? | Tinjau ulang D2 FINAL |
| Q-29a | Engine DB target + kuota LLM Biru Kreatif | Migrasi ke produksi |
| Q-30 | Retensi log chat (ahli hukum) | `ai_messages` tidak boleh disimpan sampai dijawab |
| Q-55 | Syarat usia 18+ dan dasar pemrosesan (ahli hukum) | Peluncuran publik |
| ~~Q-65~~ | ~~Library auth Next.js MVP~~ | **RESOLVED 2026-12-23** — custom opaque session tokens (tabel `sessions`, cookie `HttpOnly; Secure; SameSite=Lax`, token opaque ≥32 byte, hash SHA-256); tanpa next-auth/JWT; unblocks AK-01a, AK-01b, AK-01d, AK-06, AK-07. Lihat ADR-001 dan `docs/features/03-akun/overview.md`. |
| ~~K-baru-01~~ | ~~Codebase `MalangCity/` diterima sebagai sah?~~ | **RESOLVED 2026-12-23** — codebase diterima; lihat `docs/decisions/ADR-001-codebase-malangcity.md`. |

---

## Arsitektur Tingkat Tinggi

```
Pengguna (browser/mobile)
    │
    ├─ Direktori (listings) ──── tanpa login ──── data terverifikasi
    │
    ├─ AI Guide ────────────── WAJIB LOGIN ─────── RAG dari direktori
    │                                               kuota per user_ref
    │
    └─ Admin / Kurator ───────── login staf ─────── verifikasi listing
                                                     RBAC 4 peran

Stack MVP: Next.js 16.4.6 (App Router) + Prisma 7 + PostgreSQL (Supabase)
Stack Final: Laravel (portabel; aset domain dipertahankan)
```

---

## Prinsip Desain yang Tidak Boleh Dilanggar

1. **Data nyata, bukan data uji** — `is_dummy = true` tidak boleh ada di produksi (I-1)
2. **Sumber selalu tampil** — LLM tidak boleh menulis sumber atau tanggal sendiri (I-2)
3. **Fakta append-only** — tidak ada UPDATE/DELETE di `listing_facts` atau `audit_logs` (I-3, I-4)
4. **Kuota fail-closed** — tanpa konfigurasi = tolak, bukan layani tanpa batas (NFR-L-AI-03)
5. **Netralitas AI** — urutan rekomendasi tidak dipengaruhi status bayar tenant (A-09)
6. **IP tidak disimpan** — hanya `ip_hash` di mana pun (NFR-PRIV-11)

---

*Untuk detail per fitur: lihat `docs/features/01-*/` sampai `06-*/`. Untuk keputusan lengkap: `dokumentasi_proyek_malang_city_v1_3.md` Bagian 4.*
