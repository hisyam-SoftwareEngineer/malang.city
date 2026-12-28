---
doc: docs/ideation/05-produk-dan-pengalaman.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation
baca-bila: Menyusun prioritas fitur; menjaga prinsip pengalaman pengguna
induk: docs/ideation/00-root.md
---

# Cabang 5 — Produk & Pengalaman

Kembali ke akar: `00-root.md`. Tetangga: `01-visi-misi.md`,
`06-teknologi-dan-arsitektur.md`, `08-risiko-dan-asumsi.md`.

## 1. Dua produk inti [Data-internal]

| Produk | Untuk siapa | Prasyarat login | Catatan |
|---|---|---|---|
| Direktori listing terverifikasi | Semua pengguna | Tanpa login | Nilai "gratis untuk dilihat" membangun kepercayaan sebelum meminta akun |
| AI Guide (RAG) | Pengguna terverifikasi | Wajib login (D2 FINAL) | Kuota ketat per `user_ref`; konteks stateless N=3 (D1) |

## 2. Loop inti produk [Usulan]

```
Kurator memverifikasi listing baru
        → direktori makin lengkap dan akurat
        → jawaban AI Guide makin sering benar dan berguna
        → pengguna/perantara makin percaya dan menautkan (QR, rekomendasi lisan)
        → pemilik usaha makin ingin ikut terdaftar dan mengoreksi datanya
        → kembali ke langkah 1 dengan lebih banyak usaha yang menginginkan verifikasi
```

Loop ini hanya berputar jika sisi kurasi dan sisi permintaan dikerjakan
bersamaan; fitur apa pun yang tidak memberi makan loop ini kandidat ditunda.

## 3. Prinsip pengalaman yang tidak boleh dilanggar [Data-internal]

1. Sumber selalu tampil pada setiap klaim fakta (I-2).
2. Data kedaluwarsa tidak ditampilkan sebagai data segar (D4).
3. Navigasi memakai Google Maps URLs dari koordinat, bukan rute dari LLM (D3).
4. IP tidak disimpan; hanya `ip_hash` (NFR-PRIV-11).

## 4. Kebutuhan khusus segmen sensitif [Usulan]

- Mode sederhana untuk lansia + pendamping (K2/K3) adalah kebutuhan aksesibilitas
  dengan risiko KRITIS (Q-59), bukan fitur pelengkap.
- Dua bahasa (ID/EN) adalah bagian dari nilai inti, bukan kosmetik.
- Kanal QR perantara (K5) harus tetap memandu tamu melewati login yang diwajibkan
  D2 FINAL — alur pasca-pindai perlu dirancang eksplisit.

## 5. Apa yang sengaja TIDAK dibangun dulu [Data-internal]

Pelaporan warga (S7), ruang laporan (S8), dan notifikasi (S10) dibekukan
s.d. pasca-demo Januari 2027 [Usulan; menunggu ratifikasi]. Ini keputusan
fokus: energi produk habiskan untuk loop inti, bukan permukaan fitur.
