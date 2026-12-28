---
doc: docs/ideation/01-visi-misi.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation
baca-bila: Orientasi arah jangka panjang; menyusun pitch; menyusun pesan merek
induk: docs/ideation/00-root.md
---

# Cabang 1 — Visi & Ambisi

Kembali ke akar: `00-root.md`. Tetangga: `02-pasar-dan-pengguna.md`,
`10-ekspansi-dan-opsi.md`.

## 1. Visi inti [Data-internal, dokumen induk]

Menjadikan malang.city platform rujukan tepercaya untuk Kota Malang:
data tempat/usaha yang **diverifikasi manusia**, bukan hasil scraping,
dengan **AI Guide** yang menjawab hanya dari data terverifikasi tersebut.
Independen dari pemerintah; bukan kanal resmi; bukan pesaing SAMBAT Online.

## 2. Lapisan ambisi (semua di bawah lapis 1 berstatus [Data-internal]; lapis 2–3 [Ideasi])

| Lapis | Ambisi | Status |
|---|---|---|
| 1 | Direktori terverifikasi + AI Guide untuk Klojen, lalu Kota Malang | Selaras dokumen induk; demo Januari 2027 |
| 2 | Standar de-facto data wisata terverifikasi kota ini; setiap usaha wisata ingin terdaftar dan terverifikasi | [Ideasi] bergantung moat (lihat `04-moat-dan-keunggulan.md`) |
| 3 | Playbook "satu kota = satu instance" yang bisa direplikasi ke kota lain dengan kurator lokal | [Ideasi]; lihat `10-ekspansi-dan-opsi.md` |

## 3. Pernyataan misi kandidat [Usulan]

- Untuk wisatawan: *"Tanya apa pun tentang Malang; jawabannya berasal dari data
  yang benar-benar dicek orang, dengan sumber yang bisa kamu lihat."*
- Untuk pelaku usaha: *"Kehadiran digitalmu akurat, terverifikasi, dan bisa
  dibaca turis mancanegara — tanpa kamu membangun aplikasi sendiri."*
- Untuk tim: *"Data nyata atau tidak sama sekali; tidak ada data uji di produksi."*

## 4. Nilai yang tidak boleh dinegosiasikan [Data-internal]

1. Verifikasi manusia di atas kecepatan pengumpulan data.
2. Sumber selalu tampil pada jawaban AI; LLM tidak menulis sumber sendiri (I-2).
3. Rekomendasi AI netral terhadap status bayar tenant (A-09); tanpa dark pattern.
4. IP tidak disimpan; hanya `ip_hash` (NFR-PRIV-11).

## 5. North-star metric kandidat [Usulan — belum ada angka]

| Kandidat | Definisi | Catatan |
|---|---|---|
| Jawaban terverifikasi yang berguna | Jumlah sesi AI Guide berakhir dengan tindakan pengguna menuju listing (rute/kontak dibuka) | Butuh event analitik tanpa PII; angka dasar [Tidak diketahui] |
| Cakupan data terverifikasi | Jumlah listing aktif `verified` per kecamatan | Terukur langsung dari DB |
| Kepercayaan pemilik usaha | Jumlah pemilik yang mengoreksi datanya sendiri (AUD-09) | Proksi kualitas relasi kurator–UMKM |

Ambang target belum boleh ditetapkan: belum ada data penggunaan
([Tidak diketahui]; tunggu riset K1–K5 dan pasca-demo).
