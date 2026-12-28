---
doc: guide/05-ai-guide
modul: AI Guide (S5), proyeksi dari catalog/S5-ai-guide.md rev 0.2
rev: 0.1
tanggal: 2026-11-26
status: Usulan (belum diperiksa Hisyam)
sumber-dibaca: PANDUAN_GUIDE_DEVELOPER §3, §5, §6, §7; guide/00-konvensi-api v0.1; catalog/S5-ai-guide rev 0.2; audit v0.2 (I-1..I-8, §A.5, §B.5, §B.6)
kesiapan: Bersyarat (Q-29a, Q-04, Q-30, Q-34, Q-55, Q-57; lihat tiap kartu)
---

# Cara membaca
- Ikuti `00-konvensi-api` KV-01..KV-12; kartu hanya mencatat yang spesifik. Hanya ada **satu endpoint** AI Guide di R0: `POST /v1/guide/messages` [Usulan; bergantung Q-34, Q-07].
- Kartu memangkas dan menyusun ulang T2 di `catalog/S5-ai-guide.md`; gherkin lengkap tetap di sana. Hal baru dari sesi ini (D1–D4) berstatus Usulan sampai dicatat Hisyam.
- Fitur pendukung A-10..A-15, A-18, A-20, A-21, A-23..A-26 dicakup kartu A-01/A-02/A-03/A-06a. A-16 milik S3. A-22 dan A-06b Ditahan.

### A-01 Tanya-jawab dari data direktori (RAG)   [R0 | P0 | Usulan]
Tujuan: menjawab pertanyaan tempat hanya dari data terverifikasi, dengan sumber, tanggal, dan label kesegaran. US: 14, 17, 32, 45, 52, 53, 54 | Q/H: Q-29a, Q-30, Q-31, Q-50, Q-55, Q-57, Q-58; H-05

Endpoint
| Method | Path | Akses | Fungsi |
|---|---|---|---|
| POST | /v1/guide/messages | Sesi pengguna terautentikasi (D2) | Satu pertanyaan, satu jawaban utuh (KV-09) |

Request : `message` (string, wajib, panjang maks [Belum ditetapkan]); `locale` (id/en, opsional); `ui_mode` (standard/simple, opsional); `context[]` (opsional, lihat A-02); `conversation_id` (opsional, penanda klien). Header `Idempotency-Key` (KV-05).
Response: 200 + `outcome`, `answer` (klaim lolos), `data_blocks[]` (nilai DB berlabel), `sources[]` (nama, `listing_id`, jenis verifikasi, tanggal), `freshness`, `map_link`, `quota_remaining`, `request_id`.
Error   : 401 `auth_required`; 422 pesan kosong atau terlalu panjang (tanpa LLM, tanpa potong kuota); 429 kuota akun (`Retry-After`); 429 `rate_limited` (IP); 200 + `degraded_quota` bila budget global habis (Q-42, default); konflik `Idempotency-Key`: kode [Belum ditetapkan].
Aturan wajib : I-1 (hanya listing published), I-2 dan I-9 (sumber dan nilai tampil dirender server dari DB), I-3, I-5, I-7, I-8 (tanpa retensi: tidak ada baris chat), KV-10, KV-12, A-09. LLM hanya mengembalikan klaim + `fact_id` + `requested_fact_keys`. Klaim gagal validator dibuang; nilai yang tak tercakup diisi dari DB dengan label (terverifikasi / perlu dicek ulang / DATA LAMA). hard_stale tidak jadi dasar rekomendasi. Fallback "tidak tahu" hanya bila tidak ada nilai tercatat.
Data : baca `listings`, `listing_facts`, `fact_definitions`, `listing_opening_hours`, `listing_translations`; tulis (bila retensi aktif) `ai_conversations`, `ai_messages`, `ai_message_sources`; selalu `unanswered_queries`. PII: `ai_messages.content` berisiko, terenkripsi; `user_ref` pseudonim; IP tidak disimpan. Retensi [Belum ditetapkan; Q-30].
Selesai bila : AC-A01-01..14 hijau; set uji emas (minimal 30 kasus [Usulan; angka tanpa dasar data]: jawab, tidak tahu, stale, injeksi, lintas bahasa) hijau dengan LLM di-mock; tes I-2, I-8, I-9 hijau.
Indikator sukses : nol teks LLM tanpa sumber tervalidasi dan semua kasus injeksi ditolak/dinetralkan di set uji emas; proporsi `outcome` (termasuk `answered_partial`) dilaporkan; penolakan validator karena format ditetapkan dari baseline uji (NFR-AI-05); pemahaman label DATA LAMA diuji pada pengguna ([Data-internal] setelah n dan tanggal).
Tingkat risiko : 1 (validator, renderer, prompt, retensi, kuota).
Jangan : mengasumsikan penyedia/model LLM, harga token, durasi retensi, angka kuota, TTL final, batas umur tampil, atau akun penagihan Google; menampilkan teks LLM yang tidak tervalidasi; menerjemahkan angka/jam/harga lewat LLM; menyimpan IP; menjawab rute dari pengetahuan LLM.
Status siap : **Bersyarat** (Q-29a, Q-30, Q-34, Q-55, Q-57; semua angka lewat konfigurasi, tes memakai mock).

### A-02 Percakapan   [R0 | P0 | Usulan]
Tujuan: pertanyaan lanjutan tanpa mengulang konteks. US: 16 | Q/H: Q-51 (D1), Q-54; H-05
Endpoint: sama dengan A-01; tambahan request `context[]` dan `conversation_id`; `sources[].listing_id` untuk membangun konteks.
Request : `context[]` maks N pasangan {pertanyaan, `listing_id`} [N Belum ditetapkan], tanpa teks jawaban sebelumnya; ukuran request dibatasi [Belum ditetapkan].
Aturan wajib : server **stateless** (D1); konteks tidak tepercaya (A-13, uji injeksi); `listing_id` divalidasi published; tiap giliran menjalankan pipeline A-01 penuh; rujukan ambigu → satu pertanyaan klarifikasi; tiap giliran memotong kuota 1; tidak ada pengalaman atau opini pribadi AI; rekomendasi hanya dari fakta fresh/soft-stale.
Data : tidak ada data percakapan di server tanpa retensi (I-8); `conversation_id` bukan kunci otorisasi.
Selesai bila : AC-A02-01..07; set uji multi-giliran (rujukan, drift, injeksi bertahap) hijau.
Indikator sukses : nol pelanggaran aturan grounded di set uji multi-giliran (NFR-AI-12).
Tingkat risiko : 1 (prompt dan konteks). Jangan : menaruh jawaban lama di prompt sebagai fakta; menambah memori lintas sesi.
Status siap : **Bersyarat** (N konteks dan batas ukuran [Belum ditetapkan]).

### A-03 Multibahasa   [R0 | P0 | Usulan, dasar Final (decision log bahasa)]
Tujuan: pertanyaan dan jawaban ID/EN; bahasa lain best effort berlabel. US: 14, 21 | Q/H: Q-53, Q-08; H-12
Endpoint: sama dengan A-01; `locale` (id/en); locale lain diterima sebagai petunjuk.
Aturan wajib : bahasa jawaban = bahasa pertanyaan, `locale` eksplisit menang; angka, jam, harga, label kesegaran, dan teks fallback dari template i18n ID/EN; `listing_translations` dipakai hanya bila `source_hash` cocok; terjemahan mesin berlabel "terjemahan otomatis"; nama listing dan alamat tidak diterjemahkan; bahasa lain tidak masuk set uji emas R0.
Data : `listing_translations`, `ai_conversations.locale` (bukan PII; bersama referral bisa menjadi profil ringan, Q-52).
Selesai bila : AC-A03-01..06; kasus lintas bahasa (EN ke data ID) lolos.
Indikator sukses : rekap bahasa lain (H-12) dicatat agregat; kasus lintas bahasa lolos di set uji emas.
Tingkat risiko : 2. Jangan : menerjemahkan nilai kritis lewat LLM; menjanjikan kualitas bahasa selain ID/EN.
Status siap : **Bersyarat** (Q-53 default; penyedia terjemahan = penyedia LLM [Asumsi; belum diketahui]).

### A-04 Mode Sederhana   [R0 | P0 | Usulan]
Tujuan: lansia atau pendamping menyelesaikan satu pertanyaan tanpa kebingungan. US: 15, 40 | Q/H: Q-45, Q-47, Q-54; H-06, H-07, H-08
Endpoint: sama dengan A-01; `ui_mode` per request hanya untuk format keluaran; tidak disimpan.
Aturan wajib : hanya presentasi dan panjang jawaban yang berubah; aturan grounded, validator, label kesegaran, dan fallback sama; tombol mode terjangkau keyboard; tombol `map_link` dan label DATA LAMA tampil dalam teks besar; tidak ada istilah "gagap teknologi" atau klaim "ramah lansia"; pilihan mode di klien.
Data : tidak ada penyimpanan `ui_mode` di server (Q-54); preferensi aksesibilitas bisa tergolong data sensitif.
Selesai bila : AC-A04-01..06; uji pengguna 5–10 peserta termasuk lansia/pendamping tercatat.
Indikator sukses : peserta uji K2/K3 menyelesaikan tugas "tanya satu hal" tanpa bantuan; ambang [Belum ditetapkan; dari uji prototipe]. Karena D2, ukur juga kesulitan login (US-52).
Tingkat risiko : 2. Jangan : melonggarkan validator demi jawaban ringkas; mengaitkan mode dengan kondisi pengguna.
Status siap : **Bersyarat** (ukuran huruf, kontras, maks butir [Belum ditetapkan]).

### A-06a Kuota dasar   [R0 | P0 | Usulan]
Tujuan: menjaga kuota API dan pengalaman pengguna gratis. US: 19, 33, 34 | Q/H: Q-04, Q-29a, Q-32, Q-38, Q-42
Endpoint: tanpa endpoint baru; memakai `Retry-After`, `quota_remaining`, `outcome`.
Error : 429 kuota akun; 429 `rate_limited` (IP); 200 + `degraded_quota` (budget global atau kill switch).
Aturan wajib : kunci = `user_ref` (D2); urutan cek kill switch → IP longgar → kuota akun → budget global; pemotongan atomik; refund bila `outcome=error`; tidak potong untuk 401/422/degraded/idempotent replay; semua angka dari konfigurasi, **konfigurasi kosong atau penyimpanan penghitung gagal → AI tertutup (fail-closed)**; budget global dalam token; jendela reset harian WIB [Asumsi].
Data : penghitung di cache `quota:{user_ref}:{window}` [Bersyarat Q-29a: cache persisten atau fail-closed]; tanpa tabel baru; tanpa IP; agregat harian ke log operasional tanpa PII.
Selesai bila : AC-A06-01..09 hijau, termasuk tes konkurensi.
Indikator sukses : tidak ada panggilan LLM setelah batas (nol di tes); biaya per percakapan terukur dari log uji (Q-04) sebelum angka kuota difinalkan.
Tingkat risiko : 1. Jangan : mengasumsikan angka kuota, driver cache, atau harga token; fail-open.
Status siap : **Bersyarat** (Q-29a, Q-04, Q-42 default).

### A-09 Netralitas rekomendasi   [R0 | P0 prinsip | Usulan]
Tujuan: status bayar tidak memengaruhi jawaban organik. US: 47 | Q/H: Q-16, Q-17; H-10
Endpoint: tidak ada.
Aturan wajib : input retrieval, pemilihan, dan pengurutan hanya fakta `ai_visible`, relevansi, dan kesegaran; tidak ada kolom status bayar atau tier pada tabel yang dibaca AI (kelak di tabel terpisah); indeks ringkas dan prompt tanpa nama tenant; tie-break non-komersial [Belum ditetapkan]; slot berlabel kelak di komponen UI terpisah (tidak ada di R0); perubahan yang menambah atribut komersial = tingkat risiko 1 dan diblokir CI tanpa persetujuan manusia; klaim netralitas di UI atau materi penjualan hanya setelah terbukti.
Data : tidak ada.
Selesai bila : AC-A09-01..05 hijau; tes arsitektur terpasang di CI.
Indikator sukses : dua listing berfakta identik dengan atribut sintetis berbeda menghasilkan urutan dan isi identik (tes lolos); penerimaan slot berlabel (H-10) diukur lewat K4-12, [Hipotesis] sampai ada n dan tanggal.
Tingkat risiko : 1. Jangan : menambah atribut komersial ke pipeline AI; menulis klaim netralitas sebelum tes lolos.
Status siap : **Siap untuk R0** (Q-17 tetap terbuka tetapi tidak menghalangi).

### A-27 Tautan arah Google Maps   [R0 | P0 | Usulan]
Tujuan: pengguna dituntun oleh aplikasi peta yang dikenal, tanpa langkah rute dari AI. US: 14, 53 | Q/H: Q-48 (D3), Q-58
Endpoint: tidak ada; `map_link` di respons A-01.
Aturan wajib : `https://www.google.com/maps/dir/?api=1&destination=<lat,lng>` dibangun server dari koordinat listing published (I-1), URL-encoded, tanpa unsur dari input pengguna, tanpa `origin`; host allowlist; label "Buka di Google Maps. Rute dihitung oleh Google, bukan malang.city."; tidak ada kunci API atau akun penagihan di R0. Parameter `api=1` wajib dan panjang URL maks 2.048 karakter [Fakta-primer; cuplikan dokumen resmi Google Maps URLs, dicek 2026-11-26; halaman penuh belum dibaca].
Data : koordinat dari `listings`; lokasi pengguna tidak diterima malang.city.
Selesai bila : AC-A01-12, AC-A01-13 hijau.
Tingkat risiko : 2. Jangan : memakai API berbasis kunci sebelum Q-58 selesai; menampilkan langkah rute dari LLM.
Status siap : **Siap untuk R0**; upgrade API = Q-58 (Bersyarat: akun penagihan butuh pendamping dewasa Q-02, kuota gratis per SKU, ketentuan layanan).

## Changelog
| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-11-26 | Awal: kartu A-01, A-02, A-03, A-04, A-06a, A-09, A-27 |
