---
doc: KATALOG_STANDAR-patch
modul: Tahap 0 (tambal KATALOG_STANDAR v0.1 → v0.2)
rev: 0.2 (dari 0.1)
tanggal: 2026-11-26
status: Usulan (belum diperiksa Hisyam)
sumber-dibaca: KATALOG_STANDAR.md (v0.1; dulu bernama KATALOG-STANDART.md, di-rename 2026-12-05 - diarsipkan); prompt S2, S4, S5, S7, S10; PANDUAN_GUIDE_DEVELOPER.md; dokumentasi_proyek v1.3; katalog v1.1; user_stories v1.1; audit v0.2; panduan wawancara v1.0 dan v1.1
kesiapan: Siap (tempel patch); Bersyarat untuk P-08 dan P-10 sampai Hisyam menjawab §3
---

# 1. Daftar perubahan

| Patch | Lokasi | Sebelum → sesudah | Alasan |
|---|---|---|---|
| P-01 | Judul | v0.1 (2026-11-25) → v0.2 (2026-11-26) | Rev baru |
| P-02 | §1 sumber | Nama berkas lama (`..._v1_2`, `fitur-catalog.md`, `USER_STORIES.md`) → nama aktual + tabel alias; audit v0.2 dan panduan wawancara v1.1 masuk daftar sumber | Panduan §2 dan audit v0.2 §A.2 no. 1 |
| P-03 | §1 kalimat berkas hilang | "Panduan v1.0 yang mendefinisikan H-02 sampai H-08: tulis [Tidak diketahui]" → H-01..H-12 sekarang ada di panduan v1.1 | Contoh itu sudah usang |
| P-04 | §2 aturan ID | Ditambah daftar nomor tertinggi per kode | Mencegah ID bentrok (audit v0.2 §A.2 no. 2) |
| P-05 | §3 Open question | "Q-29 = passwordless, Q-30 = tamu, mulai Q-31" → Q-37, Q-38, mulai Q-41 | Q-29 dan Q-30 sudah dipakai (dok. v1.3 §18 dan audit v0.2) |
| P-06 | §3 temuan baru | Tambah K-9 (pembekuan pelaporan), K-10 (kolisi nomor Q), K-11 (nama berkas) | Konflik antarberkas wajib dilaporkan |
| P-07 | §6F | "lanjut dari US-47" → "lanjut dari US-49, mulai US-50" | US-48 dan US-49 sudah ada |
| P-08 | Prompt S2 | Dipersempit ke R0 admin + sesi anonim; Q-29/Q-30 → Q-37/Q-38 | Dok. v1.3 §9, katalog v1.1 A1, Panduan §9 |
| P-09 | Prompt S5 | Q-30 (tamu) → Q-38; retensi → Q-30; penyedia LLM → Q-29a; sumber ditambah audit v0.2 dan US-22 | Koreksi ID, sinkron audit |
| P-10 | Prompt S7 | R0 "bila kapasitas" dicabut; T2 diganti Invarian arsitektur R0 | Dok. v1.3 §5 dan §9, katalog v1.1 A4 |
| P-11 | Prompt S10 | N-01 tidak lagi kondisional R0; T2 diganti Katalog peristiwa R0; rujukan AK-12 diberi catatan | S7 dibekukan; AK-12 tidak ada di katalog (maks AK-05) |
| P-12 | Prompt S4 (di luar 4 prompt yang disebut tugas #0) | Frasa "[Tidak diketahui] bila definisi H tidak tersedia" dihapus | H-08 sudah terdefinisi; kelas koreksi yang sama dengan P-03 |
| P-13 | §8 lint no. 9 | "nama berkas sumber benar" → sesuai tabel alias | Konsisten dengan P-02 |
| P-14 | Patch log | Entri rev 0.2 | Mode PATCH §10 |

# 2. Blok pengganti (siap tempel)

## P-01 Judul
```
# KATALOG_STANDAR v0.2 (2026-11-26): kontrak penyusunan fitur-catalog malang.city
```

## P-02 dan P-03: ganti daftar sumber di §1 (baris "Sumber kebenaran..." sampai kalimat "Berkas yang disebut tetapi tidak ada...")
```
Sumber kebenaran, urutan baca (nama berkas aktual):
1. dokumentasi_proyek_malang_city_v1_3.md (Bagian 0 label, 4 decision log [satu-satunya sumber Final], 5, 8, 9, 10, 11, 17, 18)
2. katalog_fitur_lengkap_malang_city_v1_1.md (Lampiran A). Hanya memuat AK, W-11..14, E-03, R-09..14, RM, K, G, N, T-06..08 dan T-10, AD. W-01..10, A-01..09, T-01..05, T-09, E-01..02, R-01..08 ada di dokumen utama Bagian 8.
3. user_stories_malang_city_v1_1.md
4. audit_teknis_ekonomi_dan_schema_malang_city_v0_2.md [Usulan]: I-1..I-8, AUD-01..15, 21 tabel, §A.5 alur AI Guide, §B.5 API, §B.6 tingkat risiko
5. panduan_wawancara_dan_observasi_malang_city_v1_1.md: definisi H-01..H-12 yang berlaku. Skrip K1-S1..K5-09 hanya ada di panduan_wawancara_observasi_malang_city_v1.md; lembar catat: lembar_catat_wawancara_malang_city_v1.md.
6. Keluaran tahap sebelumnya (catalog/*.md) bila ada
Tabel alias (nama di prompt tahap → berkas aktual; prompt tidak perlu diubah satu per satu):
| Nama di prompt | Berkas aktual |
|---|---|
| "dokumen utama", dokumentasi_proyek_malang_city_v1_2.md, MalangCity-Definition.md | dokumentasi_proyek_malang_city_v1_3.md |
| fitur-catalog.md | katalog_fitur_lengkap_malang_city_v1_1.md |
| USER_STORIES.md | user_stories_malang_city_v1_1.md |
| Panduan Wawancara (H-xx) | panduan_wawancara_dan_observasi_malang_city_v1_1.md |
| KATALOG_STANDAR.md | berkas ini |
Jika tidak bisa membaca berkas, minta bagian relevan ditempel; jangan menebak. Berkas yang disebut tetapi tidak ada: tulis [Tidak diketahui], jangan mengarang isinya. Bila panduan wawancara v1.0 dan v1.1 berbeda, v1.1 berlaku (H-02, H-03, H-07, H-09 berubah substansi; H-01, H-05, H-10, H-11 hanya ambang atau redaksi).
```

## P-04: tambahkan di akhir butir "ID:" pada §2
```
Nomor tertinggi per kode (dicek pada berkas 2026-11-26; ID baru mulai satu di atasnya): AK-05, W-14, A-09, T-10, E-03, R-14, RM-09, K-05, G-04, N-03, AD-04 (PWA: beri AD-05), US-49, H-12, Q-38 (Q-39 dan Q-40: [Tidak diketahui], tidak ada definisi di berkas yang dibaca; dicadangkan, jangan dipakai; Q baru mulai Q-41). Catatan: awalan "K" dipakai tiga kali (K-01..05 komunitas, K1..K5 kelompok wawancara, K-1..K-8 temuan); tulis konteksnya saat merujuk.
```

## P-05: ganti paragraf "Usulan Open question..." di §3
```
Open question usulan (belum tercatat di dokumen proyek §18; Q-29 = fasilitas Biru Kreatif dan Q-30 = retensi log chat sudah terpakai): Q-37 = metode login admin R0 (OTP email + Google, atau kata sandi + email; Usulan: MFA wajib untuk admin). Q-38 = AI Guide dipakai tanpa akun (tamu) dan kunci kuotanya (beririsan dengan Q-32 di audit v0.2). Q baru berikutnya mulai dari Q-41.
```

## P-06: tambahkan setelah K-8 di §3
```
K-9 Pelaporan warga: dok. v1.3 §5 dan §9 serta katalog v1.1 A4–A5 membekukan R-01..R-08 dan RM sampai pasca-demo [Usulan]. Decision log Bagian 4 (Final) memuat "Pelaporan warga: pendukung, namun dibangun paralel sebagai modul terpisah". Pembekuan belum tercatat di Bagian 4. Tahap S7 dan turunannya (S8, S10, S11) memakai pembekuan sebagai asumsi kerja, bukan sebagai Final; keputusan ada pada Hisyam.
K-10 Nomor Q bentrok antar sesi: lihat §1 dan P-05. Q-37 dan Q-38 berasal dari koreksi Panduan §3, bukan dari berkas proyek.
K-11 Nama berkas pada prompt tahap berbeda dari berkas aktual; ditangani lewat tabel alias §1. Berkas bernama MalangCity-Definition.md di project berisi v1.0 (2026-11-24) dan usang.
```

## P-07: §6F
```
F. Keterlacakan: matriks Fitur, US, Hipotesis, Risiko (Bagian 17), Q, Tes, kolom Celah. US baru yang diperlukan (Usulan; lanjut dari US-49, mulai US-50).
```

## P-13: §8 lint no. 9
```
9 nama berkas sumber sesuai tabel alias §1
```

## P-08: prompt S2 (ganti penuh)
```
Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S2.
Induk: Akun dan identitas | Kode: AK | Keluaran: catalog/S2-akun.md
Sumber: fitur-catalog.md §A1 (AK-01..05); dokumen utama Bagian 8F, 9, 10 poin 5, 11, 17; audit v0.2 (AUD-04, I-8, tabel users dan ai_conversations.session_token_hash); US-13, 15, 40, 41.
Prasyarat: catalog/S1-nfr.md (jika belum ada, pakai NFR-lokal ⚑).
Rilis (cakupan R0 dipersempit; dok. v1.3 §9, katalog v1.1 A1): R0 = (a) login admin/kurator/tim inti: AK-01 varian admin, a = email, b = Google [Usulan; WhatsApp = R1 (K-1)]; (b) AK-03 hanya peran yang aktif di R0 (admin, kurator, editor); (c) sesi anonim wisatawan untuk AI Guide, tanpa akun (token sesi bertanda tangan, AUD-04). AK-01 untuk pengguna/tenant, AK-02, akun wisatawan, hapus akun pengguna, AK-04, AK-05 = R1 ke atas, T1 saja.
T2: AK-01 (varian admin a, b), verifikasi email admin, AK-03 (peran R0), sesi admin (logout, kedaluwarsa, cabut sesi), MFA admin, pembatasan percobaan/laju login, sesi anonim wisatawan (penerbitan, masa berlaku, kunci kuota; dibagi dengan S5).
Cek wajib (pendukung): template email transaksional (OTP admin), rate limit OTP, pemulihan akses admin (email berganti), RBAC per peran R0, audit login. Ditandai R1 (T1 atau invarian saja): persetujuan data profil AK-02 (preferensi aksesibilitas = data sensitif, terhubung AD-04; di R0 tidak ada profil di server, preferensi Mode Sederhana tidak boleh disimpan di server tanpa persetujuan), batas usia akun (RM-08), deteksi akun ganda (AD-02), hapus akun pengguna.
Pemblokir: Q-37 (login admin) dan Q-38 (tamu AI Guide, kunci kuota). Dengan cakupan R0 dipersempit, keduanya diklasifikasi dapat dibalik [Usulan; menunggu persetujuan Hisyam]: Q-37 hanya memengaruhi pengguna internal (default Asumsi: email + Google, MFA wajib; alasan: dua metode sudah dipetakan di K-1; validasi: Hisyam; hipotesis "passwordless lebih sederhana untuk lansia" pindah ke R1 saat ada akun pengguna). Q-38 punya default dari audit v0.2 AUD-04 (token sesi bertanda tangan, batas IP longgar, budget harian global; angka kuota = Q-32). Bila Hisyam tidak setuju dengan klasifikasi ini, kembali ke aturan lama: BERHENTI di langkah C dan ajukan pertanyaan.
Temuan terkait: K-1, K-2. Risiko Bag. 17: data sensitif lansia/disabilitas; pendiri di bawah 18 (akun pembayaran); beban tim.
Catatan khusus: hak penghapusan akun harus selaras dengan audit log (data audit tidak boleh memuat PII mentah). Jangan membuat akun wisatawan di R0. Jangan menjanjikan fitur sosial atau reputasi (AK-05 = Ide, T1 saja).
```

## P-09: prompt S5 (ganti baris, sisanya tetap)
```
Sumber: dokumen utama Bagian 8B, 9, 10 (seluruh), 12, 17; fitur-catalog.md §A10 (AD-02, AD-03); audit v0.2 (I-1..I-8, AUD-02, 04, 05, 06, 07, 11, 12, §A.5 alur, tabel ai_conversations, ai_messages, ai_message_sources, unanswered_queries); US-14 sampai 22, 32 sampai 35, 43 sampai 47.
Pemblokir: penyedia LLM [Belum dipilih] (Q-29a); biaya inferensi (Q-04; harga per token tidak ada di schema audit); retensi log percakapan (Q-30; I-8: pencatatan chat mati sampai ada kebijakan; butuh ahli hukum, sulit dibalik); TTL kesegaran dan set minimum publikasi (Q-31); kunci kuota anonim (Q-32/Q-38; default: token sesi bertanda tangan); Q-17 (netralitas, A-09); klaim "pemandu resmi": aturan pramuwisata, verifikasi ke sumber resmi.
Catatan khusus (tambahan di akhir): kerangka pipeline mengikuti audit v0.2 §A.5 [Usulan]; bila bertentangan dengan dokumen utama §10, laporkan konfliknya, jangan diselesaikan diam-diam.
```

## P-10: prompt S7 (ganti penuh)
```
Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S7.
Induk: Pelaporan warga | Kode: R | Keluaran: catalog/S7-pelaporan.md
Status: DIBEKUKAN sampai pasca-demo Januari 2027 [Usulan, dok. v1.3 §5 dan §9; katalog v1.1 A4]. Konflik (K-9): decision log Bagian 4 (Final) memuat "dibangun paralel"; laporkan di Langkah A, jangan menimpa Final. Tidak ada endpoint R0.
Sumber: dokumen utama Bagian 8E, 9, 12, 17; fitur-catalog.md §A4 (R-09..14); US-05 sampai 09, 12, 27, 28, 30, 31, 37.
Prasyarat: S2, S3.
Rilis: R-01 sampai R-05 = R1 (Pasca-demo, dok. v1.3 §8E); R-10, R-11 R1; R-09 R1 setelah WA API (K-1); R-06 sampai R-08 R2 ke atas; R-12 sampai R-14 R2 ke atas. Pemetaan "R0 bila kapasitas" dicabut.
T2: tidak ada. Ganti dengan bagian "Invarian arsitektur R0": aturan yang harus dijaga saat R0 dibangun agar pelaporan nanti tidak memerlukan migrasi mahal [Usulan]: (1) modul terpisah tanpa dependensi data langsung ke wisata/AI (US-28, P0); (2) memakai ulang users, peran, dan audit_logs tanpa kolom khusus laporan; (3) stempel waktu status, kategori, dan wilayah (selaras S11); (4) PII pelapor terpisah dari isi laporan; anonim harus sungguh anonim; (5) tidak ada tabel atau rute laporan di lingkungan demo.
Cek wajib (daftar periksa saat pembekuan dicabut; di R0 hanya yang memengaruhi invarian di atas): moderasi sebelum tampil, deteksi kategori sensitif (US-37; kanal resmi Q-11), penyamaran wajah/plat (R-11, UU PDP), anonim vs anti-penyalahgunaan dan deteksi akun ganda (catat ketegangannya), anti-spam dan hoaks, risiko UU ITE (pencemaran nama baik), mesin status R-02 (siapa boleh mengubah, bukti, audit), deteksi duplikat (radius geografis), peta publik hanya laporan terverifikasi (batas wilayah Q-10), banding moderasi, retensi laporan, hak pelapor menarik/menghapus laporan, peristiwa notifikasi untuk S10.
Pemblokir: keputusan pembekuan (Bagian 4); Q-11, Q-10; ahli hukum UU ITE/PDP (sulit dibalik); kapasitas tim 3 orang.
Temuan terkait: K-1 (R-09), K-2, K-9. Risiko Bag. 17: hoaks/UU ITE, kapasitas, persepsi alat politik. Catatan: modul terpisah dari wisata/AI (US-28), tanpa dependensi data langsung.
```

## P-11: prompt S10 (ganti penuh)
```
Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S10.
Induk: Notifikasi | Kode: N | Keluaran: catalog/S10-notifikasi.md
Sumber: fitur-catalog.md §A8; dokumen utama Bagian 9, 11; keluaran S2 (peristiwa OTP/verifikasi email admin; "AK-12" tidak ada di katalog [maks AK-05], rujuk tanpa ID sampai S2 selesai); S7 hanya sebagai rujukan (dibekukan, K-9).
Prasyarat: S2; S7 hanya ditandai.
Rilis: R0 = email transaksional untuk login admin, hanya bila Q-37 memilih OTP. N-01 (status laporan via WhatsApp dan email) = R1 Pasca-demo; WhatsApp = R1 (K-1); N-02, N-03 R2.
T2: tidak ada di R0. Ganti dengan "Katalog peristiwa R0" (pemicu, penerima, kanal, template, urgensi) dan invarian notifikasi. N-01: Spec ditahan (pemicu: pembekuan S7 dicabut dan S2 selesai).
Cek wajib: Katalog peristiwa (kompilasi dari semua modul: pemicu, penerima, kanal, template, urgensi), preferensi dan opt-out, persetujuan (transaksional vs promosi; UU PDP), antrean dan retry, penanganan bounce, log pengiriman tanpa isi sensitif, template ID/EN, biaya WhatsApp [Tidak diketahui], throttle.
Pemblokir: penyedia email dan WA [Belum dipilih]; Q-37 (menentukan apakah email transaksional R0 ada); kanal pengiriman tautan koreksi pemilik (AUD-09) [Tidak diketahui; Q-41 usulan di §4]; Q-02 bila WA Business API diurus atas nama badan usaha.
```

## P-12: prompt S4 (satu frasa)
```
sebelum: (menunggu H-08 dan Q-25; tulis [Tidak diketahui] bila definisi H tidak tersedia)
sesudah: (menunggu H-08 [definisi: panduan wawancara v1.1 §2] dan Q-25)
```

## P-14: tambahkan sebagai §11 di akhir KATALOG_STANDAR
```
## 11. Patch log
| Rev | Tanggal | Pemicu | Perubahan |
|---|---|---|---|
| 0.2 | 2026-11-26 | PANDUAN_GUIDE_DEVELOPER §9 tugas #0; audit v0.2; panduan wawancara v1.1 | P-01..P-14: koreksi ID Q-37/Q-38 dan awal Q-41; US mulai US-50; H-01..H-12 tersedia; tabel alias nama berkas; S2 dipersempit ke R0 admin + sesi anonim; S7 dan S10 mengikuti pembekuan pelaporan [Usulan]; temuan K-9..K-11 |
| 0.1 | 2026-11-25 | Awal | Dokumen awal |
```

# 3. Dampak ke berkas lain dan keputusan menunggu

1. **Hisyam, pembekuan pelaporan (K-9).** Bagian 4 (Final) berbunyi "dibangun paralel", sedangkan v1.3 §5 dan §9 (Usulan) membekukannya. Patch memakai pembekuan sebagai asumsi kerja. Perlu satu baris decision log baru untuk menetapkan atau menolaknya. Bila ditolak, P-10 dan P-11 dibatalkan.
2. **Hisyam, klasifikasi Q-37/Q-38 (P-08).** Penilaian bahwa keduanya dapat dibalik adalah [Usulan]. Bila tidak setuju, S2 kembali berhenti di langkah C.
3. **Q-39 dan Q-40** tidak ada definisinya di berkas mana pun yang dibaca. Dicadangkan, tidak dipakai. Mohon konfirmasi apa isinya atau bahwa nomor itu kosong.
4. **Dokumen proyek §18:** Q-29a, Q-30..Q-38 belum tercatat. Perlu ditambahkan sebagai Open question (Usulan).
5. **Nama berkas:** unggahan bernama `KATALOG-STANDART.md` (diarsipkan; di-rename jadi `KATALOG_STANDAR.md` 2026-12-05), sedangkan Panduan merujuk `KATALOG_STANDAR.md`. Usul ganti nama. Prompt S99 terunggah sebagai `Rekonlisiasi.md` (diarsipkan; kini `prompts\S99-rekonsiliasi.prompt.md`).
6. **MalangCity-Definition.md** di project masih v1.0 (2026-11-24) dan bertentangan dengan v1.3. Contohnya pelaporan P1 paralel, W-05 "kursi roda", dan AI Guide tanpa kuota dasar. Instruksi project menyebut berkas ini sebagai sumber kebenaran. Usul diganti isinya dengan v1.3 atau dihapus dari project.
7. **Katalog v1.1** tidak memuat W-01..10, A-01..09, T-01..05, R-01..08 (audit §A.2 no. 2). Tabel alias P-02 hanya menunjuk sumbernya, tidak menyatukan registri. Penyatuan jadi tugas S99.

# 4. Usulan tambahan (terpisah; bukan bagian patch)
- **Q-41 (usulan):** bagaimana tautan koreksi sekali pakai untuk pemilik usaha (AUD-09, T-01 R0) dikirim di R0? Pilihannya dikirim manual oleh tim lewat kanal pribadi, atau lewat email sistem. Ini menentukan apakah S10 punya peristiwa R0 kedua. Klasifikasi: dapat dibalik.

# 5. Verifikasi patch
ID baru melanjutkan nomor tertinggi (US-50, Q-41) ✓ · tidak ada Usulan yang ditulis Final (K-9 ditandai konflik dengan Final) ✓ · tidak ada angka baru tanpa label ✓ · patch tidak menambah persyaratan baru, kecuali P-12 (di luar tugas #0) dan §4 (Usulan tambahan) ✓ · belum dijalankan terhadap prompt S1, S3, S6, S8, S9, S11 (hanya perlu tabel alias).