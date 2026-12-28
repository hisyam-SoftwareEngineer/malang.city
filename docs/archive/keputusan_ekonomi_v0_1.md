---
project: malang.city
dokumen: Kerangka Keputusan Ekonomi, Tuas Pemerintah (Legal), dan Keputusan Teknis (API + Pipeline AI Coding)
version: 0.1
status: Usulan. Tidak ada keputusan Final baru. Belum diperiksa oleh Hisyam. Fakta regulasi dicek lewat web, teks asli peraturan belum dibaca
last_updated: 2026-11-26
disusun_oleh: Claude (sesi 2026-11-26, lanjutan)
terkait: audit_teknis_dan_schema_db_malang_city_v0_1.md, dokumentasi_proyek_malang_city_v1_3.md (Bagian 5, 11, 12, 16, 18), Q-02, Q-04, Q-07, Q-29
---

# Kerangka Keputusan: Ekonomi, Pemerintah (Legal), dan Teknis

## 0. Cara memakai dokumen ini di sesi lain

- Semua isi berstatus **Usulan** kecuali yang berlabel [Fakta-sekunder] atau [Fakta-primer] beserta sumbernya. Jangan mengubah Usulan, Asumsi, Hipotesis, atau Open Question menjadi keputusan. Status Final hanya berasal dari decision log di dokumen proyek (Bagian 4).
- Dokumen ini melengkapi `audit_teknis_dan_schema_db_malang_city_v0_1.md` (audit AUD-01 s/d AUD-15, invarian I-1 s/d I-8, schema 21 tabel). Istilah seperti `listing_facts`, `unanswered_queries`, dan I-2 merujuk ke dokumen itu.
- Tugas yang disarankan untuk sesi lanjutan: (a) tantang model uang di Bagian 3 dan cari variabel yang terlewat; (b) periksa teks asli PP 20/2026, PP 33/2026, dan PP 8/2021 serta peraturan turunannya; (c) uji apakah resep review di Bagian 6 realistis untuk tim 3 orang; (d) setelah keputusan struktur entitas dan Q-29 tertutup, turunkan menjadi spesifikasi OpenAPI v0 dan konfigurasi CI.
- Label yang dipakai: [Fakta-primer], [Fakta-sekunder], [Klaim-pihak], [Data-internal], [Estimasi], [Asumsi], [Hipotesis], [Pilihan pemilik], [Usulan], [Tidak diketahui], [Belum ditetapkan].

### Batas analisis

- Peran "penasihat bisnis" dipakai sebagai lensa, bukan sumber data. Tidak ada angka pendapatan, harga, atau biaya yang diketahui; semuanya [Tidak diketahui] sampai ada [Data-internal].
- Fakta regulasi diambil dari pencarian web (artikel DJP di pajak.go.id, media hukum dan ekonomi, jurnal ilmiah). Teks peraturan asli **belum dibaca**. Verifikasi ke JDIH atau sumber resmi, dan konsultasikan ke profesional.
- Klaim tentang bias evaluator LLM bersumber dari makalah arXiv; hasilnya spesifik pada model dan tugas yang diuji, bukan jaminan untuk semua kasus.
- Nama alat (Pest, PHPStan/Larastan, Pint, Infection, Deptrac, Spectral, `composer audit`) dan nomor RFC/OWASP disebut dari pengetahuan umum dan **belum diverifikasi** ketersediaan serta versinya.
- Saya (Claude) adalah LLM. Jangan menjadikan sesi AI mana pun sebagai reviewer tunggal atas kode yang ditulisnya sendiri.

## 1. Kesimpulan

1. **Uang ada di selisih antara biaya menjaga data tetap benar dan nilai yang dibayar pihak yang terbantu.** Data terverifikasi adalah aset yang menyusut (TTL berfungsi seperti depresiasi). Pembayar pertama yang paling masuk akal adalah perantara (hotel, homestay, agen, kampus, komunitas), karena yang mereka beli adalah waktu staf yang bisa diukur. UMKM satuan menyusul, karena nilainya bergantung pada lalu lintas yang belum ada. [Hipotesis; dokumen proyek §16].
2. **Pemerintah:** yang dirancang adalah optimasi legal (insentif, pemilihan struktur, minimisasi data), bukan penghindaran yang melanggar hukum. Alasan praktis: pendiri berusia 17 tahun (kontrak dan akun butuh pendamping dewasa), aturan pajak baru memang dibuat untuk menutup pemecahan entitas, dan produk dijual dengan klaim "tepercaya" sehingga satu sengketa menghapus *moat*.
3. **Teknis:** perhatian manusia adalah sumber daya paling langka di tim 3 orang. Pusatkan di kontrak (data dan API) serta invarian; serahkan sisanya ke AI. Review yang tidak bias berarti: oracle deterministik sebagai hakim, reviewer dari model berbeda, dan reviewer yang diukur dengan bug yang ditanam, bukan dipercaya begitu saja.

## 2. Abstraksi: empat variabel

| Variabel | Isi untuk malang.city |
|---|---|
| Aliran nilai | Wisatawan memakai gratis (lalu lintas). Perantara membayar karena staf berhenti menjawab pertanyaan yang sama. |
| Aset | Data lapangan bertanggal. Menyusut sesuai TTL dan tumbuh linear terhadap tenaga verifikasi. |
| Kurva biaya | Verifikasi: linear terhadap tenaga kerja (batas skala sebenarnya). Inferensi AI: turun dengan cache. |
| Kendala | Kapasitas hukum pendiri di bawah 18 tahun, PDP, ketergantungan pada fasilitas Biru Kreatif (Q-29), waktu sekitar 5 minggu. |

## 3. Aliran uang dan ekonomi

### 3.1 Model [Usulan]

```
Net_12bln ≈ Σ R_perantara + Σ R_UMKM
          − N_listing × (V0 + k × Vr)    # menjaga aset: verifikasi awal + cek ulang
          − Q × Cq                       # inferensi per percakapan (biaya akuisisi)
          − biaya tetap
```

| Variabel | Sumber ukur | Status |
|---|---|---|
| V0 (verifikasi awal per listing) | `verification_visits` (on_site) dan OB-3 | [Tidak diketahui] |
| Vr (cek ulang per listing) | `verification_visits` (phone) | [Tidak diketahui] |
| k (frekuensi cek ulang) | Turunan TTL soft/hard | [Asumsi] |
| Cq (biaya per percakapan) | Token di `ai_messages` (Q-04) | [Tidak diketahui] |
| Q (volume percakapan) | `ai_conversations` | [Tidak diketahui] |
| R (pendapatan) | Komitmen K4/K5 dan OB-4 (di luar DB aplikasi) | [Tidak diketahui] |

Schema v0.1 sudah mengumpulkan 4 dari 6 variabel (V0, Vr, Cq, Q). R diukur lewat wawancara dan tindak lanjut komitmen, bukan lewat DB aplikasi.

### 3.2 Implikasi mikroekonomi [Usulan atau Hipotesis]

- **Batas atas harga perantara = nilai waktu staf yang dihemat** (pertanyaan berulang x menit x biaya staf). Ukur lewat K5-01, K5-02, K5-09. Jangan menghitung dari harapan lalu lintas, karena belum ada lalu lintas dan klaim lalu lintas dilarang (E-4, E-5).
- **Biaya skala ada di tenaga verifikasi, bukan server.** Alokasikan verifikasi berdasarkan permintaan: tempat yang paling sering ditanyakan dan tidak terjawab (`unanswered_queries`) diverifikasi lebih dulu (belanja modal berbasis permintaan).
- **Cold start teratasi lewat urutan.** Perantara membayar untuk penghematan tenaga, bukan untuk lalu lintas, jadi sisi bayar tidak harus menunggu sisi pengguna ramai. [Hipotesis; uji lewat H-09].
- **Rp0 tunai tidak sama dengan biaya ekonomi nol.** Fasilitas Biru Kreatif [Klaim-pihak] adalah subsidi dalam bentuk barang berjangka waktu dengan ketergantungan; batas kuota dan IP masih Q-29.

### 3.3 Makroekonomi (hanya yang relevan)

- Wisatawan mancanegara sekitar 2,3% dari total 2024 [Estimasi: 48.309 ÷ (2.073.317 + 48.309); Fakta-sekunder, Satu Data Kota Malang 2024, keyakinan sedang]. Segmen mancanegara adalah [Pilihan pemilik], tetapi volume uangnya lebih mungkin datang dari arus domestik. Uji nilai per kepala, bukan jumlah.
- Biaya inferensi mungkin berdenominasi USD [Tidak diketahui; tergantung penyedia di balik Biru Kreatif]. Risiko kurs baru muncul saat lepas dari fasilitas tersebut.
- Inflasi harga makanan bisa mempercepat perubahan harga, sehingga TTL harga mungkin perlu lebih pendek [Hipotesis; uji dari data OB-3].

## 4. Tuas pemerintah yang sah

| Tuas | Fakta (berlabel) | Implikasi |
|---|---|---|
| PPh final UMKM (PP 20/2026) | [Fakta-sekunder; artikel DJP dan media; dicek 2026-11-26; teks PP belum dibaca.] Berlaku mulai 22 April 2026. Tarif tetap 0,5% dengan batas omzet Rp4,8 miliar per tahun. CV dan PT umum dikeluarkan dari fasilitas; wajib pajak orang pribadi dan PT Perorangan dapat memakainya tanpa batas waktu. Pembebasan omzet Rp500 juta hanya untuk wajib pajak orang pribadi. Salah satu tujuan aturan ini adalah mencegah pemecahan usaha menjadi banyak entitas oleh orang atau keluarga yang sama. | Pada skala awal, selisih pajak antar struktur kecil dibanding risiko IP, liabilitas, dan kapasitas hukum. Jangan memecah entitas. Pilihan struktur bukan soal tarif semata. |
| PT Perorangan | [Fakta-sekunder; PP 8/2021 dan media hukum.] Syarat: memenuhi kriteria usaha mikro/kecil, satu pemegang saham, pendiri WNI berusia minimal 17 tahun dan cakap hukum, dan pendiri hanya dapat mendirikan satu kali dalam setahun. Pendirian lewat pernyataan elektronik, tanpa akta notaris. Sebuah kajian ilmiah menyebut ketidakpastian hukum karena batas usia pendiri (17) berbeda dari batas cakap hukum umum. | Teks aturan terbuka untuk usia 17, tetapi "cakap hukum" di bawah 18 tidak pasti. Keputusan sulit dibalik, jadi butuh notaris atau konsultan pajak dan pendamping dewasa (Q-02). Waktu keputusan: **sebelum rupiah pertama**. |
| PDP (PP 33/2026) | [Fakta-sekunder.] Ditetapkan 16 Juli 2026, kepatuhan penuh wajib mulai 16 Januari 2027. Denda administratif maksimal 2% dari pendapatan tahunan (Pasal 185), tidak otomatis dan bisa nol. | Denda finansial kecil bila pendapatan mendekati nol, tetapi sanksi lain dan reputasi tetap ada. Arsitektur minim data (sesi anonim, retensi pendek, tanpa data kesehatan) menurunkan biaya kepatuhan. Ini penghindaran yang sah karena memang tidak memproses datanya. Kewajiban spesifik (misalnya penunjukan pejabat PDP untuk pengendali tertentu) perlu dinilai ahli hukum. |
| PSE | [Verifikasi ke sumber resmi; belum diperiksa di sesi ini.] | Masukkan ke daftar periksa sebelum peluncuran publik. |
| Dinas Pariwisata (B2G) | Dokumen §13: surat dukungan atau pilot terbatas, bukan pendapatan awal dan bukan eksklusif. | Tunda B2G. Pengadaan butuh badan hukum dan siklusnya lambat [Hipotesis]. |
| Fasilitas Biru Kreatif | [Klaim-pihak] hosting, database, AI API. | Lihat 3.2 dan Q-29. |

### Batas yang tidak boleh dilampaui

- Penghindaran yang melanggar hukum tidak dirancang dalam dokumen ini. Optimasi legal (insentif, pemilihan struktur, minimisasi data) boleh.
- Anggota tim di bawah 18 tahun: kontrak, rekening, dan badan usaha memerlukan pendamping dewasa dan konsultasi hukum. Tidak menerima uang, nomor rekening, atau tanda tangan kontrak sebelum itu ada (E-5, Q-02).

## 5. Keputusan teknis D1: gaya API

| Opsi | Kelebihan | Kekurangan |
|---|---|---|
| A. Monolit Blade/Livewire, tanpa API publik | Paling cepat | Tidak ada kontrak yang bisa diperiksa mesin. Perantara/QR dan klien lain nanti menuntut kerja ulang. |
| **B. REST contract-first (OpenAPI) tipis + admin monolit** | AI mendapat spesifikasi yang bisa diuji otomatis. Batas stabil untuk AI Guide. | Biaya awal di jalur 5 minggu. |
| C. GraphQL | Fleksibel | Permukaan serangan dan biaya lebih besar; tidak sepadan untuk 25–30 listing. |

**Rekomendasi [Usulan]: B**, dengan permukaan kecil (sekitar 8–10 endpoint [Asumsi]): `listings`, `guide/messages`, `change-requests`, `health`. Pemicu tinjau ulang: bila Q-07 memilih Inertia dan tidak ada klien eksternal sebelum demo, pertahankan OpenAPI hanya untuk `/guide`.

Prinsip API:
- Respons guide membawa `sources[]` (dirender server dari DB, I-2), `freshness`, `outcome` (enum stabil), dan `quota_remaining`.
- Header `Idempotency-Key` pada POST guide, agar percobaan ulang di jaringan lemah tidak memotong kuota dua kali.
- Error memakai format problem-details (RFC 9457) [verifikasi nomor RFC]. Kuota habis memakai 429 dengan `Retry-After`.
- Uang berupa integer rupiah, waktu ISO 8601 dengan offset, paginasi kursor, versi `/v1` dengan perubahan aditif saja.
- Tidak ada PII di URL. Token `change-requests` diperiksa per objek (OWASP API Security Top 10 [verifikasi versi]).
- **Tanpa streaming di P0.** Validator (I-2) butuh jawaban lengkap sebelum klaim ditampilkan; streaming dan validasi pasca-generasi saling bertentangan. Keputusan ini dapat dibalik.

## 6. Keputusan teknis D2: pipeline AI menulis dan mereview kode

| Opsi | Masalah |
|---|---|
| A. AI yang sama menulis dan mereview | Bias evaluator (lihat bukti di bawah). |
| **B. Generator + reviewer model berbeda + gerbang deterministik; perhatian manusia ditaruh menurut tingkat risiko** | Butuh kedisiplinan CI. |
| C. Manusia mereview semua | Tidak muat di tim 3 orang dalam sekitar 5 minggu. |

**Rekomendasi [Usulan]: B.**

### Bukti bias evaluator [Fakta-sekunder; dicek 2026-11-26]

- Makalah "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv 2404.13076) menemukan bahwa GPT-3.5 Turbo, GPT-4, dan Llama 2 cenderung tidak proporsional menyukai ringkasan buatan sendiri dibanding buatan model lain atau manusia, dan kekuatan bias berkorelasi dengan kemampuan mengenali keluaran sendiri.
- Makalah "Do LLM Evaluators Prefer Themselves for a Reason?" (arXiv 2504.03846) melaporkan bahwa preferensi merugikan terhadap jawaban sendiri yang salah tetap muncul, model yang lebih kuat lebih sulit menyadari kesalahannya, dan penalaran panjang sebelum vonis dapat menguranginya.
- Batas: hasil spesifik pada model dan tugas yang diuji; belum tentu berlaku persis pada kode Laravel.

### Resep review yang tidak bias [Usulan]

1. **Oracle deterministik sebagai hakim.** Pest, PHPStan/Larastan, Pint, `composer audit`, tes arsitektur (Pest arch atau Deptrac), linter OpenAPI (Spectral) plus contract test, tes migrasi di engine target, dan mutation testing (Infection) untuk validator, kuota, dan kesegaran [verifikasi ketersediaan dan versi]. Temuan reviewer hanya dihitung bila disertai tes gagal atau jejak yang bisa direproduksi. "LGTM" tidak punya bobot.
2. **Independensi.** Reviewer dari keluarga model atau vendor berbeda dengan konteks terpisah. Ini mengurangi bias tetapi tidak menghapus galat yang berkorelasi, sehingga poin 1 tetap hakim [Hipotesis].
3. **Buta dan adversarial.** Reviewer menerima spesifikasi, diff, dan hasil tes, tanpa alasan atau penilaian diri generator. Tugasnya: temukan cacat, urutkan keparahan, sertakan reproduksi. Pisahkan lintasan per kekhawatiran (keamanan, privasi/PDP, pelanggaran I-1 s/d I-8, aksesibilitas, performa).
4. **Tes ditulis lebih dulu dan tidak bisa diubah generator.** Tes berasal dari kriteria penerimaan oleh manusia atau agen lain. CI memblokir perubahan pada berkas tes tanpa persetujuan manusia; kalau tidak, AI akan "memperbaiki" tes yang gagal dengan melemahkannya.
5. **Kalibrasi reviewer dengan bug yang ditanam.** Tanam sekitar 10 cacat [Usulan, angka tanpa dasar data] di cabang sandbox pada modul validator dan kuota, lalu ukur berapa yang tertangkap. Ambang penerimaan reviewer [Belum ditetapkan] sampai ada baseline.
6. **Tingkat risiko menentukan mata manusia.** Tingkat 1 (wajib dibaca manusia): validator, kuota, retensi dan persetujuan, auth, migrasi fakta, prompt. Tingkat 2 (review AI plus CI): CRUD dan UI. Tingkat 3 (CI saja): boilerplate.
7. **Spesifikasi sebagai batas kualitas.** Format: konteks, batasan, non-goals, kriteria penerimaan, urutan kerja, definition of done. Satu modul per PR.
8. **Rantai pasok.** Setiap dependensi baru disetujui manusia dan dicek di registry, karena AI bisa mengarang nama paket. Pin versi lewat lockfile.

## 7. Risiko dan asumsi paling rapuh

1. **Harga perantara dibatasi hemat staf.** Belum diuji [Hipotesis]. Uji lewat K5-01/02/09 dan komitmen OB-4. Jangan menerima uang dulu (E-5).
2. **Struktur entitas** sulit dibalik dan kapasitas hukum di bawah 18 tidak pasti. Hanya profesional dan pendamping dewasa yang bisa memutuskan.
3. **Ketergantungan Biru Kreatif** (kuota, IP). Tanpa Q-29, model biaya bertumpu pada subsidi yang tidak tertulis.
4. **Contract-first menambah beban** di jalur kritis. Pangkas endpoint sebelum memangkas gerbang CI.
5. **Reviewer lintas vendor** bisa tetap buta pada cacat yang sama; itu sebabnya oracle deterministik menjadi hakim.
6. **Segmen mancanegara kecil secara volume** (sekitar 2,3%) sementara berstatus [Pilihan pemilik] sebagai sasaran utama. Nilai per kepala belum diketahui.

## 8. Langkah berikutnya dan ukuran keberhasilan

| Langkah | Pemilik | Ukuran |
|---|---|---|
| Konsultasi notaris atau konsultan pajak bersama wali dewasa soal struktur, sebelum menerima rupiah | Hisyam | Memo tertulis berisi opsi, biaya, dan risiko |
| Pastikan K5 mencatat angka beban pertanyaan dan waktu staf | Tim inti | Angka tercatat untuk seluruh sesi K5 |
| Tulis OpenAPI v0 dan pasang gerbang CI (termasuk proteksi berkas tes) | Hisyam, Fahry | Contract test hijau; perubahan tes tanpa persetujuan terblokir |
| Kalibrasi reviewer dengan bug yang ditanam | Hisyam | Baseline recall tercatat; ambang ditetapkan |
| Catat keputusan di decision log | Hisyam | Entri tercatat |

## 9. Open questions baru (usulan untuk dicatat)

| ID usulan | Pertanyaan | Kenapa penting |
|---|---|---|
| Q-33 | Struktur entitas apa yang dipakai saat rupiah pertama masuk, dan siapa pendamping dewasanya? | Kapasitas hukum, liabilitas, kepemilikan IP |
| Q-34 | API contract-first atau monolit tanpa API publik? | Kontrak yang bisa diuji mesin dan kanal perantara |
| Q-35 | Ambang penerimaan reviewer AI setelah baseline bug yang ditanam? | Kepercayaan terhadap review otomatis |
| Q-36 | Berapa nilai waktu staf perantara per pertanyaan berulang? | Batas atas harga B2B |

## 10. Sumber yang ditemukan (belum diverifikasi ke teks asli)

- PP 20/2026 (PPh final UMKM): artikel DJP di pajak.go.id (judul "PP 20/2026: Tarif PPh 0,5% bagi UMKM Orang Pribadi Berlaku Selamanya"); antaranews.com/berita/5599549 (CV dan PT dikeluarkan dari fasilitas); pajakku.com/artikel/aturan-pajak-umkm-yang-masih-berlaku-dalam-pp-202026 (pembebasan Rp500 juta khusus orang pribadi).
- PT Perorangan: hukumonline.com (klinik dan berita tentang syarat pendirian PT perorangan); jdih.kemenkeu.go.id (PP 8/2021, unduhan PDF); jurnal.syntaxliterate.co.id (kajian ketidakpastian usia pendiri di bawah 18 tahun).
- PP 33/2026 (PDP): meridianhukum.com/peraturan/pp-no-33-tahun-2026; justisio.com/blog/pp-pdp-disahkan-jangan-sampai-kena-sanksi; news.harianjogja.com (denda hingga 2%, Pasal 185).
- Bias evaluator LLM: arxiv.org/abs/2404.13076; arxiv.org/abs/2504.03846.

## 11. Append ke PROJECT_STATE.md

```
### 2026-11-26 — Claude
- Aksi: kerangka keputusan ekonomi, pemerintah (legal), dan teknis (API + pipeline AI coding)
- Status: Usulan; fakta regulasi dicek via web (PP 20/2026, PP 33/2026, syarat PT Perorangan), teks asli belum dibaca
- Keputusan baru: tidak ada
- Open questions baru: struktur entitas sebelum rupiah pertama (Q-02/Q-33); gaya API (contract-first vs monolit); ambang kalibrasi reviewer; nilai waktu staf perantara (K5)
- Perlu update: dokumen proyek §11/§12 (model biaya dan pendapatan), katalog (API), audit_teknis_dan_schema_db v0.1 (gabungkan jadi v0.2)
```

## Changelog

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-11-26 | Dokumen awal: abstraksi, model uang, tuas pemerintah (PPh final UMKM, PT Perorangan, PDP), keputusan D1 (API) dan D2 (pipeline AI coding dengan review tidak bias), risiko, open questions. |
