---
doc: docs/features/02-ai-guide/features.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Cek fitur apa saja yang ada di AI Guide dan statusnya
sumber: dokumentasi_proyek_malang_city_v1_3.md §8B; docs/product/katalog-fitur.md §A2 (A-01..A-09)
---

# AI Guide — Daftar Fitur

## R0 (MVP Demo)

| ID | Fitur | Deskripsi | Spec |
|---|---|---|---|
| A-01 | Tanya-jawab RAG | Jawab **hanya** dari data terverifikasi; sumber & tanggal tampil; fallback "tidak tahu" | catalog/S5-ai-guide.md |
| A-02 | Percakapan multi-giliran | Stateless N=3: klien kirim 3 pasangan konteks {teks, listing_id}; konteks tidak disimpan di server | S5; D1 |
| A-03 | Multibahasa | Prioritas ID/EN; bahasa lain best effort berlabel "terjemahan otomatis"; data ID → terjemahan ke bahasa penanya | S5 |
| A-04 | Mode Sederhana | Huruf besar, kontras tinggi, alur singkat untuk lansia; `ui_mode` **tidak** disimpan di server (NFR-A11Y-03) | S5 |
| A-06 (kuota) | Kuota dan kontrol biaya | 3 lapis: kuota akun (user_ref), rate-limit IP (abuse), budget global (circuit breaker) | S5; D5 |
| A-09 | Netralitas | Urutan rekomendasi organik tidak dipengaruhi status bayar tenant | S5; prinsip Final |
| AD-02 | Anti-penyalahgunaan | Rate limit pertanyaan, deteksi spam | S5 |
| AD-03 | Analitik ramah privasi | `unanswered_queries`: pertanyaan tidak terjawab dicatat (normalized_hash, bukan teks mentah) | S5 |

## R1+ (Referensi)

| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| A-05 | Input/output suara | — | P1 |
| A-06 (paket) | Paket berbayar | Paket per durasi perjalanan (bukan langganan bulanan) | P2 |
| A-07 | Personalisasi | Preferensi kenyamanan dengan persetujuan | P2 |
| A-08 | Mode offline/hemat data | Info dasar tanpa koneksi | P2 |
| T-10 | Digital Concierge QR | Tautan/QR untuk hotel/homestay/agen → tamu langsung ke AI Guide | P1 (Pasca-demo) |

## Outcome Enum (Stabil — Tidak Boleh Diubah Sembarangan)

Nilai `outcome` di tabel `ai_messages` dan respons API:

| Nilai | Arti |
|---|---|
| `answered` | Pertanyaan dijawab dari data terverifikasi |
| `refused_no_data` | Tidak ada data di DB untuk pertanyaan ini |
| `refused_stale` | Data ada tapi hard_stale |
| `blocked_policy` | Ditolak karena aturan (injeksi, konten sensitif) |
| `degraded_quota` | Budget global habis; turun ke direktori |
| `error` | Kegagalan teknis |

---

## Catatan Penting

- **A-04 Mode Sederhana**: preferensi UI dikelola di client state, bukan disimpan di DB server (NFR-A11Y-03; gap G-02 sudah dipatch di `core.prisma`)
- **A-06 kuota**: nilai default 20/hari [Asumsi] dari `env.AI_DAILY_QUOTA`; bisa dikonfigurasi per deployment
- **T-10**: mengharuskan tamu hotel login setelah scan QR → risiko friksi KRITIS (Q-59)
