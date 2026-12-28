---
doc: docs/features/01-direktori/user-stories.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Verifikasi AC sesuai user need; menyusun test cases direktori
sumber: docs/product/user-stories.md; dokumentasi_proyek_malang_city_v1_3.md §8A
---

# Direktori — User Stories

## R0 (MVP Demo)

| ID | Story | Fitur |
|---|---|---|
| US-01 | Sebagai pengunjung, saya ingin mencari tempat berdasarkan kategori dan kecamatan (Klojen), supaya menemukan tempat yang relevan dengan cepat | W-01, W-03 |
| US-02 | Sebagai pengunjung, saya ingin melihat status verifikasi dan tanggal terakhir diverifikasi, supaya saya tahu datanya masih akurat | W-02, W-04 |
| US-03 | Sebagai pengunjung, saya ingin memfilter tempat (buka sekarang, halal, kenyamanan fisik lansia, parkir), supaya hasil sesuai kebutuhan saya | W-03 |
| US-11 | Sebagai admin, saya ingin melihat log audit setiap perubahan status, supaya ada jejak yang bisa dipertanggungjawabkan | W-04 (admin side) |
| US-13 | Sebagai pengguna, saya ingin mengganti bahasa antarmuka antara Indonesia dan Inggris | W-09 |
| US-17 | Sebagai wisatawan, saya ingin AI Guide menjawab hanya berdasarkan data terverifikasi dan menunjukkan sumber serta tanggal ceknya | W-02, W-04 (prasyarat AI Guide) |
| US-18 | Sebagai wisatawan lansia, saya ingin melihat info kondisi fisik suatu tempat | W-05 |
| US-21 | Sebagai wisatawan, saya ingin AI Guide menerjemahkan konten lokal ke bahasa saya dengan cepat | W-09 |
| US-22 | Sebagai tim produk, saya ingin melihat data pertanyaan yang tidak terjawab AI, supaya tahu data tempat mana yang harus diprioritaskan | AD-03 (terkait direktori) |

## R1+ (Referensi)

| ID | Story | Prioritas |
|---|---|---|
| US-04 | Pemilik usaha mengklaim atau memperbarui listing | P0 dasar / P1 penuh |
| US-25 | Tenant melihat performa listing (klik, tanya AI) | P1 |

## Catatan Keterlacakan

- US-01..US-03 adalah **acceptance criteria utama** untuk W-01..W-04 — semua harus hijau sebelum demo
- US-13 mensyaratkan W-09 selesai; W-09 mensyaratkan `listing_translations` dengan `source_hash` valid
- US-18 mensyaratkan W-05 yang didukung `fact_definitions` dengan `fact_key` kenyamanan fisik
- Filter "buka sekarang" (US-03) hanya akurat bila data jam berstatus `fresh` atau `soft_stale`
