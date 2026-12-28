---
doc: docs/legal/q30-q55-legal-brief.md
rev: 0.1
tanggal: 2026-12-23
status: Draf — belum ditinjau oleh konsultan hukum eksternal
penulis: Tim Teknis malang.city (disiapkan untuk diserahkan ke konsultan hukum)
ditujukan_kepada: Konsultan Hukum Privasi / Praktisi UU PDP
rahasia: Ya — dokumen internal, belum untuk distribusi publik
---

# Ringkasan Hukum — Q-30 & Q-55
## Retensi Log Percakapan AI dan Dasar Pemrosesan Data Pengguna
### malang.city — Draf untuk Konsultasi Hukum

---

## Pendahuluan

Dokumen ini disiapkan oleh tim teknis malang.city untuk memperoleh pendapat hukum dari konsultan
yang berpengalaman di bidang privasi data dan regulasi Indonesia, khususnya Undang-Undang Nomor 27
Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) dan Peraturan Pemerintah Nomor 71 Tahun 2019
tentang Penyelenggaraan Sistem dan Transaksi Elektronik (PP 71/2019), serta memperhatikan
Peraturan Pemerintah Nomor 33 Tahun 2026 yang berlaku efektif pada 16 Januari 2027 (PP 33/2026).

---

## (a) Ringkasan Produk dan Data yang Diproses

### 1. Gambaran Produk

**malang.city** adalah platform informasi wisata kota Malang yang menyediakan:

1. **Direktori tempat** — data lokasi, jam buka, harga, dan fasilitas tempat usaha/wisata di
   Kota Malang yang dikurasi dan diverifikasi secara manual oleh tim.
2. **AI Guide** — antarmuka percakapan berbasis model bahasa besar (LLM) yang menjawab pertanyaan
   pengguna menggunakan data direktori terverifikasi (Retrieval-Augmented Generation / RAG).
   AI Guide **tidak** menghasilkan jawaban dari pengetahuan umum LLM; seluruh jawaban berasal
   dari data direktori yang telah diverifikasi.

### 2. Data yang Diproses oleh AI Guide

| Kategori Data | Rincian | Dasar Hukum Sementara |
|---------------|---------|----------------------|
| Identitas pengguna | Pseudonim (`userRef`) — HMAC-SHA256 dari ID akun; bukan nama, email, atau identitas langsung | Belum dikonfirmasi |
| Pertanyaan pengguna | Teks pertanyaan (opsional; default tidak disimpan — lihat Q-30) | Belum dikonfirmasi |
| Metadata percakapan | Jumlah token, latensi, outcome, model yang digunakan, timestamp | Belum dikonfirmasi |
| IP address | Hash IP — opsional, hanya untuk pembatasan laju penyalahgunaan; bukan kuota | Belum dikonfirmasi |
| Locale/bahasa | String locale (mis. `id`, `en`) | Kepentingan sah operasional |
| Referral source | Kode referral anonim (mis. dari QR hotel) | Kepentingan sah operasional |

**Prinsip minimisasi data yang sudah diterapkan secara teknis:**
- Konten pesan (`content`) di-set `NULL` secara default; tidak disimpan sampai ada kebijakan
  retensi yang dikonfirmasi (I-8 fail-closed).
- Kolom `purgeAfter` tersedia di skema database untuk penghapusan otomatis.
- Identitas pengguna disimpan sebagai pseudonim HMAC, bukan ID asli.
- Pertanyaan yang tidak terjawab disimpan hanya dalam bentuk hash ternormalisasi, bukan teks asli.

### 3. Penyedia LLM

Penyedia model bahasa besar yang digunakan belum ditetapkan (Q-29a). Risiko transfer data
lintas negara akan muncul bergantung pada penyedia yang dipilih — evaluasi ini memerlukan
analisis DPA (Data Processing Agreement) dengan penyedia tersebut, yang merupakan bagian dari
pertanyaan Q-30.

---

## (b) Pertanyaan Spesifik Q-30: Retensi Log Percakapan AI

### Pertanyaan Hukum

Tim teknis memerlukan pendapat hukum atas pertanyaan-pertanyaan berikut:

**Q-30.1** — Apakah terdapat dasar hukum yang sah di bawah PP 71/2019 dan/atau UU PDP 27/2022
untuk menyimpan log percakapan pengguna dengan AI Guide (baik konten pesan maupun metadata),
dan jika ya, dasar hukum mana yang paling tepat diterapkan?

**Q-30.2** — Apakah penyimpanan metadata saja (tanpa konten pesan) — meliputi: pseudonim
pengguna, jumlah token, latensi, outcome (answered/refused/etc.), versi model, dan timestamp —
sudah memenuhi kewajiban pencatatan operasional tanpa memerlukan dasar hukum tambahan untuk
penyimpanan konten pesan?

**Q-30.3** — Jika konten pesan perlu disimpan, berapa lama periode retensi yang wajar dan
proporsional untuk platform informasi wisata skala kota dengan tidak lebih dari ~10.000 pengguna
aktif pada fase awal?

**Q-30.4** — Apakah hash ternormalisasi dari pertanyaan yang tidak terjawab (tanpa teks asli,
tanpa PII) diperlakukan sebagai data pribadi di bawah UU PDP, mengingat hash tersebut tidak
dapat secara langsung mengidentifikasi seseorang?

### Konteks Teknis untuk Konsultan

Secara teknis, sistem telah dirancang dengan prinsip *privacy by design*:

- **Fail-closed**: tidak ada konten pesan yang disimpan sampai kebijakan retensi dikonfigurasi
  secara eksplisit oleh operator.
- **Scrubber PII**: sistem memiliki modul `scrubPii` yang menghapus nomor telepon Indonesia,
  alamat email, NIK (16 digit), dan nomor kartu dari teks pengguna sebelum data diproses lebih
  lanjut. Scrubber ini adalah filter heuristik, bukan jaminan mutlak.
- **Pseudonimisasi**: identitas pengguna diproses sebagai HMAC-SHA256, sehingga operator sistem
  tidak dapat menghubungkan log percakapan ke identitas asli pengguna tanpa kunci HMAC.

### Relevansi Regulasi

- **UU PDP 27/2022, Pasal 20**: Pemrosesan data pribadi memerlukan salah satu dari: persetujuan,
  pemenuhan kontrak, kewajiban hukum, kepentingan vital, pelaksanaan tugas publik, atau
  kepentingan sah (*legitimate interest*).
- **PP 71/2019, Pasal 14**: Penyelenggara Sistem Elektronik wajib menjamin keamanan dan
  keandalan sistem, termasuk pengelolaan data log.
- **PP 33/2026** (berlaku 16 Januari 2027): Sebagai peraturan pelaksana UU PDP, PP ini
  diperkirakan memuat ketentuan lebih rinci tentang kewajiban pemrosesan data, termasuk
  retensi. **Tim memerlukan konfirmasi apakah PP 33/2026 memuat ketentuan retensi spesifik
  untuk log AI/chatbot.**

---

## (c) Pertanyaan Spesifik Q-55: Dasar Pemrosesan Akun dan Persetujuan Usia

### Pertanyaan Hukum

**Q-55.1** — Apakah deklarasi biner "Saya berusia 18 tahun ke atas" (kotak centang atau tombol
konfirmasi) yang dilakukan pengguna pada saat pendaftaran akun memenuhi persyaratan persetujuan
di bawah PP 71/2019 Pasal 14 dan UU PDP Pasal 24–26?

**Q-55.2** — Apakah diperlukan mekanisme verifikasi usia yang lebih kuat (misalnya: upload KTP,
verifikasi NIK via Dukcapil) mengingat:
(a) Platform ini diakses publik termasuk oleh wisatawan asing; dan
(b) PP 33/2026 yang akan berlaku Januari 2027 mungkin memuat ketentuan lebih ketat tentang
    pemrosesan data anak?

**Q-55.3** — Format dan penempatan notifikasi persetujuan yang diperlukan: di mana, kapan, dan
dalam format apa notifikasi privasi dan persetujuan pemrosesan data harus ditampilkan kepada
pengguna agar memenuhi UU PDP?

**Q-55.4** — Apakah terdapat kewajiban khusus terkait persetujuan orang tua/wali untuk pengguna
di bawah umur, dan bagaimana penerapannya secara praktis pada platform publik tanpa verifikasi
usia yang kuat?

### Konteks Teknis untuk Konsultan

Sistem saat ini (R0) menerapkan:
- Alur pendaftaran akun via email+password atau Google OIDC.
- Halaman `/[locale]/login` dengan copy "Masuk / Daftar".
- Pengguna dianggap menyetujui kebijakan privasi saat membuat akun (implicit consent via terms).
- **Belum ada**: kotak centang eksplisit persetujuan pemrosesan data, verifikasi usia aktif,
  atau mekanisme persetujuan orang tua.

Kolom `consent_version` di tabel `ai_conversations` telah disiapkan untuk mencatat versi
persetujuan yang berlaku saat percakapan dimulai. Riwayat versi tersedia di
`docs/legal/consent-versions.md`.

### Relevansi Regulasi

- **UU PDP 27/2022, Pasal 24**: Persetujuan harus diberikan secara eksplisit, bebas, spesifik,
  terinformasi, dan tidak ambigu.
- **UU PDP 27/2022, Pasal 25**: Pemrosesan data anak memerlukan persetujuan orang tua/wali.
- **UU PDP 27/2022, Pasal 26**: Hak-hak subjek data, termasuk hak untuk menarik persetujuan.
- **PP 71/2019, Pasal 14**: Penyelenggara wajib menyediakan kebijakan privasi yang dapat diakses.
- **PP 33/2026** (berlaku Januari 2027): Diduga memuat ketentuan tentang keberatan atas
  pemrosesan otomatis dan perlindungan data pribadi anak — **konfirmasi diperlukan**.

---

## (d) Timeline Regulasi

| Tanggal | Peristiwa | Implikasi bagi malang.city |
|---------|-----------|---------------------------|
| 5 Oktober 2022 | UU PDP 27/2022 diundangkan | Berlaku 2 tahun setelah diundangkan (Okt 2024) |
| Oktober 2024 | UU PDP 27/2022 berlaku penuh | Semua kewajiban UU PDP berlaku |
| 16 Juli 2026 | PP 33/2026 ditetapkan dan diundangkan | Peraturan pelaksana UU PDP resmi |
| **16 Januari 2027** | **PP 33/2026 berlaku efektif** | Masa transisi 6 bulan berakhir; **semua kewajiban PP 33/2026 wajib dipenuhi** |
| Januari 2027 | Target demo malang.city | **Platform harus sudah patuh PP 33/2026 pada saat peluncuran** |

**Catatan kritis**: Target demo malang.city adalah Januari 2027, bertepatan dengan tanggal
berlakunya PP 33/2026. Tim memerlukan kepastian hukum tentang kewajiban teknis yang harus
dipenuhi **sebelum** platform diluncurkan ke publik.

---

## Tindak Lanjut yang Diminta

1. **Pendapat tertulis** atas Q-30.1 s/d Q-30.4 dan Q-55.1 s/d Q-55.4.
2. **Rekomendasi konkret** tentang:
   - Format dan teks notifikasi privasi yang patuh regulasi.
   - Periode retensi yang direkomendasikan untuk metadata dan konten percakapan.
   - Langkah minimum untuk memenuhi kewajiban PP 33/2026 pada Januari 2027.
3. **Daftar pertanyaan tambahan** yang perlu dijawab tim teknis sebelum konsultan dapat
   memberikan pendapat definitif.

---

## Lampiran Teknis

- Skema database: `MalangCity/prisma/schema/ai-guide.prisma`
- Konfigurasi retensi: `MalangCity/src/shared/lib/env.ts` (variabel `AI_MESSAGE_RETENTION_DAYS`,
  `AI_MESSAGE_RETAIN_METADATA`)
- Modul scrubber PII: `MalangCity/src/modules/ai-guide/domain/pii-scrubber.ts`
- Riwayat versi consent: `docs/legal/consent-versions.md`
- Guardrails teknis AI: `docs/features/02-ai-guide/guardrails.md`
- Audit teknis dan schema: `docs/tech/audit-teknis-schema.md` (§A.4.3, AUD-07)

---

*Dokumen ini disiapkan oleh tim teknis malang.city semata-mata untuk tujuan memperoleh pendapat
hukum. Tidak ada pernyataan dalam dokumen ini yang merupakan pendapat hukum. Seluruh isi
berstatus draf dan tunduk pada koreksi berdasarkan pendapat konsultan hukum.*
