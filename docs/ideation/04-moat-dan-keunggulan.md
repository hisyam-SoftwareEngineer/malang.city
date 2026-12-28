---
doc: docs/ideation/04-moat-dan-keunggulan.md
rev: 0.1
tanggal: 2026-12-14
status: Usulan — ideation
baca-bila: Menilai posisi kompetitif; menyusun argumen keberlanjutan (pitch)
induk: docs/ideation/00-root.md
---

# Cabang 4 — Moat & Keunggulan

Kembali ke akar: `00-root.md`. Tetangga: `03-model-bisnis.md`,
`06-teknologi-dan-arsitektur.md`, `10-ekspansi-dan-opsi.md`.

## 1. Tesis moat [Usulan]

Aset yang paling mahal ditiru bukan aplikasinya, melainkan **data
terverifikasi + relasi kurasi dengan pemilik usaha**. Aplikasi dan alur RAG
bisa ditiru dalam hitungan minggu; kebiasaan pemilik usaha mempercayakan
koreksi datanya kepada kurator tertentu tidak bisa.

## 2. Sumber keunggulan kandidat

| Sumber | Mekanisme | Status |
|---|---|---|
| Data proprietary terkurasi | Fakta listing append-only (I-3) + jejak audit (I-4) membangun riwayat kepercayaan yang tidak dimiliki scraper | [Usulan] mengikuti prinsip desain dokumen induk |
| Biaya peralihan kurator | Setiap pemilik usaha yang mengoreksi datanya sendiri (AUD-09) menanam investasi di platform | [Ideasi] |
| Kepercayaan segmen sensitif | Mode sederhana untuk lansia + dua bahasa — segmen yang diabaikan agregator | [Ideasi]; risiko Q-59 belum teruji |
| Fokus geografis sempit | Klojen penuh terverifikasi mengalahkan kota separuh terverifikasi | [Ideasi] |

## 3. Yang BUKAN moat [Usulan — jangan dipakai sebagai argumen]

1. Stack teknologi (Next.js/Prisma/PostgreSQL) — komoditas.
2. Prompt/jawaban AI semata — tanpa data terverifikasi, jawaban berubah
   menjadi hal umum LLM yang bisa direplikasi siapa pun.
3. Kerja sama pemerintah — platform ini justru independen [Data-internal].

## 4. Ancaman terhadap moat [Usulan]

| Ancaman | Kenapa serius | Mitigasi kandidat |
|---|---|---|
| Agregator besar dengan data volumen tinggi + distribusi kuat | Kecepatan cakupan mengalahkan akurasi pada persepsi pengguna awal | Bermain di segmen yang menghargai akurasi (mancanegara, lansia, perantara) |
| Kebocoran biaya token / kuota | Merusak ekonomi unit | Kuota fail-closed (NFR-L-AI-03) sudah menahan risiko ini |
| Kelelahan kurasi 3 orang tim | Cakupan berhenti tumbuh; data kedaluwarsa menurunkan kepercayaan | `show_hard_stale` default false (D4) menjaga kualitas tampilan sambil menunggu kapasitas |
| Keputusan hukum terbuka (Q-30, Q-55) | Menunda peluncuran publik | Pendampingan ahli hukum; jangan berimprovisasi sendiri |

## 5. Pertanyaan terbuka [Usulan]

1. Berapa lama data listing tetap dianggap layak sebelum wajib diverifikasi
   ulang? [Tidak diketahui — kebijakan staleness belum ditetapkan]
2. Apakah relasi kurator–UMKM bisa dijadikan kontrak eksklusif data?
   [Tidak diketahui — perlu tinjauan hukum; bukan kompetensi AI]
