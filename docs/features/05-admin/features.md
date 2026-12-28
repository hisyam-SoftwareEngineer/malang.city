---
doc: docs/features/05-admin/features.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Cek fitur admin dan statusnya
sumber: dokumentasi_proyek_malang_city_v1_3.md §8; docs/product/katalog-fitur.md §A10
---

# Admin — Daftar Fitur

## R0 (MVP Demo)

| ID | Fitur | Deskripsi | Spec |
|---|---|---|---|
| AK-03 | RBAC 4 peran | Sudah selesai di S2 | catalog/S2-akun.md |
| A-16 | Kill switch AI Guide | Matikan AI tanpa matikan direktori | S3 (belum ada) |
| AD-01 | Kebijakan privasi & syarat layanan | Halaman statis wajib tampil | S3 (belum ada) |
| AD-02 | Anti-penyalahgunaan | Rate limit AI Guide, deteksi spam | S5 + S3 |
| AD-03 | Analitik ramah privasi | `unanswered_queries`; statistik pengunjung | S5 + S3 |
| AD-04 | Kontrol persetujuan data | Aksesibilitas, preferensi | S3 (belum ada) |
| — | Panel verifikasi listing | Input fakta lapangan; ubah `publish_state` | S3 (belum ada) |
| — | Approve/tolak change_requests | Tinjau usulan pemilik | S3 + S6 (belum ada) |
| — | Kelola akun staf | Buat, ubah peran, nonaktifkan | S3 (belum ada) |
| — | Audit log viewer | Lihat `audit_logs`; append-only | S3 (belum ada) |
| — | Konfigurasi sistem | `show_hard_stale`, kuota, TTL | S3 (belum ada) |

## Ketergantungan

- S3 bergantung pada S2 (RBAC) — kerjakan S2 dulu
- Kill switch (A-16) perlu endpoint `/api/v1/admin/settings` atau mekanisme konfigurasi DB
- Audit log viewer mensyaratkan `audit_logs` sudah diisi oleh semua modul lain
