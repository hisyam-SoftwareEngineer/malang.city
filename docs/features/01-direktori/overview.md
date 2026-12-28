---
doc: docs/features/01-direktori/overview.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Mulai mengerjakan S4 Direktori; pertanyaan "apa masalah yang dipecahkan direktori?"
---

# Direktori — Overview

## Problem Statement

Wisatawan Malang — terutama mancanegara, luar daerah, dan lansia — tidak punya sumber informasi
yang bisa dipercaya. Data di Google Maps, TripAdvisor, dan media sosial:
- Tidak ada tanggal pengecekan — tidak ketahuan apakah info masih berlaku
- Tidak ada protokol verifikasi — siapa pun bisa edit atau klaim
- Tidak mencakup atribut lokal spesifik (halal, kenyamanan fisik lansia, parkir motor)
- Konten bahasa Indonesia yang tidak diterjemahkan ke Inggris secara andal

**Pembelajaran dari batu.city** (tinjauan 17 Nov 2026): data uji bocor ke produksi, event
kedaluwarsa tetap tampil, rating tanpa sumber, klaim "resmi" padahal independen.
malang.city harus menjadikan verifikasi dan kedaluwarsa otomatis sebagai fitur inti, bukan fitur tambahan.

---

## Jobs To Be Done (Hipotesis — belum divalidasi semua)

| Siapa | JTBD | Hipotesis |
|---|---|---|
| Wisatawan mancanegara | "Ketika tiba di Malang, saya ingin tahu tempat makan halal yang buka sekarang, supaya tidak buang waktu jalan ke tempat yang tutup" | H-02, H-07 |
| Wisatawan lansia | "Ketika merencanakan kunjungan, saya ingin tahu apakah ada tangga atau tempat duduk, supaya saya tidak kelelahan atau tersandung" | H-06 |
| Perantara (hotel/agen) | "Ketika tamu bertanya tempat makan sekitar, saya ingin mengirim tautan terpercaya, supaya tidak harus menjawab berulang tiap hari" | H-09, K5 |
| Tim verifikasi | "Ketika mencatat data lapangan, saya ingin formulir yang menuntun saya konsisten, supaya 3 pencatat menghasilkan data yang bisa dibandingkan" | OB-2 |

---

## Cakupan R0 (MVP Demo Januari 2027)

**In:**
- 25–30 listing terverifikasi nyata di **Kecamatan Klojen**
- Kategori: wisata, kuliner, kafe, penginapan/homestay, heritage, kampung tematik, UMKM, jasa wisata
- Halaman listing: foto asli, jam buka, harga, peta, kontak, sumber & tanggal verifikasi
- Pencarian dan filter: buka sekarang, halal, kenyamanan lansia, parkir, kategori
- Status verifikasi otomatis (fresh / soft_stale / hard_stale / incomplete)
- Info kenyamanan fisik dasar (tangga/lantai, tempat duduk, toilet, jarak parkir)
- Dwibahasa ID/EN (terjemahan mesin untuk konten Indonesia, berlabel "terjemahan otomatis")

**Out (R0):**
- Itinerary dan rute (W-06, R1)
- Kalender event (W-07, R1)
- Ulasan terautentikasi (W-10, P2)
- Cakupan luar Klojen / luar Kota Malang

---

## Prinsip Kunci Direktori

1. **Verifikasi manusia, bukan scraping** — semua data dari kunjungan langsung (on-site),
   telepon, atau konfirmasi pemilik; bukan diambil otomatis dari sumber lain
2. **Sumber dan tanggal selalu tampil** — setiap fakta punya `verification_id` dan `observed_at`
3. **Kedaluwarsa otomatis** — jam/harga 30/90 hari soft/hard-stale; koordinat tidak kedaluwarsa
4. **Fakta append-only** — koreksi = baris baru + `current_marker` lama di-null-kan (I-3)
5. **Direktori dibaca tanpa login** — tidak butuh akun untuk melihat listing

---

## Hubungan dengan Modul Lain

- **AI Guide** mengambil data dari direktori (tabel `listing_facts`, `listing_opening_hours`)
  via field `ai_visible`. Direktori adalah prasyarat AI Guide.
- **Tenant** bisa mengklaim dan memperbarui listing miliknya lewat `change_requests`.
- **Admin/Kurator** memverifikasi dan menerbitkan listing.

---

*Lanjut: `features.md` untuk daftar fitur; `data-schema.md` untuk skema DB.*
