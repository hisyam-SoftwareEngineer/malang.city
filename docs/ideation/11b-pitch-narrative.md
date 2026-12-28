---
doc: docs/ideation/11b-pitch-narrative.md
rev: 0.1
tanggal: 2026-12-23
status: Usulan — pitch ideation; semua klaim berlabel; tidak ada angka yang dikarang
baca-bila: Penyusunan pitch investor; ringkasan proyek satu halaman
induk: docs/ideation/00-root.md
sumber:
  - docs/ideation/03-model-bisnis.md
  - docs/ideation/07-go-to-market.md
  - docs/ideation/10-ekspansi-dan-opsi.md
  - docs/tech/audit-teknis-schema.md
  - docs/research/market-size.md
  - PROJECT_STATE.md
---

# malang.city — Narasi Pitch Investor (satu halaman)

> **Aturan dokumen ini:** Setiap klaim berlabel. `[Fakta-sekunder]` = sumber
> eksternal yang bisa diperiksa. `[Hipotesis]` = masuk akal tetapi belum diuji.
> `[Akan diukur saat demo]` = data akan tersedia Januari 2027. `[Tidak
> diketahui]` = variabel yang nyata tetapi belum ada angkanya. Tidak ada angka
> yang dikarang.

---

## (a) Masalah

Wisatawan di Kota Malang — terutama yang berbahasa Inggris dan kelompok lansia
— menghadapi friksi informasi yang nyata: jam buka tercantum di Google sudah
kadaluwarsa, harga di platform agregator tidak diperbarui, dan tidak ada sumber
tunggal yang bisa dipercaya untuk pertanyaan sederhana seperti "apakah tempat
ini buka sekarang, berapa harganya, dan bagaimana aksesnya?" `[Hipotesis —
menunggu konfirmasi wawancara K1–K5; skrip tersedia di
docs/research/skrip-wawancara-v1.md]`. Petugas hotel dan homestay menghabiskan
waktu staf menjawab pertanyaan berulang yang sama `[Hipotesis — akan diukur
lewat K5-01, K5-02, K5-09]`. Kesenjangan antara informasi yang beredar dan
kondisi aktual di lapangan adalah masalah yang dapat diukur dan diselesaikan
dengan kombinasi verifikasi manusia + panduan berbasis AI.

---

## (b) Solusi dan Diferensiasi

**malang.city** adalah direktori wisata lokal terverifikasi dengan AI Guide
(RAG) yang menjawab pertanyaan wisatawan berdasarkan fakta yang dicek langsung
di lapangan, bukan dari halaman web atau ulasan yang tidak bertanggal.

Diferensiasi utama:

- **Human-verified, bukan crowdsourced.** Setiap fakta (jam buka, harga, akses
  fisik) punya `verification_id`, tanggal observasi, dan TTL — fakta yang
  kadaluwarsa secara otomatis diberi peringatan atau dianggap tidak ada data
  `[Usulan; docs/tech/audit-teknis-schema.md §A.1 AUD-01, AUD-03]`.
- **AI-grounded, bukan AI-hallucinated.** AI Guide hanya mengutip `fact_id`
  yang ada di basis data terverifikasi; sumber dan tanggal dirender oleh server
  dari DB, bukan ditulis LLM. Jawaban tanpa sumber yang valid jatuh ke fallback
  "tidak tahu" `[Usulan; docs/tech/audit-teknis-schema.md §A.4.1 I-2, §A.5]`.
- **Dua bahasa (Indonesia + Inggris)** dengan terjemahan mesin berlabel, bukan
  terjemahan tersembunyi `[Usulan; docs/tech/audit-teknis-schema.md §A.4.3
  listing_translations]`.
- **Netralitas wajib:** pembayaran tidak bisa membeli urutan rekomendasi
  `[Data-internal; docs/ideation/03-model-bisnis.md §4, A-09]`.

---

## (c) Beachhead

**Kecamatan Klojen, demo Januari 2027, 25–30 listing terverifikasi.**

Klojen dipilih karena konsentrasi destinasi wisata, kuliner, dan akomodasi
dalam satu kecamatan yang bisa dijangkau tim inti 3 orang dalam ~5 minggu
sprint `[Data-internal; PROJECT_STATE.md]`. Target demo bukan peluncuran
publik, melainkan proof-of-concept operasional: AI Guide aktif, login Google
berfungsi, kurator mampu mengisi dan memperbarui data, dan setidaknya dua kanal
distribusi QR (via perantara hotel/homestay) aktif `[Usulan;
docs/ideation/07-go-to-market.md §1]`.

---

## (d) Pasar

| Metrik | Angka | Label | Sumber |
|---|---|---|---|
| Total kunjungan wisatawan Kota Malang 2024 | ±2.121.626 kunjungan (2.073.317 domestik + 48.309 mancanegara) | `[Fakta-sekunder; keyakinan sedang]` | Satu Data Kota Malang 2024 (dikutip via `docs/tech/audit-teknis-schema.md §B.3.3`; URL sumber belum dikonfirmasi langsung) |
| Porsi wisatawan mancanegara | ~2,3% dari total | `[Fakta-sekunder; keyakinan sedang]` | Derivasi dari angka di atas |
| Jumlah akomodasi (penginapan, hotel, homestay) di Klojen | — | `[Tidak diketahui]` | Belum diriset; sumber yang disarankan: BPS Kota Malang "Statistik Hotel dan Akomodasi" |
| Jumlah UMKM F&B di Klojen | — | `[Tidak diketahui]` | Belum diriset; sumber yang disarankan: BPS Sensus Ekonomi atau Dinas UMKM Kota Malang |
| Rata-rata pengeluaran wisatawan per kunjungan | — | `[Tidak diketahui]` | Belum diriset; sumber yang disarankan: Nesparnas / Survei Dinas Pariwisata |
| Penetrasi digital UMKM Klojen | — | `[Tidak diketahui]` | Akan diisi lewat observasi OB-3 (berapa dari 25–30 listing yang punya Google Business Profile aktif) |
| Volume pertanyaan berulang per perantara per minggu | — | `[Akan diukur saat demo]` | Wawancara K5-01, K5-02, K5-09 (`docs/research/k5-channel-validation.md`) |
| Kesediaan bayar UMKM untuk paket listing terverifikasi | — | `[Akan diukur saat demo]` | Modul K4-P Gabor-Granger (`docs/research/skrip-wawancara-v1.md §K4-P`); tangga harga Rp50k–300k/bulan |

**Yang akan tersedia dari demo (Januari 2027):** laju verifikasi per kurator
(OB-3), tingkat friksi login tamu QR (K5-H2), konversi awal UMKM (K4-P),
sinyal komitmen perantara (T-10 go/no-go: ≥2 dari 5 hotel bersedia bagikan QR
AND ≥1 setuju pilot 2 minggu) `[Akan diukur saat demo]`.

---

## (e) Empat Aliran Pendapatan

### M1 — Paket Tenant Listing (UMKM/Usaha Wisata)

| Aspek | Keterangan |
|---|---|
| Penerima nilai | UMKM mendapat profil dua bahasa terverifikasi, dapat diperbarui lewat kurator |
| Bukti saat ini | Kesediaan bayar `[Tidak diketahui]`; harga paket `[Tidak diketahui]`; uji K4-P sedang dirancang |
| Biaya per unit | Verifikasi awal V0 `[Tidak diketahui]`; cek ulang Vr `[Tidak diketahui]`; keduanya akan diukur via `verification_visits.effort_minutes` (OB-3) |
| Go/no-go trigger | ≥60% responden K4-P mau bayar ≥Rp100k/bulan → lanjut ke spec S6; <40% → tinjau ulang proposisi nilai `[Usulan; docs/research/skrip-wawancara-v1.md §K4-P]` |
| Status evidens | `[Ideasi]` — belum ada data harga atau volume |

### M2 — Sponsor / Kemitraan Konten Terverifikasi

| Aspek | Keterangan |
|---|---|
| Penerima nilai | Sponsor (merek atau lembaga) yang ingin berasosiasi dengan data tepercaya |
| Bukti saat ini | Tidak ada; model ini bergantung pada trafik yang belum ada |
| Kendala keras | Netralitas rekomendasi AI (A-09) tidak boleh dilanggar; sponsor tidak bisa membeli urutan tampil `[Data-internal; docs/ideation/03-model-bisnis.md §4]` |
| Pendapatan per unit | `[Tidak diketahui]` |
| Go/no-go trigger | Hanya dievaluasi setelah trafik terukur dan setelah ada keputusan tentang slot sponsor yang tidak melanggar A-09 `[Hipotesis]` |
| Status evidens | `[Ideasi]` — model belum diuji sama sekali |

### M3 — Freemium / Subscription Wisatawan (Kuota AI Lebih Tinggi)

| Aspek | Keterangan |
|---|---|
| Penerima nilai | Wisatawan yang sering menggunakan AI Guide dan ingin kuota lebih besar |
| Bukti saat ini | Kuota dasar ditetapkan via `AI_ANON_QUOTA` (default 1 untuk sesi anonim via QR) dan kuota per akun login; volume percakapan Q `[Tidak diketahui]` |
| Risiko khusus | Segmen lansia (K2/K3) yang paling membutuhkan panduan justru paling friksi terhadap login — subscription menambah lapisan hambatan `[Hipotesis; docs/ideation/03-model-bisnis.md §5]` |
| Pendapatan per unit | `[Tidak diketahui]` |
| Go/no-go trigger | Hanya dievaluasi setelah volume percakapan dan nilai per percakapan terukur dari demo `[Akan diukur saat demo]` |
| Status evidens | `[Ideasi]` — model paling spekulatif dari empat aliran |

### M4 — Concierge QR untuk Perantara B2B (Hotel / Homestay / Agen)

| Aspek | Keterangan |
|---|---|
| Penerima nilai | Hotel/homestay/agen menghemat waktu staf yang dihabiskan menjawab pertanyaan tamu berulang |
| Bukti saat ini | Hipotesis nilai "waktu staf yang dihemat = batas atas harga" `[Hipotesis; docs/tech/audit-teknis-schema.md §B.3.2]`; uji go/no-go T-10 dirancang di `docs/research/k5-channel-validation.md` |
| Batas atas harga | Nilai waktu staf perantara per pertanyaan berulang `[Tidak diketahui — Q-36; docs/tech/audit-teknis-schema.md §D]` |
| Risiko M4 | D2 FINAL (login wajib sebelum AI Guide) menambah friksi di sisi tamu hotel — ini risiko yang diketahui dan harus diungkap ke pembeli `[Data-internal; docs/ideation/03-model-bisnis.md §2, PROJECT_STATE.md §Risiko aktif Q-59]` |
| Go/no-go trigger | T-10: ≥2 dari 5 hotel bersedia aktif bagikan QR AND ≥1 setuju pilot 2 minggu `[Usulan; docs/research/k5-channel-validation.md]` |
| Status evidens | `[Ideasi]` — paling mungkin jadi pembayar pertama karena unit nilai terukur; belum ada data komitmen |

---

## (f) Roadmap Ekspansi

**Prinsip:** satu level lebih dulu berjalan sehat sebelum membuka level
berikutnya. Ekspansi tidak boleh memecah kapasitas kurasi.
`[Usulan; docs/ideation/10-ekspansi-dan-opsi.md §3]`

```
Klojen (demo Jan 2027)
  └─ 25–30 listing terverifikasi
  └─ AI Guide + login Google aktif
  └─ Setidaknya 1 kanal distribusi QR aktif
        │
        ▼ [Pemicu: data demo menunjukkan M1 atau M4 layak jalan]
Kota Malang (kecamatan lain)
  └─ Laju ekspansi mengikuti kapasitas kurasi terukur (OB-3)
  └─ Model ekonomi unit per listing terbukti positif
        │
        ▼ [Pemicu: E1 — moat terbukti; operasi Klojen untung]
Replikasi kota lain (E1)
  └─ "Satu kota terverifikasi penuh" = unit yang bisa dicetak ulang
  └─ Kurator lokal per kota dengan playbook yang sama
  └─ [Ideasi; docs/ideation/10-ekspansi-dan-opsi.md §2 E1]
```

Ekspansi ke kota lain (E1) hanya dievaluasi setelah loop produk berputar di
satu kota dan operasi Klojen menunjukkan unit economics positif
`[Hipotesis; docs/ideation/10-ekspansi-dan-opsi.md §3]`.

---

## (g) Risiko yang Diungkap Jujur

**Q-59 — Friksi login tamu hotel (KRITIS)**
D2 FINAL mewajibkan login sebelum AI Guide aktif. Tamu yang memindai QR di
lobby hotel harus membuat akun terlebih dahulu. Ini adalah hambatan nyata,
terutama untuk wisatawan lansia dan tamu mancanegara yang tidak familier dengan
alur login. Mitigasi yang sedang dirancang: progressive disclosure (satu kuota
AI gratis untuk sesi anonim dari QR referral yang terotorisasi, D2a Usulan),
namun keputusan ini belum diratifikasi. Rencana uji usabilitas K2/K3/K5 sudah
disiapkan tetapi belum dieksekusi.
`[DATA-INTERNAL; PROJECT_STATE.md §Risiko aktif; docs/research/q59-usability-test-plan.md]`

**Timeline legal (PP 33/2026 — PDP)**
Kepatuhan penuh atas PP 33/2026 (peraturan pelaksana UU PDP) wajib mulai 16
Januari 2027 — bertepatan dengan target demo. Legal brief sudah disiapkan
(`docs/legal/q30-q55-legal-brief.md`), tetapi pendapat hukum eksternal masih
pending. Arsitektur minim data yang sudah diterapkan (retensi pendek, tanpa
data diagnosis, consent domain logic tertulis) menurunkan risiko, tetapi tidak
menghapusnya sampai pendapat hukum diterima.
`[Fakta-sekunder; keyakinan sedang — docs/tech/audit-teknis-schema.md §A.1 Status regulasi]`

**Kapasitas kurator**
Tim inti 3 orang harus mengisi, memverifikasi, dan menyetujui 25–30 listing
dalam ~5 minggu sprint. Laju verifikasi nyata belum diketahui — ini adalah
variabel kritis yang akan diukur di demo via `verification_visits.effort_minutes`
(OB-3). Jika laju terlalu lambat, ekspansi ke Kota Malang harus menunggu
rekrutmen kurator eksternal dengan insentif yang belum didefinisikan.
`[Hipotesis; docs/ideation/07-go-to-market.md §5; PROJECT_STATE.md §PROBLEM 8]`

**Ketergantungan fasilitas Biru Kreatif**
Hosting, database, dan AI API saat ini bergantung pada fasilitas Biru Kreatif
`[Klaim-pihak]`. Kuota, IP, dan model biaya AI belum dikonfirmasi (Q-29). Model
biaya bertumpu pada subsidi yang tidak tertulis — ini adalah risiko ketergantungan
vendor yang baru bisa dinilai setelah Q-29 dijawab.
`[Hipotesis; docs/tech/audit-teknis-schema.md §B.3.2, §B.7]`

**Kapasitas hukum pendiri**
Pendiri berusia 17 tahun; kontrak, rekening, dan badan usaha memerlukan
pendamping dewasa dan konsultasi hukum. Tidak ada rupiah yang boleh diterima
sebelum struktur entitas dan pendamping dewasa tersedia.
`[Fakta-sekunder; docs/tech/audit-teknis-schema.md §B.4 PT Perorangan, E-5, Q-02]`

---

## (h) Yang Kami Butuhkan

1. **Validasi hipotesis lapangan** — wawancara K1–K5 membutuhkan waktu dan
   akses ke wisatawan, pengelola hotel, dan UMKM di Klojen. Ini bukan pekerjaan
   yang bisa dilakukan dari meja `[Akan diukur saat demo]`.

2. **Pendapat hukum eksternal** atas Q-30 (retensi log chat) dan Q-55 (consent
   berlapis) sebelum 16 Januari 2027. Brief sudah siap; konsultan privasi belum
   ditunjuk `[Data-internal; docs/legal/q30-q55-legal-brief.md]`.

3. **Pendamping dewasa dan konsultan pajak/notaris** untuk memutuskan struktur
   entitas sebelum rupiah pertama masuk (Q-33, Q-02) `[Data-internal;
   PROJECT_STATE.md]`.

4. **Konfirmasi Q-29** — engine DB, kuota, model, dan kebijakan backup di
   fasilitas Biru Kreatif. Tanpa ini, model biaya tidak bisa dihitung.

5. **Runway waktu** — tim 3 orang, ~5 minggu, demo Januari 2027. Investor yang
   masuk sebelum demo mendapat data nyata dari sprint, bukan proyeksi.

---

*Dokumen ini berstatus Usulan. Tidak ada angka proyeksi yang dikarang. Semua
klaim berlabel sesuai konvensi proyek. Investor yang menginginkan angka pasar
yang belum tersedia disarankan menunggu laporan demo Januari 2027.*
