---
project: malang.city
dokumen: Panduan Wawancara dan Observasi
version: 1.1
status: Usulan. Belum dijalankan; belum ada data. Disesuaikan untuk jalur cepat pra-demo Januari 2027
last_updated: 2026-11-25
terkait: dokumentasi_proyek_malang_city_v1_3.md (Bagian 5, 7, 16, 18, 19), docs\product\user-stories.md, docs\research\lembar-catat.md
---

# Panduan Wawancara dan Observasi (malang.city)

## 0. Cara memakai dokumen ini
- Dokumen ini mengatur **cara mengumpulkan bukti**, bukan menyimpulkan. Semua isi di sini bukan fakta tentang pasar; yang berstatus fakta hanya yang berlabel [Fakta-primer] atau [Fakta-sekunder] beserta sumbernya.
- Label yang dipakai: **[Fakta-primer]**, **[Fakta-sekunder]**, **[Klaim-pihak]**, **[Data-internal]** (hasil wawancara/uji tim, wajib ada n dan tanggal), **[Estimasi]**, **[Asumsi]**, **[Hipotesis]**, **[Pilihan pemilik]**, **[Usulan]**, **[Tidak diketahui]**, **[Belum ditetapkan]**.
- Temuan baru boleh disebut **[Data-internal]** hanya setelah dicatat di lembar catat dengan jumlah sampel (n) dan tanggal. Sebelum itu, statusnya tetap [Hipotesis].
- Sampel kecil bersifat **indikatif, bukan representatif**. Hasilnya menentukan arah uji berikutnya dan bahan bukti nyata saat **Demo Januari 2027**, bukan klaim ukuran pasar.
- Hasil tidak boleh dipakai sebagai angka pasar, testimoni, atau klaim di pitch deck sebelum direkap dan diberi label.

## 1. Tujuan dan keputusan yang dibantu
Tujuan (diselaraskan dengan tenggat Demo Januari 2027 **[Usulan 2026-11-25]**):
1. Mengumpulkan **25–30 data listing terverifikasi nyata di Klojen** (`OB-3` & `OB-2`) sebagai basis data AI Guide saat demo sekaligus mengukur tingkat kesalahan info online yang ada saat ini (`H-01`).
2. Menguji apakah **pelaku usaha wisata Klojen (`K4`) dan perantara (`K5`: hotel/homestay, agen, kampus, komunitas)** bersedia memberikan komitmen data nyata dan melihat nilai layanan (`H-02`, `H-09`, `H-10`).
3. Memvalidasi kebutuhan nyata **wisatawan (`K1`) serta lansia dengan dan tanpa pendamping (`K2`, `K3`)** guna memoles antarmuka Mode Sederhana dan alur AI Guide sebelum demo (`H-04` s/d `H-08`, `H-11`, `H-12`).

| Pertanyaan terbuka | Dibantu oleh |
|---|---|
| Q-03 Bentuk AI Guide (gratis berkuota vs paket perjalanan) | K1, K2, K3 (H-11) |
| Q-05 Masalah nyata wisatawan dan lansia | K1, K2, K3, OB-1 |
| Q-06 Model pasar berbasis wisatawan | Semua kelompok (input persentase), RM-2 |
| Q-08 Prioritas bahasa | K1, K4, K5 (H-12) |
| Q-15 Pesaing AI guide | RM-1 |
| Q-16 Kriteria skala usaha | K4-S2 |
| Q-17 Pengaruh status bayar terhadap rekomendasi AI | K4-12 (H-10) |
| Q-21, Q-23 Program Underrated | K4-17 (hanya reaksi awal; tidak diprioritaskan sebelum demo) |

**Ditunda:** penyandang kebutuhan khusus tidak diwawancarai pada tahap ini [Pilihan pemilik, percakapan 2026-11-25; status Usulan]. Bidang aksesibilitas khusus (misalnya lebar kursi roda) tidak diamati. Yang diamati hanya kenyamanan fisik dasar bagi lansia (`OB-2`).

## 2. Hipotesis yang diuji

Semua hipotesis di bawah berstatus **[Hipotesis]** kecuali tertulis lain. Ambang adalah **[Usulan]** untuk keputusan internal dan bukan bukti statistik.

| ID | Hipotesis | Status | Diuji lewat | Ambang dukungan dan pemicu tinjau ulang [Usulan] |
|---|---|---|---|---|
| H-01 | Pelaku usaha wisata di Klojen mengalami masalah visibilitas atau info usaha yang salah/kedaluwarsa, dan sudah mengeluarkan uang atau waktu untuk mengatasinya. | [Hipotesis] | K4, OB-3 | 3 dari 5 K4 menyebut masalah tanpa dipancing dan sudah mengeluarkan uang/waktu. OB-3: persentase listing dengan info online tidak cocok dicatat sebagai bukti lapangan saat demo. |
| H-02 | Pelaku usaha bersedia memberikan komitmen data nyata dan menganggap harga konkret bulanan wajar untuk layanan yang tersedia, tanpa janji eksposur. | [Hipotesis] | K4 | Sedikitnya 2 dari 5 K4 menyatakan harga konkret wajar DAN menjalankan komitmen data nyata dalam 7 hari (`OB-4`). Di bawah itu: geser prioritas B2B ke perantara (`K5`). |
| H-03 | Satu listing dapat diverifikasi dengan biaya (waktu dan tunai) lebih kecil daripada nilai yang bersedia dibayar usaha. | [Hipotesis] | OB-3, K4 | Catat median waktu dan biaya tunai per listing dari 25–30 titik di Klojen. |
| H-04 | Wisatawan mengalami kesulitan info lokal yang belum teratasi alat yang ada, dan sebagian sudah mengeluarkan uang atau waktu khusus untuk mengatasinya. | [Hipotesis] | K1, K2, K3, OB-1, riset pesaing | 3 dari 5 K1 menyebut masalah spontan dan cara mengatasinya, dan 2 dari 5 pernah mengeluarkan uang/waktu khusus. |
| H-05 | Wisatawan mempercayai dan mau mencoba pemandu percakapan jika jawabannya bersumber dari data terverifikasi, dengan sumber dan tanggal. | [Hipotesis] | K1, K2, K3 | Sedikitnya 2 dari 5 per kelompok menyetujui dihubungi lagi untuk uji prototipe pra-demo. Pernyataan 'tertarik' tidak dihitung. |
| H-06 | Pada lansia yang bepergian dengan pendamping, pendamping yang mencari info dan memegang ponsel. | [Asumsi] (pilihan pemilik) | K2 | 3 dari 5 K2: pendamping yang mencari info dan memegang ponsel. Jika sebaliknya, alur lansia mengoperasikan sendiri tetap pusat. |
| H-07 | Ada cukup banyak lansia yang bepergian tanpa pendamping untuk menjadi segmen sendiri, dengan kebutuhan berbeda dari K2. | [Hipotesis] | K3 | Catat dihubungi vs setuju vs menolak. Jika 5 sesi K3 sulit tercapai dalam waktu rekrutmen pra-demo, catat sebagai indikasi segmen kecil/sulit dijangkau. |
| H-08 | Info kenyamanan dasar tempat (tangga/lantai, tempat duduk, toilet, jarak jalan, drop-off) dicari lansia atau pendampingnya dan sulit didapat sekarang. | [Hipotesis] | K2, K3, K4, OB-2 | 6 dari 10 (K2 dan K3 digabung) menaruh sedikitnya satu item kenyamanan fisik di tiga teratas, dan 3 dari 10 pernah kesulitan menemukan infonya. |
| H-09 | Perantara (hotel/homestay, agen, kampus, komunitas) menerima pertanyaan tamu yang berulang tentang Malang dan bersedia memasang tautan/QR uji coba atau membayar. | [Hipotesis] | K5 | 3 dari 5 K5 melaporkan pertanyaan berulang dan 2 dari 5 menjalankan komitmen nyata (`OB-4`). |
| H-10 | Pelaku usaha dapat menerima slot berlabel terpisah dan tidak menuntut pengaruh ke urutan jawaban organik. | [Hipotesis] | K4 | 3 dari 5 K4 menerima slot berlabel terpisah. |
| H-11 | Bentuk bayar yang masuk akal bagi wisatawan dan rentang harga wajarnya (jika kelak dimonetisasi). | [Hipotesis] | K1, K2, K3 | Tanpa ambang. Dicatat sebagai rentang pembanding (fase awal diuji gratis berkuota). |
| H-12 | Ada bahasa selain Indonesia dan Inggris yang sering dibutuhkan tamu di Klojen. | [Tidak diketahui] | K1, K4, K5 | Bahasa yang muncul 3 kali atau lebih di sedikitnya 2 kelompok menjadi kandidat (Q-08). |

Catatan: pernyataan "tertarik" atau "mau" **tidak dihitung** sebagai bukti. Yang dihitung hanya perilaku nyata (pernah membayar, pernah mencari solusi) dan komitmen yang dijalankan (misalnya mengirim foto/data dalam 7 hari).

## 3. Kelompok dan sampel (Target Pra-Demo Januari 2027)

| Kelompok | Siapa | Target Sesi [Usulan] | Catatan Pelaksanaan |
|---|---|---|---|
| **OB-3 & OB-2** | **Uji verifikasi listing & kenyamanan fisik dasar di Klojen** | **25–30 tempat nyata** | **Prioritas #1** agar AI Guide punya database nyata yang jujur sebelum demo |
| **K4** | Pelaku usaha wisata/UMKM di Klojen (kuliner, kafe, penginapan, oleh-oleh, jasa wisata) | 5 sesi (+3 jika terbelah) | Dapat dilakukan bersamaan saat kunjungan verifikasi `OB-3` untuk efisiensi waktu tim |
| **K5** | Perantara (hotel/homestay/hostel, agen, kampus, komunitas) | 5 sesi | **Prioritas tinggi** sebagai kandidat pembayar B2B & saluran distribusi QR |
| **K1** | Wisatawan domestik luar daerah dan mancanegara (dewasa) | 3–5 sesi | Dilakukan di titik ramai Klojen bersamaan dengan observasi `OB-1` |
| **K2 & K3** | Lansia dengan pendamping (`K2`) & tanpa pendamping (`K3`) | 3–5 sesi per kelompok | Dapat melibatkan keluarga/kenalan atau komunitas lansia untuk mempercepat uji UI |
| Ditunda | Penyandang kebutuhan khusus | 0 | Pilihan pemilik; keputusan Final di dokumen tidak diubah |

**Definisi kerja [Usulan]:**
- **Lansia:** 60 tahun ke atas [Fakta-primer: UU No. 13 Tahun 1998 Pasal 1 angka 2, peraturan.go.id; dicek 2026-11-25]. Catat rentang usia (60-64, 65-74, 75+), tanpa menanyakan tanggal lahir.
- **Pendamping:** orang yang pada perjalanan terakhir membantu perencanaan atau mendampingi lansia di tempat (keluarga atau bukan).
- **Tanpa pendamping:** pada perjalanan terakhir bepergian sendiri atau hanya dengan teman sebaya, tanpa orang yang membantu.
- **Narasumber hanya dewasa (18 tahun ke atas)** [Usulan, mengurangi risiko hukum].

## 4. Etika dan keselamatan

**E-1 Persetujuan.** Bacakan teks persetujuan (Lampiran A) sebelum mulai. Persetujuan lisan dicatat di lembar sesi; persetujuan tertulis diutamakan untuk K4 dan K5. Rekaman audio hanya dengan izin eksplisit terpisah. Narasumber boleh berhenti kapan saja.

**E-2 Jangan dikumpulkan.** Diagnosis atau kondisi kesehatan, nomor identitas, rekening/kartu, alamat rumah, dan foto wajah. Jika narasumber menyebut kondisi kesehatan sendiri, catat hanya "menyebut faktor kesehatan". Data aksesibilitas dan kesehatan tergolong sensitif menurut UU PDP; konsultasikan ke ahli hukum sebelum menyimpan dalam bentuk apa pun.

**E-3 Pewawancara di bawah 18 tahun.** Anggota tim berusia 17 sampai 19 tahun. Pengaman wajib: wawancara berpasangan (minimal 2 anggota tim inti); di tempat umum; jadwal dan lokasi diberitahukan ke orang tua/wali atau pembina dewasa (termasuk pembimbing Biru Kreatif bila disepakati pada `Q-02`); tidak ke rumah pribadi atau kamar penginapan; tidak berduaan saja dengan narasumber; hentikan sesi jika merasa tidak aman.

**E-4 Kejujuran.** Sebut bahwa ini riset awal dan pembangunan prototype menuju demo Januari 2027, malang.city independen dan bukan layanan resmi pemerintah. Jangan menjanjikan fitur, jadwal rilis publik, harga, atau lalu lintas wisatawan. Jangan memakai kata "resmi", "berlisensi", atau "bekerja sama dengan pemerintah".

**E-5 Uji harga dan komitmen.** Hanya menanyakan reaksi dan komitmen data/uji coba yang jujur. **Jangan menerima uang, nomor rekening, atau tanda tangan kontrak** selama pendamping dewasa dan konsultasi hukum belum ada (Q-02).

**E-6 Penyimpanan data.** Lembar catat memakai ID sesi, bukan nama. Kontak (jika diberikan atas persetujuan) disimpan di berkas terpisah dengan akses terbatas. Transkrip mentah tidak dimasukkan ke dokumen proyek.

**E-7 Lansia.** Sesi paling lama sekitar 30 sampai 40 menit, dengan kesempatan istirahat. Bahasa sederhana, tempat duduk nyaman, tidak menekan. Jangan memakai istilah "gagap teknologi" kepada narasumber.

## 5. Teknik wawancara
1. Tanya **perilaku masa lalu** ("ceritakan perjalanan terakhir"), bukan niat ("apakah Anda akan memakai?").
2. Pertanyaan terbuka dulu, uji konsep dan harga belakangan.
3. Jangan mengarahkan; diam sejenak setelah bertanya.
4. Probe: "ceritakan lebih lanjut", "apa yang terjadi setelah itu", "bagaimana Anda mengatasinya", "pernahkah Anda mengeluarkan uang atau waktu untuk itu".
5. Pisahkan di catatan: **kutipan langsung**, **perilaku nyata (P)**, **opini (O)**, dan **interpretasi pewawancara**.
6. Latihan: dua sesi uji di antara tim inti (Hisyam, Fahry, Davin) sebelum turun ke lapangan.

## 6. Skrip wawancara per kelompok
*(Skrip pertanyaan `K1-S1` s/d `K5-09` tetap mengikuti struktur lengkap v1.0 dan dicatat pada `docs\research\lembar-catat.md`. Pada `K4`, pertanyaan `K4-17` mengenai program Underrated bersifat opsional dan dapat dilewati jika waktu terbatas menuju demo Januari).*

## 7. Observasi
- **OB-1. Pencarian info wisatawan di lokasi:** minimal 3 sesi masing-masing 60–90 menit di kawasan wisata Klojen; berpasangan. Catat perilaku mencari info tanpa memotret wajah.
- **OB-2. Kenyamanan fisik dasar untuk lansia (dikerjakan bersama OB-3):** catat apa adanya (jumlah anak tangga, kemiringan, permukaan lantai, tempat duduk, toilet, penerangan, jarak dari parkir/drop-off, antrean, kebisingan). Jangan menyatakan "ramah lansia".
- **OB-3. Uji verifikasi 25–30 listing di Klojen (Prioritas Utama Pra-Demo):** stratifikasi per jenis usaha (kuliner, kafe, penginapan/homestay, heritage/wisata, oleh-oleh). Catat waktu aktif tiap langkah, biaya tunai (transport), sumber data, izin pemilik, dan **apakah info online sebelumnya cocok dengan kenyataan**. Data yang lolos verifikasi langsung dimasukkan ke database MVP Laravel untuk demo Januari.
- **OB-4. Tindak lanjut komitmen 7 hari:** cek pada hari ke-7 apakah komitmen nyata (pengiriman foto/jam buka, pemasangan tautan/QR uji coba) benar dijalankan.

## 8. Riset meja pendukung
- **RM-1 Pesaing AI guide dan chatbot wisata (Q-15):** melengkapi pemetaan awal v1.3 (Malang Mbois, TIC Malang, Atourin, RousaGO, Explore Batu) dengan fitur, bahasa, sumber data, dan harga.
- **RM-2 Definisi data wisatawan (Q-27):** konfirmasi apakah 2,12 juta wisatawan (Satu Data Kota Malang, 2024) merupakan orang unik atau jumlah kunjungan.
- **RM-3 Daftar 30 target usaha & perantara Klojen** sebagai rute kunjungan lapangan tim inti.

## 9. Pencatatan dan sintesis
1. Gunakan `docs\research\lembar-catat.md`. Isi dalam 24 jam setelah sesi.
2. Rekap hasil `OB-3` (misalnya: *"Dari X listing di Klojen yang kami cek langsung, Y% ternyata jam buka/harganya di internet sudah tidak akurat"*) sebagai bukti empiris utama untuk bahan presentasi Demo Januari 2027.
3. Simpan keputusan resmi tim ke `dokumentasi_proyek_malang_city_v1_3.md` Bagian 4 oleh Hisyam.

## 10. Urutan pelaksanaan (Jalur Cepat 5 Minggu Menuju Demo Januari 2027 [Usulan])
1. **Minggu 1:** Konfirmasi pembina dewasa (`Q-02`) & batas fasilitas Biru Kreatif (`Q-29`), susun daftar 30 target Klojen (`RM-3`), dan lakukan 2 sesi latihan internal tim inti.
2. **Minggu 1–2:** Jalankan `OB-3` + `OB-2` (25–30 listing nyata Klojen) sekaligus wawancara `K4` (pelaku usaha) dan `K5` (perantara).
3. **Minggu 2–3:** Jalankan `K1`, `K2`, `K3`, dan `OB-1` paralel dengan pembangunan MVP Laravel oleh Hisyam & Fahry.
4. **Minggu 4:** Tindak lanjut komitmen 7 hari (`OB-4`), sintesis temuan `[Data-internal]`, dan uji coba prototype langsung dengan 5–10 narasumber yang bersedia dihubungi lagi.

## Lampiran A & B
*(Teks persetujuan Lampiran A dan Kartu Konsep Lampiran B tetap berlaku seperti v1.0, dengan penegasan lisan bahwa saat ini tim sedang membangun prototype untuk demo Januari 2027).*

### Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| **1.1** | **2026-11-25** | Menyelaraskan jadwal, urutan pelaksanaan, dan target sampel dengan tenggat **Demo Januari 2027** (5 minggu); memprioritaskan `OB-3` + `OB-2` (25–30 listing nyata Klojen) dan `K4`/`K5` di Minggu 1–2 agar data lapangan langsung mengisi database MVP Laravel; menambahkan rujukan pembimbing Biru Kreatif pada pengaman lapangan `E-3` dan pemetaan awal pesaing di `RM-1`. |
| 1.0 | 2026-11-25 | Panduan wawancara dan observasi lengkap awal (`K1`–`K5`, `OB-1`–`OB-4`, `H-01`–`H-12`). |