---
doc: docs/ideation/06-teknologi-dan-arsitektur.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation (meringkas; sumber teknis tetap dokumen teknis)
baca-bila: Menilai kelayakan teknis; keputusan arsitektur; orientasi stack
induk: docs/ideation/00-root.md
---

# Cabang 6 — Teknologi & Arsitektur

Kembali ke akar: `00-root.md`. Tetangga: `05-produk-dan-pengalaman.md`,
`08-risiko-dan-asumsi.md`.

> Cabang ini hanya meringkas untuk keperluan ideation. Sumber kebenaran
> teknis: `docs/tech/audit-teknis-schema.md`,
> `MalangCity/docs/ARCHITECTURE.md`, `catalog/S1-nfr.md`.

## 1. Stack dan bentuk sistem [Data-internal]

- MVP: Next.js (App Router) + Prisma + PostgreSQL; modular monolith.
- Aset domain dirancang portabel ke Laravel untuk stack final.
- Validasi env terpusat (`MalangCity/src/shared/lib/env.ts`) dengan skrip
  verifikasi (`MalangCity/scripts/verify-env.ts`): konfigurasi hilang gagal
  cepat, bukan diam-diam.

## 2. Mengapa bentuk ini cocok untuk tesis bisnis [Usulan]

| Keputusan teknis | Melayani tesis bisnis |
|---|---|
| Modular monolith (bukan microservices) | Tim 3 orang; biaya operasional rendah; batas modul menjaga evolusi tanpa overhead infrastruktur |
| RAG dari direktori terverifikasi (bukan pengetahuan umum) | Moat cabang 4: jawaban AI hanya sekuat data kurasi |
| Fakta append-only + audit log (I-3, I-4) | Kepercayaan auditabel = produk itu sendiri bagi pembayar B2B |
| Kuota fail-closed (NFR-L-AI-03) | Melindungi ekonomi unit sebelum angka biaya token diketahui |
| Portabilitas Laravel | Menurunkan risiko terkunci platform pada horizon final [Asumsi — kebutuhan migrasi belum dibuktikan] |

## 3. Invarian AI yang menjaga nilai produk [Data-internal]

Ringkas: sumber selalu dari LLM tidak dikarang (I-2), fakta tidak diubah
historisnya (I-3), jejak audit utuh (I-4), anti-injeksi pada konten listing,
grounding ketat, kuota per akun. Rincian: `docs/features/02-ai-guide/guardrails.md`.

## 4. Risiko teknis terbuka [Data-internal + Usulan]

| Risiko | Status | Pemilik keputusan |
|---|---|---|
| Q-29a: engine DB target produksi + kuota LLM | Terbuka | Hisyam |
| Q-30: retensi log chat (ahli hukum) | Terbuka | Ahli hukum |
| Q-65: library auth Next.js untuk MVP | Terbuka | Hisyam |
| K-baru-01: penerimaan codebase `MalangCity/` | Terbuka | Hisyam |

Prinsip keputusan teknis di ideation: setiap opsi teknis dinilai dari
(1) tidak melanggar invarian I-1..I-8, (2) biaya variabel per penggunaan AI
tetap terbatas, (3) aset data tetap portabel.
