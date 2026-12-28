---
doc: docs/features/05-admin/overview.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bili: Mulai atau tinjau S3 Admin; pertanyaan "apa yang bisa dilakukan admin/kurator?"
sumber: dokumentasi_proyek_malang_city_v1_3.md §8; catalog/S2-akun.md §E (matriks peran)
---

# Admin & Moderasi — Overview

## Siapa yang Butuh Panel Admin?

Tiga peran staf (semua dibuatkan akun oleh admin, tidak registrasi mandiri):

| Peran | Pekerjaan utama |
|---|---|
| `admin` | Kelola semua; atur peran; konfigurasi sistem; audit log penuh |
| `kurator` | Verifikasi listing; buat/ubah fakta lapangan; setujui `change_requests` |
| `editor` | Buat/ubah draf listing; tidak bisa ubah status verifikasi |

---

## Fungsi Panel Admin R0

1. **Manajemen listing**: buat draf, ubah, verifikasi, terbitkan, arsipkan
2. **Verifikasi fakta**: input data lapangan per `fact_key`; wajib `verification_id`
3. **Approve change requests**: tinjau usulan pemilik usaha; setujui/tolak/minta kunjungan ulang
4. **Kelola akun staf**: buat akun, ubah peran (hanya admin)
5. **Kill switch AI Guide**: matikan AI tanpa mematikan direktori (A-16)
6. **Audit log**: lihat seluruh perubahan status verifikasi dan aturan (append-only)
7. **Konfigurasi sistem**: `show_hard_stale`, kuota AI, TTL (hanya admin)

---

## Prinsip Admin

- Semua tindakan admin tercatat di `audit_logs` (I-4 — append-only)
- Admin tidak bisa menghapus `audit_logs`
- Akun admin terakhir tidak bisa dihapus atau diturunkan perannya (AK-10 + AK-03)
- Kill switch (A-16) ada di S3, bukan di S2 — konfigurasi sistem milik admin, bukan auth

---

## Status Spec

S3 Admin belum dikerjakan. Prompt ada di `prompts/S3-admin.prompt.md` (direkonstruksi 2026-12-05).
Blokir build: konfirmasi K-baru-01 + S2 Akun selesai.

RBAC sudah didefinisikan di S2 (AK-03) — S3 memakainya, bukan mendefinisikan ulang.
