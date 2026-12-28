---
doc: docs/ideation/08-risiko-dan-asumsi.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation
baca-bila: Sebelum mengunci keputusan besar; tinjauan berkala risiko proyek
induk: docs/ideation/00-root.md
---

# Cabang 8 — Risiko & Asumsi

Kembali ke akar: `00-root.md`. Tetangga: `03-model-bisnis.md`,
`06-teknologi-dan-arsitektur.md`, `09-roadmap-dan-milestone.md`.

## 1. Risiko terbuka yang sudah tercatat [Data-internal]

| Risiko | Sumber | Dampak | Cara menutup |
|---|---|---|---|
| Friksi login bagi lansia/tamu (Q-59) | docs/features/00-overview.md | KRITIS terhadap D2 FINAL dan kanal QR K5 | Uji K2/K3/K5; bila >50% gagal, tinjau ulang D2 FINAL |
| Retensi log chat (Q-30) dan dasar pemrosesan/18+ (Q-55) | docs/features/00-overview.md | Menahan peluncuran publik | Ahli hukum |
| Engine DB produksi + kuota LLM (Q-29a) | docs/features/00-overview.md | Menahan migrasi produksi | Keputusan Hisyam |
| Penerimaan codebase MalangCity (K-baru-01) | PROJECT_MAP / changelog | Menahan semua build | Ratifikasi Hisyam |
| Kapasitas kurasi tim 3 orang | [Usulan] dari fakta ukuran tim | Loop produk cabang 5 berhenti berputar | Ukur laju verifikasi per kurator saat demo |

## 2. Asumsi bisnis yang belum teruji [Asumsi — cara validasi tercantum]

| ID | Asumsi | Cara validasi | Pemicu tinjau ulang |
|---|---|---|---|
| A-B1 | Wisatawan menghargai "terverifikasi manusia" lebih dari cakupan luas | Wawancara K1; uji nilai pesan | Pesan posisi tidak menaikkan minat |
| A-B2 | UMKM Klojen bersedia membayar paket tenant | Uji kesediaan bayar lapangan | Konversi onboarding rendah |
| A-B3 | Perantara K5 mau memasang QR meski tamu harus login | Uji K5 bersamaan dengan Q-59 | Perantara menolak alur login tamu |
| A-B4 | Biaya token AI dapat ditahan kuota fail-closed | Ukur biaya per percakapan saat demo | Kuota terus tersentuh batas |

## 3. Kriteria bunuh diri inisiatif (kill criteria) [Ideasi]

Kandidat syarat menghentikan/mengubah arah proyek — menunggu ratifikasi pemilik:

1. Verifikasi lapangan tidak dapat mencapai listing aktif bermutu di Klojen
   sebelum target demo.
2. Uji Q-59 gagal total dan tidak ada jalur login yang layak untuk K2/K3.
3. Tidak ada segmen pembayar (M1–M4, cabang 3) yang menunjukkan sinyal
   kesediaan bayar setelah demo.

Ini usulan batas, bukan keputusan; pemilik proyek memutuskan.

## 4. Praktik pelabelan risiko di section ini

Setiap risiko baru dicantumkan dengan: sumber label, dampak, dan cara menutup.
Risiko tanpa cara menutup tidak boleh ditulis sebagai "diterima" diam-diam —
minimal diberi pemilik keputusan.
