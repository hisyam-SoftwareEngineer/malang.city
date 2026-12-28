---
doc: docs/features/01-direktori/features.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Cek fitur apa saja yang ada di direktori; mau tahu status dan prioritasnya
sumber: dokumentasi_proyek_malang_city_v1_3.md §8A; docs/product/katalog-fitur.md §A2
---

# Direktori — Daftar Fitur

## Fitur R0 (MVP Demo)

| ID | Fitur | Deskripsi | Spec/Kartu |
|---|---|---|---|
| W-01 | Direktori tempat/usaha | 25–30 listing nyata Klojen; wisata, kuliner, kafe, penginapan, heritage, UMKM, jasa | S4 (belum ada) |
| W-02 | Halaman listing | Foto asli, jam buka, harga, peta, kontak, sumber & tanggal verifikasi | S4 (belum ada) |
| W-03 | Pencarian dan filter | Buka sekarang (dari jam fresh/soft_stale), halal, parkir, kenyamanan lansia, kategori | S4 (belum ada) |
| W-04 | Verifikasi & kedaluwarsa otomatis | Status: fresh/soft_stale/hard_stale/incomplete; peringatan otomatis | S4 (belum ada) |
| W-05 | Info kenyamanan fisik dasar | Catatan faktual: tangga/lantai, tempat duduk, toilet, jarak parkir/drop-off | S4 (belum ada) |
| W-09 | Dwibahasa ID/EN | Terjemahan AI dengan cache; label "terjemahan otomatis"; sumber Indonesia = `locale=id` | S4 (belum ada) |
| W-11 | Navigasi wilayah | Fokus Klojen; siap diperluas ke 5 kecamatan Kota Malang | S4 (belum ada) |

## Fitur R1+ (Pasca-Demo)

| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| W-06 | Itinerary dan rute | Itinerary sehari, rute kuliner & heritage | P1 |
| W-07 | Kalender event | Event lewat → diarsipkan otomatis | P1 |
| W-12 | SEO lokal | Data terstruktur LocalBusiness | P1 |
| W-13 | Kurasi tematik | Rute kuliner, heritage, kampung tematik | P1 |
| W-08 | Info transportasi/parkir | Angkot, area padat | P2 |
| W-10 | Ulasan terautentikasi | Hanya pengguna terverifikasi; tiap rating bersumber | P2 |
| W-14 | Fitur mahasiswa/pendatang | Kos, kuliner murah, layanan kampus | P2 (Ide) |

## Catatan Penting

- **W-03 "buka sekarang"** hanya bisa akurat bila data jam buka berstatus `fresh` atau
  `soft_stale` — jika `hard_stale`, filter tidak bisa dipakai (FR24 S5, NFR-DATA-01)
- **W-07 vs E-01** — ada potensi duplikat "kalender event"; putuskan satu (K-8 di KATALOG)
- Foto: kompresi di server, EXIF dibuang (NFR-DATA-08); hanya tampil bila `consent publish_photos` aktif
- Koordinat: `DECIMAL(10,7)`, tidak kedaluwarsa otomatis — tapi perlu protokol ukur
