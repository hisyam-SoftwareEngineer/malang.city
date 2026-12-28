---
doc: docs/features/02-ai-guide/overview.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Mulai atau tinjau AI Guide; pertanyaan "bagaimana AI Guide bekerja?"
sumber: dokumentasi_proyek_malang_city_v1_3.md §8B; catalog/S5-ai-guide.md rev 0.3
---

# AI Guide — Overview

## Problem Statement

Wisatawan — terutama mancanegara dan lansia — tidak bisa dengan mudah mendapat jawaban
yang dapat dipercaya tentang tempat spesifik di Malang. LLM umum (ChatGPT, dsb.) tidak
punya data lokal terverifikasi dan bisa mengarang fakta (hallucination).

malang.city memposisikan AI Guide sebagai **pemandu percakapan berbasis data**, bukan
chatbot umum. Perbedaan kunci: setiap klaim bersumber dari data yang dicek manusia.

---

## JTBD (Jobs To Be Done)

| Siapa | JTBD |
|---|---|
| Wisatawan mancanegara | Tanya dalam bahasa sendiri, dapat jawaban lokal yang bisa dipercaya |
| Wisatawan luar daerah | Rekomendasi personal tanpa harus tahu nama tempat dulu |
| Wisatawan lansia | Bertanya dengan kata-kata biasa, dapat jawaban singkat dan jelas |
| Perantara (hotel/agen) | Pasang QR — tamu bertanya langsung ke AI, bukan ke resepsionis |

---

## Cara Kerja (Alur Tingkat Tinggi)

```
Pengguna (login)
    │ kirim pertanyaan + 3 pasangan konteks sebelumnya (D1 stateless)
    ▼
API /v1/guide/messages
    │
    ├─ 1. Cek sesi login (401 bila tidak ada — D2 FINAL)
    ├─ 2. Cek kuota user_ref (429 bila habis)
    ├─ 3. Retrieval: cari listing_facts yang relevan + filter ai_visible + hitung freshness
    ├─ 4. Build prompt: fakta + sumber + tanggal (server-rendered, bukan dari LLM)
    ├─ 5. LLM inference
    ├─ 6. Validator klaim: tiap fact_id valid, angka cocok → klaim gagal dibuang (I-2)
    ├─ 7. Renderer: angka/jam/harga dirender dari DB, bukan dari teks LLM (NFR-I18N-03)
    └─ 8. Respons: { answer, sources[], freshness, outcome, quota_remaining }
```

**Tidak ada streaming** (KV-09) — validator butuh jawaban utuh sebelum klaim tampil.

---

## Keputusan Kunci (Final/Usulan)

| ID | Keputusan | Dampak |
|---|---|---|
| D2 FINAL | AI Guide **hanya untuk pengguna SUDAH LOGIN** | Tanpa anonim; friksi lansia KRITIS (Q-59) |
| D1 | Konteks **stateless N=3** di server | Klien kirim 3 pasangan {teks, listing_id}; tidak ada `ai_messages` per sesi di server |
| D3 | Navigasi via **Google Maps URLs** | LLM tidak boleh memberikan langkah rute |
| D4 | `show_hard_stale` default **false** | Data kedaluwarsa tidak tampil kecuali saklar diaktifkan |
| D5 | Default kuota, budget, bahasa ikut S5 §G | Kuota 20/hari [Asumsi], budget global 200/hari [Usulan] |
| A-09 | Netralitas: status bayar tenant **tidak mempengaruhi** urutan jawaban organik | — |

---

## Batasan yang Tidak Bisa Dinegosiasi

- LLM tidak boleh menulis sumber, tanggal, angka harga, atau jam operasional (I-2)
- Konten teks pemilik usaha tidak masuk pipeline AI tanpa persetujuan kurator (I-7)
- Tidak ada klaim "pemandu resmi" atau "berlisensi" di teks produk (NFR-AI-08)
- Injeksi prompt dari konten pemilik usaha harus ditolak 100% (NFR-AI-02)
- Fallback "tidak tahu" dalam bahasa penanya — bukan tebakan dari pengetahuan umum LLM (NFR-AI-11)

---

## Risiko Aktif

| Risiko | Level | Status |
|---|---|---|
| Q-59: friksi login lansia setelah scan QR | KRITIS | Menunggu uji K2/K3/K5 |
| Q-29: kuota LLM Biru Kreatif belum dikonfirmasi | Tinggi | Open |
| Q-30: retensi log chat belum ada kebijakan hukum | Tinggi | Fail-closed (I-8): tidak simpan |
| Biaya inferensi per percakapan tidak diketahui | Sedang | Menunggu Q-04 / log uji coba |

---

*Lanjut: `features.md` untuk daftar fitur; `guardrails.md` untuk invarian wajib CI; `data-schema.md` untuk skema DB.*
