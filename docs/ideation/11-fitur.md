---
doc: docs/ideation/11-fitur.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation (ringkasan; sumber resmi tetap docs/features dan catalog)
baca-bila: >
  Ingin gambaran semua fitur yang ada/ direncanakan tanpa membuka lima berkas
  fitur per modul; menyusun cerita produk end-to-end.
induk: docs/ideation/00-root.md
---

# Cabang 11 — Fitur Apa Saja yang Ada

Kembali ke akar: `00-root.md`. Tetangga: `05-produk-dan-pengalaman.md`,
`09-roadmap-dan-milestone.md`.

> Cabang ini ringkasan lintas-modul. Definisi resmi tiap fitur tetap di
> `docs/features/0*/features.md` dan `catalog/Sx-*.md`; ID di sini tidak
> mengubah definisi apa pun. Semua isi [Data-internal] dari berkas tersebut.

## 1. Peta modul fitur

| Modul | Peran | Spec lengkap? |
|---|---|---|
| Direktori (W-xx) | Produk publik: daftar tempat terverifikasi | Belum (S4 belum dibuat) |
| AI Guide (A-xx) | Produk percakapan: tanya-jawab dari data terverifikasi | Ya (`catalog/S5-ai-guide.md`) |
| Akun (AK-xx) | Gerbang login + hak akses + kuota | Ya (`catalog/S2-akun.md`) |
| Tenant (T-xx) | Sisi pemilik usaha + jalur QR perantara | Belum (S6 belum dibuat) |
| Admin (—/AD-xx/A-16) | Sisi kurator dan pengelola sistem | Sebagian (S3 belum dibuat) |

## 2. Direktori — untuk semua pengunjung (tanpa login)

**R0 (masuk demo Januari 2027):**

- W-01 direktori 25–30 listing nyata Klojen (wisata, kuliner, kafe,
  penginapan, heritage, UMKM, jasa)
- W-02 halaman listing: foto asli, jam buka, harga, peta, kontak, sumber
  dan tanggal verifikasi
- W-03 pencarian dan filter (buka sekarang, halal, parkir, kenyamanan lansia,
  kategori)
- W-04 verifikasi dan kedaluwarsa otomatis (status fresh/soft_stale/
  hard_stale/incomplete + peringatan)
- W-05 info kenyamanan fisik dasar (tangga/lantai, tempat duduk, toilet,
  jarak parkir)
- W-09 dwibahasa ID/EN (terjemahan AI dengan cache, berlabel otomatis)
- W-11 navigasi wilayah (fokus Klojen, siap meluas ke 5 kecamatan)

**R1+ (pasca-demo):** W-06 itinerary dan rute; W-07 kalender event
(catatan duplikat dengan E-01, K-8); W-12 SEO lokal; W-13 kurasi tematik;
W-08 info transportasi/parkir; W-10 ulasan terautentikasi; W-14 fitur
mahasiswa/pendatang.

## 3. AI Guide — untuk pengguna yang sudah login (D2 FINAL)

**R0:** A-01 tanya-jawab RAG (jawab hanya dari data terverifikasi; sumber dan
tanggal tampil; fallback jujur "tidak tahu"); A-02 percakapan multi-giliran
stateless N=3; A-03 multibahasa (ID/EN prioritas, bahasa lain best effort
berlabel); A-04 Mode Sederhana untuk lansia (tanpa disimpan di server);
A-06 kuota dan kontrol biaya tiga lapis (akun, rate-limit IP sebagai proteksi
penyalahgunaan, budget global circuit breaker); A-09 netralitas rekomendasi;
AD-02 anti-penyalahgunaan; AD-03 analitik ramah privasi
(`unanswered_queries`).

**R1+:** A-05 input/output suara; A-06 paket berbayar per durasi perjalanan;
A-07 personalisasi dengan persetujuan; A-08 mode offline/hemat data.

## 4. Akun — gerbang dan pengaman

**R0 (Must):** AK-01a login admin; AK-01b login pengguna via Google;
AK-01d verifikasi email admin; AK-03 RBAC 4 peran deny-by-default; AK-06
manajemen sesi (timeout, logout, cabut semua); AK-08 rate limit login;
AK-09 `user_ref` HMAC sebagai kunci kuota AI; AK-10 hapus akun beserta data.

**R0 (Should bersyarat):** AK-01c OTP email (jalur login kedua, bila uji
K2/K3 menunjukkan perlu); AK-07 MFA TOTP admin.

**R1+:** AK-02 profil pengguna; AK-04 verifikasi akun komunitas/instansi;
AK-05 reputasi pengguna.

## 5. Tenant — sisi pemilik usaha dan perantara

**R0:** T-01 klaim listing — pemilik mengklaim listingnya dan mengusulkan
perubahan lewat `change_requests`; kurator menyetujui.

**R1+:** T-02 paket berbayar berjenjang; T-03 statistik tenant; T-04 alat
konversi (menu multibahasa, tombol kontak/reservasi, slot berlabel — bukan
rekomendasi organik); T-05 prioritas terjemahan; T-10 Digital Concierge QR
untuk hotel/homestay/agen (tamu wajib login pasca D2 FINAL — risiko Q-59);
T-06/T-07 ide belum jelas bentuknya (penyimpanan berkas, sistem kredit);
T-08 kontrak B2G menunggu Q-01.

**Ditunda tanpa batas:** program promosi UMKM underrated; sistem
pembayaran (tertahan Q-02, pendamping dewasa).

## 6. Admin — sisi tim pengelola

**R0:** RBAC 4 peran (AK-03, sudah ada spec); A-16 kill switch AI Guide;
AD-01 kebijakan privasi dan syarat layanan; AD-02 anti-penyalahgunaan;
AD-03 analitik ramah privasi; AD-04 kontrol persetujuan data; panel
verifikasi listing (input fakta lapangan, ubah `publish_state`);
approve/tolak `change_requests`; kelola akun staf; penampil audit log;
konfigurasi sistem (`show_hard_stale`, kuota, TTL).

## 7. Modul yang dibekukan atau belum dijadwalkan

| Modul | Status |
|---|---|
| Pelaporan warga (S7), ruang laporan (S8), notifikasi (S10) | Dibekukan s.d. pasca-demo [Usulan] |
| Event dan tiket (S9), komunitas dan data (S11) | Belum dijadwalkan |
| NFR lintas modul | Spec ada (`catalog/S1-nfr.md`, 82 NFR) |

## 8. Cara membaca cabang ini bersama cabang lain

- Alur nilai fitur → cabang 5 (loop produk).
- Fitur mana yang masuk demo vs pasca-demo → cabang 9 (roadmap).
- Fitur monetisasi (T-02..T-05, A-06 paket) → cabang 3 (model bisnis).
