---
doc: docs/features/04-tenant/overview.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Mulai atau tinjau S6 Tenant; pertanyaan "apa yang bisa dilakukan tenant?"
sumber: dokumentasi_proyek_malang_city_v1_3.md §8C; docs/product/katalog-fitur.md §A9
---

# Tenant & Monetisasi — Overview

## Siapa Tenant?

Pelaku usaha atau pengelola tempat yang terdaftar di direktori malang.city.
Bisa mendaftar gratis (listing dasar) atau berbayar (paket dengan benefit tambahan).

**Sebelum demo:** "mata uang" yang diminta bukan uang tunai, tapi **komitmen data nyata**
(foto asli, jam buka, harga, izin verifikasi). Pembayaran tunai menunggu Q-02 (pendamping dewasa).

---

## Model Bisnis (Usulan — Belum Final)

```
Gratis:
  - Listing dasar di direktori (tapi masuk antrian verifikasi)
  - Muncul di hasil pencarian dan AI Guide (bila data terverifikasi)

Berbayar (T-01..T-05 — R1+):
  - Halaman lengkap: katalog menu multibahasa, tombol kontak/reservasi
  - Statistik tampilan dan pertanyaan AI
  - Terjemahan Inggris diprioritaskan

UMKM Underrated (Usulan, Fase 2+):
  - Promosi gratis untuk UMKM kecil yang terdaftar
  - Tolok ukur dan mekanisme kurasi belum ditetapkan
```

**Penting:** urutan jawaban organik AI Guide **tidak dipengaruhi** status bayar tenant (A-09, prinsip Final).

---

## Cakupan R0 vs R1+

**R0 (Demo Januari 2027):**
- Klaim listing oleh pemilik (T-01): basis saja — tenant bisa mengusulkan perubahan via `change_requests`
- Verifikasi kepemilikan oleh kurator

**R1+ (Pasca-demo):**
- Paket berbayar (T-02..T-05)
- Statistik tenant (T-03)
- Digital Concierge QR (T-10)
- Semua pembayaran menunggu Q-02 (pendamping dewasa untuk kontrak/rekening)

---

## Risiko dan Batasan

- Kontrak, rekening, pembayaran, badan usaha: **membutuhkan pendamping dewasa** (Q-02;
  anggota tim ada yang di bawah 18 tahun; verifikasi ke ahli hukum)
- Benefit "rekomendasi ke pengguna" diubah menjadi "slot berlabel terpisah" — agar tidak
  melanggar netralitas AI (Bagian 5 Usulan)
- Sistem pembayaran dibekukan dari MVP dan pasca-demo awal
