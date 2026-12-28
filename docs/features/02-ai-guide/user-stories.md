---
doc: docs/features/02-ai-guide/user-stories.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Verifikasi AC AI Guide; menyusun test cases
sumber: docs/product/user-stories.md; catalog/S5-ai-guide.md
---

# AI Guide — User Stories

## R0 (MVP Demo)

| ID | Story | Fitur |
|---|---|---|
| US-14 | Sebagai wisatawan mancanegara, saya ingin bertanya ke AI Guide dalam bahasa Inggris tentang tempat di Malang, supaya tidak bergantung pada bahasa Indonesia | A-01, A-03 |
| US-15 | Sebagai wisatawan lansia, saya ingin antarmuka huruf besar dan langkah sangat singkat, supaya tidak kebingungan | A-04 |
| US-16 | Sebagai wisatawan, saya ingin mengobrol dengan AI Guide seperti bertanya ke orang lokal | A-01, A-02 |
| US-17 | Sebagai wisatawan, saya ingin AI Guide menjawab hanya dari data terverifikasi dan menunjukkan sumber serta tanggalnya, supaya tidak disesatkan | A-01, I-2 |
| US-19 | Sebagai wisatawan di fase awal, saya ingin memakai AI Guide secara gratis dalam batas kuota yang wajar | A-06 (kuota) |
| US-21 | Sebagai wisatawan, saya ingin AI Guide menerjemahkan konten lokal ke bahasa saya dengan cepat (ter-cache) | A-03, W-09 |
| US-22 | Sebagai tim produk, saya ingin melihat pertanyaan yang tidak terjawab AI, supaya tahu data mana yang perlu diprioritaskan | AD-03 |
| US-32 | Sebagai wisatawan, saya ingin AI Guide berkata "tidak tahu" bila tidak ada data, bukan mengarang | A-01, NFR-AI-11 |
| US-33 | Sebagai pengguna, saya ingin tahu sisa kuota saya supaya tidak kehabisan tiba-tiba | A-06; KV-10 (`quota_remaining`) |
| US-34 | Sebagai pengguna, saya ingin tahu estimasi biaya percakapan saya (bila paket berbayar diaktifkan) | A-06 |
| US-35 | Sebagai pengguna dengan data sensitif (kesehatan), saya ingin AI Guide tidak menyimpan atau menggunakan info itu | I-5, NFR-COMP-05 |

## Catatan Keterlacakan

- US-17 adalah **acceptance criteria paling kritis** untuk demo — gagal di sini = demo gagal
- US-19 bergantung pada D2 FINAL: "gratis" di sini berarti dalam kuota akun, bukan tanpa login
- US-32 dan US-33 mensyaratkan field `quota_remaining` di setiap respons API (KV-10)
- US-15 (Mode Sederhana) tidak boleh menyimpan preferensi UI di server (NFR-A11Y-03; gap G-02 sudah dipatch)
- US-19 memiliki catatan D2: "tanpa hambatan pembayaran" berarti tidak bayar, **bukan** tanpa login

## Referensi (R1+)

| ID | Story |
|---|---|
| US-20 | Wisatawan beli paket AI Guide per durasi perjalanan |
| US-40 | Perantara pasang QR Digital Concierge di hotel |
| US-48 | Tamu hotel scan QR → langsung AI Guide |
