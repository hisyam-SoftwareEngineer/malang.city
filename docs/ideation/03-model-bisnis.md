---
doc: docs/ideation/03-model-bisnis.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation
baca-bila: Keputusan monetisasi (S6/tenant); menyusun pitch ekonomi unit
induk: docs/ideation/00-root.md
---

# Cabang 3 — Model Bisnis

Kembali ke akar: `00-root.md`. Tetangga: `02-pasar-dan-pengguna.md`,
`04-moat-dan-keunggulan.md`, `09-roadmap-dan-milestone.md`.

## 1. Arah monetisasi yang sudah tercatat [Data-internal]

Dokumen induk: pembayar = pelaku usaha + sponsor; wisatawan bisa bayar via
freemium/subscription. Implementasi pembayaran tidak masuk R0 (belum
diimplementasikan); spec tenant & monetisasi (S6) belum dibuat.

## 2. Aliran pendapatan kandidat [Ideasi — semua belum diuji harga]

| # | Aliran | Penerima nilai | Pemicu keputusan | Status |
|---|---|---|---|---|
| M1 | Paket tenant listing verifikasi + profil dua bahasa (T-01..T-05) | UMKM/usaha wisata | Spec S6 dijalankan; bukti trafik wisatawan | [Ideasi] |
| M2 | Sponsor/kemitraan konten terverifikasi | Sponsor (BRAND/lembaga) | Aturan netralitas A-09 tetap berlaku | [Ideasi] |
| M3 | Freemium/subscription wisatawan (kuota AI lebih tinggi) | Wisatawan berat | Kuota dasar terukur; nilai percakapan terbukti | [Ideasi] |
| M4 | Concierge QR untuk hotel/homestay/agen (T-10, K5) | Perantara B2B | Uji K5; aturan login tamu (D2 FINAL) | [Ideasi] |

Catatan penting D2 FINAL [Data-internal]: tamu yang memindai QR diwajibkan
login sebelum memakai AI Guide — ini mengubah nilai jual M4 karena menambah
friksi di sisi tamu hotel; anggap sebagai risiko bersama M4 (lihat cabang 8).

## 3. Kerangka ekonomi unit (semua input [Tidak diketahui] — jangan dianggap angka)

Struktur biaya per unit:

- Biaya variabel utama: token LLM per percakapan AI Guide; verifikasi/refresh
  data per listing per periode (tenaga kurator).
- Biaya tetap: hosting/DB; kepatuhan (ahli hukum untuk Q-30, Q-55).
- Pendapatan per unit: harga paket tenant (M1), harga concierge (M4).

Kelayakan mengikuti dua pertanyaan:

1. Pendapatan marginal per listing terverifikasi > biaya kurasi listing itu?
2. Nilai percakapan AI per wisatawan (retensi/kenyamanan) > biaya token?
Kedua ruas kanan belum terukur [Tidak diketahui]; kunci kuota fail-closed
(NFR-L-AI-03) membatasi risiko biaya token sebelum angka ini terisi.

## 4. Prinsip monetisasi yang tidak boleh dilanggar [Data-internal]

1. Netralitas rekomendasi AI (A-09): bayar tidak membeli urutan.
2. Tanpa dark pattern (KATALOG_STANDAR §2).
3. Status bayar tidak boleh memengaruhi kebenaran data listing.

## 5. Pertanyaan terbuka [Usulan]

1. Harga paket tenant per periode — butuh uji kesediaan bayar UMKM Klojen.
2. Apakah sponsor boleh sama sekali, dan di slot mana, tanpa melanggar A-09?
3. Apakah subscription wisatawan (M3) realistis untuk segmen lansia K2/K3
   yang justru paling friksi terhadap login? [Hipotesis: lemah]
