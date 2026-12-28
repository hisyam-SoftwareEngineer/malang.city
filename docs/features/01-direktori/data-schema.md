---
doc: docs/features/01-direktori/data-schema.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Skema DB direktori; menulis migrasi; memahami relasi antar tabel listing
sumber: docs/tech/audit-teknis-schema.md §A.4.2–§A.4.4
---

# Direktori — Skema Data

> **Sumber kebenaran skema:** `docs/tech/audit-teknis-schema.md` §A.4.3.
> File ini adalah ringkasan untuk referensi cepat — jika ada konflik, audit-teknis-schema.md menang.

---

## Tabel Utama

### `listings`
Satu baris per tempat/usaha.

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | CUID | — |
| `slug` | TEXT UNIQUE | URL-friendly name |
| `category_id` | FK → `categories` | — |
| `district_id` | FK → `districts` | Kecamatan (Klojen dst.) |
| `name` | TEXT | — |
| `address_text` | TEXT | — |
| `lat` / `lng` | DECIMAL(10,7) | Tidak kedaluwarsa otomatis |
| `public_phone` | TEXT nullable | — |
| `public_whatsapp` | TEXT nullable | — |
| `publish_state` | TEXT | `draft` / `review` / `published` / `suspended` / `archived` |
| `is_dummy` | BOOLEAN | **Harus false di produksi** (boot-check I-1) |
| `row_version` | INT | Optimistic lock untuk 3 editor bersamaan |

### `listing_facts`
Satu baris per fakta per listing. **Append-only** (I-3).

| Kolom | Tipe | Catatan |
|---|---|---|
| `listing_id` | FK → `listings` | — |
| `fact_key` | TEXT | Slug dari `fact_definitions` |
| `value_*` | Tipe sesuai definisi | Satu kolom nilai per tipe data |
| `context_note` | TEXT nullable | Catatan konteks pencatat |
| `verification_id` | FK NOT NULL → `verification_visits` | Wajib ada |
| `observed_at` | TIMESTAMPTZ | Waktu pencatatan |
| `current_marker` | INT nullable | **1 = aktif; NULL = riwayat** |
| `reviewed_by` / `reviewed_at` | FK / TIMESTAMPTZ | — |

**Unique constraint:** `(listing_id, fact_key, current_marker)` — NULL dianggap berbeda
di MySQL/PostgreSQL/SQLite, sehingga portabel tanpa partial index.

**Cara koreksi fakta:** INSERT baris baru + UPDATE baris lama `current_marker = NULL`.
Jangan DELETE atau UPDATE nilai.

### `listing_opening_hours`
Jam buka per hari. Boleh beberapa baris per hari (jam terbelah). **Append-only**.

| Kolom | Tipe | Catatan |
|---|---|---|
| `day_of_week` | INT (ISO) | 1=Senin, 7=Minggu |
| `opens_at` / `closes_at` | TIME (WIB lokal) | — |
| `closes_next_day` | BOOLEAN | Untuk yang lewat tengah malam |
| `is_closed` | BOOLEAN | Tutup di hari itu |
| `verification_id` | FK NOT NULL | — |
| `observed_at` | TIMESTAMPTZ | — |
| `current_marker` | INT nullable | Sama dengan `listing_facts` |

> Libur tidak dimodelkan. AI harus berkata "jam reguler" bukan asumsi tutup/buka saat libur.

### `listing_translations`
Terjemahan per field per locale.

| Kolom | Tipe | Catatan |
|---|---|---|
| `listing_id` | FK | — |
| `field` | TEXT | Nama field yang diterjemahkan |
| `locale` | TEXT | `id` / `en` / dll. |
| `text` | TEXT | Konten |
| `origin` | TEXT | `human` / `machine` |
| `source_hash` | TEXT | Hash konten sumber — untuk invalidasi cache |
| `model_id` | TEXT nullable | Model yang menerjemahkan (bila machine) |
| `translated_at` | TIMESTAMPTZ | — |

Konten Indonesia disimpan sebagai `locale=id`. Terjemahan mesin **wajib berlabel** "terjemahan otomatis".

### `listing_media`
Foto dan media.

| Kolom | Catatan |
|---|---|
| `sha256` | Deduplication |
| `alt_text_id` / `alt_text_en` | WCAG — wajib diisi |
| `purpose` | Fungsi foto (cover, interior, menu, dll.) |
| `verification_id` | FK — foto dari kunjungan mana |
| `privacy_reviewed_by` / `at` | Harus ada sebelum `is_public = true` |
| `is_public` | Hanya true bila consent `publish_photos` aktif **dan** privasi sudah direview |

---

## Tabel Referensi

| Tabel | Isi |
|---|---|
| `districts` | Kecamatan (Klojen, Blimbing, dll.) |
| `categories` | Kategori listing (kuliner, penginapan, dll.) |
| `tags` | Tag bebas |
| `listing_tag` | Relasi many-to-many listing ↔ tag |
| `fact_definitions` | Definisi tiap `fact_key`: tipe data, TTL, `ai_visible`, `filterable`, `is_sensitive` |

---

## Tabel Verifikasi & Tata Kelola

| Tabel | Isi |
|---|---|
| `verification_visits` | Tiap kunjungan verifikasi: metode, petugas, tanggal, biaya, waktu per langkah |
| `listing_consents` | Consent pemilik usaha: `verify`, `publish_text`, `publish_photos` |
| `change_requests` | Usulan koreksi dari pemilik; payload JSON; status `pending/approved/rejected/needs_visit` |
| `online_claim_checks` | Verifikasi silang dengan sumber online (statistik H-01) |

---

## Invarian Skema (Wajib Dipatuhi)

| I | Aturan | Dampak bila dilanggar |
|---|---|---|
| I-1 | `is_dummy = true` → tidak tampil di produksi; boot-check | Data uji bocor ke pengguna nyata |
| I-3 | `listing_facts` append-only | Riwayat fakta hilang; tidak bisa audit |
| I-6 | Uang = integer rupiah; waktu = UTC; jam operasional = TIME WIB | Konversi salah; bug kesegaran |

---

## Status Kesegaran (Dihitung, Tidak Disimpan — I-3)

```
observed_at + soft_ttl_days < now()  → soft_stale  (tampil dengan peringatan)
observed_at + hard_ttl_days < now()  → hard_stale  (dianggap tidak ada, kecuali saklar)
verification_id NULL                 → incomplete
```

TTL default [Asumsi; pemilik: Hisyam]:
- Jam buka / harga: 30 hari soft, 90 hari hard
- Kenyamanan fisik / halal: 180 hari soft, 365 hari hard
- Koordinat / alamat: tidak kedaluwarsa otomatis
