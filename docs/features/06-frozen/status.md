---
doc: docs/features/06-frozen/status.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Mau tahu kenapa S7/S8/S10 tidak ada endpoint; pertanyaan tentang pelaporan warga
sumber: dokumentasi_proyek_malang_city_v1_3.md §4 (Pembekuan 2026-12-05); KATALOG_STANDAR §3 K-9
---

# Modul Dibekukan — Status

> Pembekuan ini adalah **Usulan** (dicatat sebagai keputusan kerja 2026-12-05).
> Belum diratifikasi Hisyam secara formal. Konflik dengan baris Final lama
> "dibangun paralel" tercatat di KATALOG_STANDAR §3 K-9.

---

## Modul yang Dibekukan s/d Pasca-Demo Januari 2027

| Modul | Kode | Alasan pembekuan | Pemicu reaktivasi |
|---|---|---|---|
| Pelaporan Warga | S7 | Kapasitas tim 3 orang; fokus tunggal demo | Pasca-demo; ratifikasi Hisyam |
| Ruang Laporan | S8 | Bergantung S7; kompleks; P1 semua fitur | Sama |
| Notifikasi | S10 | Bergantung S7; kecuali email transaksional OTP | Sama; email OTP aktif bila AK-01c dikerjakan |

**Pengecualian S10:** email transaksional untuk OTP dan verifikasi email (AK-01c, AK-01d)
boleh dikerjakan — ini berbeda dari notifikasi push/WhatsApp yang dibekukan.

---

## Apa yang Sudah Ada (Invarian Arsitektur R0)

Meski modul tidak dikerjakan, invarian berikut tetap harus dipenuhi:

| Invarian | Isi |
|---|---|
| Ruang Laporan min. 10 orang | Ambang ini **Final** (decision log 2026-11); tetap berlaku saat diaktifkan |
| Pelaporan sensitif → kanal resmi | US-12 tetap ada; implementasi saat modul aktif |
| Pelaporan anonim | US-07; tersedia saat modul aktif; bukan AI Guide |

---

## Fitur yang Dibekukan (Referensi)

### S7 — Pelaporan Warga
R-01..R-08 (semua P1; pasca-demo): laporan masalah kota dengan foto & lokasi, pelacakan
status, laporan anonim, moderasi, "saya juga mengalami", bot WhatsApp.

### S8 — Ruang Laporan
RM-01..RM-09 (P1/P2): template laporan per topik, peran dalam ruang, agenda aksi,
kampanye, ruang terbatas, ringkasan otomatis, pengaman (topik terlarang, batas usia akun).

### S10 — Notifikasi
N-01..N-03: notifikasi status via WhatsApp/email (P1), per wilayah/ruang (P2), buletin (P2).

---

## Modul yang Belum Dibekukan tapi Belum Dikerjakan

| Modul | Kode | Status |
|---|---|---|
| Event & Tiket | S9 | Belum dijalankan; E-03 saja di katalog (P2) |
| Komunitas & Data | S11 | Belum dijalankan; K-01..K-05, G-01..G-04 (semua P2) |
| Rekonsiliasi | S99 | Belum dijalankan; dikerjakan setelah semua modul lain selesai |
