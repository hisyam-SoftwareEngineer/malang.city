---
doc: docs/features/04-tenant/features.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Cek fitur tenant dan statusnya
sumber: dokumentasi_proyek_malang_city_v1_3.md §8C; docs/product/katalog-fitur.md §A9; docs/product/user-stories.md
---

# Tenant — Daftar Fitur

## R0 (MVP Demo)

| ID | Fitur | Deskripsi | Spec |
|---|---|---|---|
| T-01 (dasar) | Klaim listing | Pemilik usaha mengklaim listing; mengusulkan perubahan via `change_requests`; kurator menyetujui | S6 (belum ada) |

## R1+ (Pasca-Demo)

| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| T-02 | Paket berbayar | Paket berjenjang sesuai skala usaha | P1 |
| T-03 | Statistik tenant | Klik, pertanyaan AI, tampilan listing | P1 |
| T-04 | Alat konversi | Katalog menu multibahasa, tombol kontak/reservasi, slot berlabel (bukan rekomendasi organik) | P1 |
| T-05 | Prioritas terjemahan | Konten Inggris dikerjakan lebih cepat | P1 |
| T-06 | Ruang penyimpanan berkas | Ide dari batu.city; belum jelas kegunaannya | P2 (Ide) |
| T-07 | Sistem kredit | Belum jelas bentuknya | P2 (Ide) |
| T-08 | Kontrak layanan instansi (B2G) | Bergantung Q-01 | P2 |
| **T-10** | **Digital Concierge QR** | Tautan/QR untuk hotel/homestay/agen → tamu langsung ke AI Guide | P1 |

## Fitur yang Ditunda Tanpa Batas

| ID | Fitur | Alasan |
|---|---|---|
| Program UMKM Underrated | Promosi gratis UMKM kecil | Mekanisme belum ditetapkan; Fase 2+ |
| Sistem pembayaran | Semua transaksi uang | Q-02 (pendamping dewasa) belum ada |

## Catatan T-10 (Digital Concierge)

T-10 adalah salah satu jalur distribusi utama (K5: perantara hotel/homestay/agen).
Pasca D2 FINAL, tamu hotel yang scan QR **harus login** sebelum bisa memakai AI Guide —
ini menambah friksi yang perlu diuji di K5. Status: P1, menunggu hasil Q-59.
