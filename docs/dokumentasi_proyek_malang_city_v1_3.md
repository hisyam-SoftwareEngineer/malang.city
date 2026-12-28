---
project: malang.city
version: 1.3
status: Konsep/proposal menuju Prototype MVP (Laravel) & Demo Januari 2027. Dokumen ini adalah pegangan lengkap proyek
last_updated: 2026-11-25
owner: Abdullah Hisyam Alfaiyadh (Hisyam), Founder, 085198185449
source: Seluruh diskusi s/d 2026-11-25, 6 berkas riset, pengecekan MoveNow, Panduan Wawancara & Observasi v1.0, dan evaluasi strategis/bisnis 2026-11-25
---

# malang.city: Dokumentasi Proyek

## 0. Cara memakai file ini
- Label: **Final** = keputusan/pernyataan Hisyam; **Usulan** = disusun penyusun, belum disetujui; **Asumsi** = perkiraan; **Open question** = belum diputuskan; **Belum dibahas**.
- Jangan mengubah Usulan atau Asumsi menjadi fakta. Jangan mengarang data, sumber, atau URL; tulis "tidak diketahui" jika tidak ada.
- File ini adalah sumber kebenaran, bukan chat. Untuk sesi AI baru, tempel seluruh file ini.
- Beri analisis kritis, bukan sekadar setuju. Bahasa Indonesia.
- Label bukti (untuk angka dan klaim; dipakai bersama label status di atas): **[Fakta-primer]**, **[Fakta-sekunder]**, **[Klaim-pihak]**, **[Data-internal]** (wajib ada n dan tanggal), **[Estimasi]** (tulis rumus dan input), **[Asumsi]**, **[Hipotesis]**, **[Pilihan pemilik]**, **[Tidak diketahui]**. Nilai turunan tidak boleh lebih tepercaya daripada input terlemahnya.

## 1. Ringkasan
malang.city adalah platform digital untuk **Kota Malang** dengan **wisatawan sebagai segmen pengguna utama** dan **UMKM/pelaku usaha wisata (serta perantara wisata) sebagai segmen bisnis utama**, dengan misi tambahan "semua UMKM Malang naik level" lewat jalur berbayar maupun jalur promosi gratis untuk usaha kecil. Inti produk: direktori tempat/usaha terverifikasi, **AI Guide** (pemandu percakapan berbasis data terverifikasi untuk wisatawan, terutama mancanegara, luar daerah, dan lansia/pendamping), serta ekosistem UMKM, sponsor, dan tiket event. Modul **pelaporan masalah kota (termasuk Ruang Laporan)** berstatus **pendukung** dan **[Usulan 2026-11-25]** dibekukan sementara dari pengerjaan aktif hingga setelah demo Januari 2027 agar kapasitas tim inti terfokus penuh pada direktori terverifikasi dan AI Guide. Posisi: independen dan melengkapi SAMBAT Online, bukan pesaing dan bukan kanal resmi pemerintah. Prototype pertama dibangun dengan **Laravel** menggunakan dukungan fasilitas infrastruktur (hosting, database, AI API) dari **Biru Kreatif** [Klaim-pihak].

## 2. Status saat ini
| Item | Status |
|---|---|
| Fase | Konsep/proposal; masuk tahap persiapan data lapangan Klojen & pembangunan prototype MVP Laravel menuju **demo Januari 2027** [Klaim-pihak] |
| Prototype/MVP | Belum ada; akan dibangun dengan Laravel (target siap demo Januari 2027) |
| Infrastruktur & AI API | Fasilitas tersedia melalui tempat magang (**Biru Kreatif**) [Klaim-pihak]; batas kuota dan kejelasan IP/aturan pakai sedang dikonfirmasi (Q-29) |
| Pitch deck (artifact, 9 slide) | Ada, tetapi **sudah tertinggal** (lihat Bagian 19) |
| Prompt PRD untuk Google AI Studio | Ada, **belum dijalankan** dan perlu direvisi sesuai cakupan MVP demo Januari |
| Dokumentasi proyek | File ini (v1.3) adalah sumber kebenaran saat ini |
| Kontak Pemkot/Komdigi/Dinas | Masih perencanaan; belum ada kontak yang dikonfirmasi |
| Program UMKM (tier + Underrated) | Diusulkan 2026-11-24; mekanisme belum final dan ditahan dari MVP tahap 1 |
| Segmen pendapatan sementara | **Usulan** 2026-11-25 (Bagian 5), diperkuat dengan fokus B2B usaha wisata Klojen + perantara (K5) dan AI Guide gratis berkuota pada fase awal |
| Panduan wawancara dan observasi | Disusun 2026-11-25 (v1.0) dan disesuaikan ke v1.1 (alur cepat menuju demo Januari); **belum dijalankan** |

## 3. Tim
| Nama | Peran | Catatan |
|---|---|---|
| Abdullah Hisyam Alfaiyadh (Hisyam) | Founder, fullstack & arsitektur RAG | Usia 17 tahun; tim eksekutor inti |
| Fahry | Frontend & integrasi UI | Tim eksekutor inti |
| Davin | UI/UX (mode standar & ramah lansia) | Ejaan nama perlu dikonfirmasi; tim eksekutor inti |
| Anggota non-inti (7 orang lainnya) | Kontributor opsional / pengamat **[Usulan]** | Total grup awal 10 orang, namun 7 orang sulit dihubungi/diberi tugas [Klaim-pihak]. Diterapkan aturan *opt-in* 48 jam; jalur kritis proyek tidak bergantung pada mereka **[Usulan]** |

- Usia anggota: rentang 17 sampai 19 tahun. **Final**
- Belum ada gaji di fase awal karena tim adalah founder sendiri. **Final**
- Implikasi hukum karena usia di bawah 18 (kontrak, badan usaha, akun pembayaran, PSE) serta kejelasan penggunaan fasilitas Biru Kreatif: lihat Risiko dan Open Questions (Q-02, Q-29).

## 4. Keputusan final (decision log)
| Tanggal | Keputusan | Alasan | Alternatif ditolak | Dampak |
|---|---|---|---|---|
| 2026-11 | Tahap awal fokus Kota Malang; **Klojen** dipakai sebagai contoh dan uji coba perluasan, Kota Malang tetap prioritas | Pernyataan Hisyam | Malang Raya (Batu, Kab. Malang) sebagai cakupan awal | Perluasan di luar Kota Malang belum diputuskan |
| 2026-11 | **Wisatawan adalah segmen utama** | Pernyataan Hisyam | Wisatawan sebagai pendukung | Fitur dan model bisnis berpusat pada wisata |
| 2026-11 | Sasaran wisatawan: mancanegara dan luar daerah; untuk domestik, utamanya lansia, rentan, berkebutuhan khusus, dan gagap teknologi | Pernyataan Hisyam | Belum dibahas | UI harus sangat sederhana dan aksesibel |
| 2026-11 | **AI Guide** menjadi fitur utama: memandu, memberi informasi daerah, dan bisa diajak mengobrol | Pernyataan Hisyam | Chatbot AI sebagai non-goal (keputusan lama di PRD) | Fitur inti, ada risiko akurasi dan biaya |
| 2026-11 | AI Guide **masuk MVP pertama** dalam versi sederhana (tanya-jawab dari data direktori) | Pernyataan Hisyam | Mulai fase 2; hanya mockup | Direktori terverifikasi menjadi prasyarat |
| 2026-11 | UMKM tetap segmen target pasar, dengan tujuan eksplisit **"semua UMKM Malang naik level"** | Pernyataan Hisyam | Belum dibahas | Fitur tenant tetap inti; muncul program promosi (Bagian 8C) |
| 2026-11 | Pelaporan warga: **pendukung**, namun **dibangun paralel** sebagai modul terpisah | Pernyataan Hisyam | Pilar setara; ditunda ke fase 2 | Pelaporan tidak mengorbankan prioritas wisata/AI |
| 2026-11 | Ruang Laporan: ambang pembuatan ruang **minimal 10 orang** | Pernyataan Hisyam | Belum dibahas | Ambang bukan lagi sekadar usulan |
| 2026-11 | Pembayar: pelaku usaha dan sponsor; pelaporan gratis; **wisatawan juga bisa membayar lewat AI Guide freemium/subscription** | Pernyataan Hisyam | Hanya pelaku usaha dan sponsor | Perlu validasi harga dan bentuk paket |
| 2026-11 | Pendaftaran tenant: **gratis dan berbayar**, harga berjenjang disesuaikan skala usaha, dengan benefit seperti iklan dan rekomendasi ke pengguna | Pernyataan Hisyam | Hanya satu jenis paket | Perlu kriteria skala usaha (Open question); perlu dipastikan tidak melanggar prinsip AI netral (Bagian 10) |
| 2026-11 | Ada program promosi gratis untuk UMKM kecil (working title: **"UMKM Underrated"**) | Pernyataan Hisyam, mendukung misi "naik level" | Belum dibahas | Perlu tolok ukur dan mekanisme kurasi (Open question) |
| 2026-11 | Backend: **hybrid** (pilihan optimal per fitur), tetapi MVP dibangun dengan **Laravel** | Paling mudah dan cepat | Stack lain untuk MVP | Layanan pendukung dipilih per kebutuhan |
| 2026-11 | Bahasa: prioritas awal **Indonesia dan Inggris**; bahasa lain tetap didukung lewat sinkronisasi terjemahan oleh AI; prioritas bahasa berikutnya ditentukan dari **data pengunjung** | Pernyataan Hisyam | Menetapkan bahasa lain sejak awal | Perlu mekanisme pelacakan data pengunjung |
| 2026-11 | Tim tanpa gaji di fase awal | Tim founder sendiri | Belum dibahas | Estimasi biaya dihitung ulang (Bagian 14) |
| 2026-11 | batu.city hanya referensi benchmark | Pernyataan Hisyam | Belum dibahas | Disebut netral di dokumen |
| 2026-11 | MoveNow dicoret | Syarat pendiri 18 sampai 30 tahun; Hisyam berusia 17 | Mencoba mendaftar | Cari program pendanaan lain |
| 2026-11 | Dokumentasi proyek diprioritaskan sebelum revisi PRD dan pembuatan MVP | Pernyataan Hisyam | Langsung menjalankan PRD | Revisi PRD dilakukan bertahap |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **D1** Konteks multi-giliran AI Guide **stateless di server**; klien mengirim konteks ringkas tiap permintaan; N = 3 pasangan konteks {teks, listing_id}; `conversation_id` hanya penanda klien | I-8/KV-12 (tidak ada baris chat tanpa kebijakan retensi, Q-30); patch S5 rev 0.3 S5P-02 (FR03 N=3) | Konteks di server; satu giliran; `conversation_id` sebagai ID server | S5 A-02/FR03 mengikuti; skema tidak menyimpan konteks percakapan |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **D2 (versi kanonik; menimpa arah P-08c/D2 rev 0.3 "hanya akun")** ⚠ SUPERSEDED 2026-12-05 oleh D2 FINAL (login-only) — lihat baris berikut; arah anonim DITOLAK pemilik; baris dipertahankan sebagai jejak. ~~AI Guide: akses **anonim** dibuka dengan **kuota ketat berbasis `ip_hash`** (hash IP tanpa PII, longgar terhadap NAT hotel sebagai pembatas penyalahgunaan); jalur **akun `user_ref` (Google login dulu, S2) mendapat kuota lebih tinggi** dan tetap dikerjakan~~ | Pra-demo AI Guide = mesin lalu lintas (v1.3 §8B/§10.6); friksi lansia (Q-59); kanal QR hotel T-10/K5/US-48; AUD-04 (kuota per IP menghukum NAT → kunci `ip_hash` longgar + budget global, bukan IP mentah); US-19/US-40; AK-01 katalog v1.1 | Hanya akun (P-08c); token sesi anonim (AUD-04 rev 0.2 lama); tamu berkuota kecil | `guide\00-konvensi-api` rev 0.2 §3/§4; audit §A.4.3 (`user_ref` + `ip_hash`); P-08c pada prompts\S2 perlu revisi; resolusi konflik KS5-11 |
| 2026-12-05 [Usulan — dicatat sebagai keputusan kerja; ratifikasi formal menyusul; **Keputusan pemilik via sesi 2026-12-05**] | **D2 FINAL (revisi 2026-12-05; menimpa resolusi D2 sesi sebelumnya):** AI Guide HANYA dapat digunakan oleh pengguna yang SUDAH LOGIN. Tidak ada akses anonim/tamu ke AI Guide. Kunci kuota = `user_ref` per akun (Google login dulu — S2/P-08c; email OTP kedua). IP rate-limit (`ip_hash`, hash tanpa PII) boleh dipertahankan HANYA sebagai proteksi penyalahgunaan (abuse protection), BUKAN lapisan kuota; tidak ada kuota berbasis `ip_hash`. Direktori `listings` tetap dapat dibaca tanpa login. Konsekuensi tercatat: US-19/US-40/AK-01 (asumsi akses langsung wisatawan) dan kanal QR Digital Concierge (T-10/K5/US-48) kini mengharuskan tamu login setelah memindai QR; friksi bagi lansia/tamu hotel menjadi risiko terukur berprioritas **KRITIS** (Q-59, uji K2/K3/K5). Revisi ini MENIMPA resolusi D2 sesi 2026-12-05 sebelumnya ("anonim + `ip_hash` longgar, akun `user_ref` kuota lebih tinggi") yang kini DITOLAK. Atribusi: **Keputusan pemilik via sesi 2026-12-05** (pemilik mengonfirmasi langsung; ratifikasi formal Hisyam menyusul). | Pemilik menolak arah anonim pada resolusi D2 sebelumnya; kepatuhan PDP (Q-55); kontrol kuota per akun lebih ketat; friksi login diterima sebagai risiko terukur (Q-59, kritis) | Akses anonim berkuota `ip_hash` (DITOLAK); token sesi anonim (AUD-04 lama); tamu berkuota kecil; hanya akun tanpa mitigasi friksi | US-19/US-40/US-48, AK-01, kanal QR T-10/K5: tamu diminta login setelah memindai QR; Q-59 naik KRITIS; `guide\00-konvensi-api` rev 0.3; NFR-AI-13, NFR-PRIV-03/PRIV-10, NFR-L-AI-01 di S1-nfr; resolusi KS5-11 kembali "mengikuti D2 akun wajib"; P-08c di KATALOG §11.1 dikonfirmasi |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **D3** Arah/navigasi: **tautan Google Maps (Maps URLs)** dari koordinat listing; bukan langkah rute dari LLM | Maps URLs tanpa kunci API (Q-58); data R0 hanya alamat + koordinat; §10.1 melarang mengarang arah | API Google Maps Routes/Places; langkah rute dari LLM | W-06/W-08 tetap P1/P2; kartu A-01; Q-48 ditutup |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **D4** Saklar `show_hard_stale` **default false**: data hard-stale dianggap tidak ada (AUD-03/NFR-DATA-01); bila diaktifkan, nilai lama tampil hanya di blok terpisah **berlabel "DATA LAMA" + tanggal**, tidak pernah dasar rekomendasi | US-32 (nilai lama menyesatkan) vs nilai nyata lebih berguna; FR05/FR08/FR24–25 S5 rev 0.3 | Tampil tanpa label; fallback total | Uji pemahaman label 5–10 narasumber (Q-57) sebelum demo |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **D5** Q-42, Q-50, Q-52, Q-53, Q-54 memakai default di bagian G S5 (catat sekarang) | S5 §0/G; mengurangi open question yang menggantung | Membuka ulang tiap butir | Katalog S5 rev 0.3 |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **Pembekuan S7 (pelaporan warga), S8 (ruang laporan), S10 (notifikasi) sampai pasca-demo Januari 2027. Entri ini MENIMPA (supersede) baris Final 2026-11 "Pelaporan warga: pendukung, namun dibangun paralel sebagai modul terpisah" — status paralel ditunda, baris lama tidak dihapus** | v1.3 §5/§9 (fokus tunggal demo: 25–30 listing terverifikasi + AI Guide); kapasitas tim inti 3 orang / jalur sekitar 5 minggu | Mempertahankan pembangunan paralel; membangun sebagian | prompts\S7\S8\S10 berstatus DIBEKUKAN; ambang Ruang Laporan 10 orang tetap saat diaktifkan lagi |
| 2026-12-05 [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi; Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam] | **Q-39/Q-40 dikonfirmasi reserved-empty** (tidak dipakai; penomoran Q baru mulai Q-41; tertinggi saat ini Q-59) | Pemeriksaan penomoran 2026-12-05 (KATALOG_STANDAR v0.2 §2 blok nomor tertinggi) | Memakai ulang Q-39/Q-40 | KATALOG_STANDAR v0.2 |

> Catatan v1.3: Tidak ada baris keputusan Final yang diubah atau dihapus. Penyesuaian hasil evaluasi bisnis dan teknis 2026-11-25 (strategi demo Januari 2027, pemanfaatan fasilitas Biru Kreatif, pembekuan sementara modul pelaporan warga sebelum demo, pemosisian AI Guide gratis sebagai mesin lalu lintas di tahun pertama, dan konsolidasi tim inti 3 orang) dicatat di Bagian 5 sebagai **Usulan** sampai Hisyam menetapkannya secara resmi di tabel ini.

> Catatan v1.4 (2026-12-05): baris bertanggal 2026-12-05 di atas ditambahkan oleh Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam; seluruhnya berstatus [Usulan — dicatat sebagai asumsi kerja sampai ratifikasi]. Tidak ada baris Final lama yang diubah atau dihapus. Entri pembekuan menimpa baris "dibangun paralel" sampai ratifikasi menentukan lain.

## 5. Usulan (belum final)
- **Fokus tunggal menuju Demo Januari 2027 (Usulan 2026-11-25):** membekukan sementara pengembangan modul pelaporan warga (R-01 s/d R-08), sistem pembayaran, dan program UMKM berjenjang/Underrated hingga demo Januari 2027 selesai. Seluruh kapasitas tim inti (3 orang) difokuskan pada satu alur utuh: **25–30 listing terverifikasi nyata di Klojen + AI Guide (RAG) akurat & jujur**.
- **AI Guide sebagai mesin lalu lintas gratis di fase awal (Usulan 2026-11-25):** wisatawan (terutama mancanegara, luar daerah, dan lansia/pendamping) tidak ditagih pembayaran di tahap awal/demo; AI Guide dijalankan gratis dengan batas kuota ketat untuk memicu adopsi dan mengumpulkan data pertanyaan nyata, sementara monetisasi diarahkan ke sisi B2B/perantara.
- **Segmen pendapatan sementara (Usulan 2026-11-25):** pelaku usaha yang melayani wisatawan (kuliner, kafe, penginapan/homestay, kampung tematik, oleh-oleh, jasa wisata) di Klojen serta **perantara wisata (K5: hotel/homestay, agen, kampus, komunitas)** melalui solusi *digital concierge* (tautan/QR untuk tamu). Sebelum demo Januari, mata uang yang ditagih adalah **komitmen data nyata** (foto asli, jam buka, harga, izin verifikasi), bukan uang tunai.
- **Konfirmasi fasilitas & pembinaan Biru Kreatif (Usulan 2026-11-25):** menyepakati secara tertulis dengan pimpinan/pembimbing Biru Kreatif mengenai batas kuota hosting/database/AI API, kepemilikan kekayaan intelektual (IP), serta kemungkinan peran sebagai pendamping/pembina dewasa (Q-02, Q-29).
- **Tata kelola tim inti 3 orang + AI coding (Usulan 2026-11-25):** menerapkan aturan *opt-in* 48 jam bagi 7 anggota lainnya agar tidak menjadi beban manajemen; memaksimalkan AI untuk *boilerplate* CRUD/UI Laravel, sementara arsitektur *guardrail* RAG dan verifikasi data lapangan dikerjakan langsung oleh tim inti.
- **Dinas Pariwisata** sebagai partner pemerintah pertama (preferensi Hisyam), bukan satu-satunya; bentuk kerja sama berupa surat dukungan atau pilot terbatas, bukan MoU eksklusif dan bukan menjadi vendor pemerintah.
- **Penyempitan benefit tenant berbayar (Usulan):** frasa "rekomendasi ke pengguna" pada T-04 menjadi "slot berlabel terpisah" serta fitur konversi/operasional (katalog menu multibahasa, tombol kontak/reservasi, statistik); urutan jawaban organik AI Guide tidak dipengaruhi status bayar (A-09).
- **Tidak menerima pembayaran** (rekening, invoice, kontrak) sebelum pendamping dewasa dan konsultasi hukum ada (Q-02) [Usulan].
- **Tahan sampai ada bukti (Usulan):** harga publik, janji "gratis selamanya", peluncuran program Underrated, dan klaim lalu lintas wisatawan.
- **Lansia dipecah menjadi dua subsegmen riset (Usulan 2026-11-25):** dengan pendamping dan tanpa pendamping; pendamping dicatat sebagai pengguna potensial tersendiri [Hipotesis]. **Penyandang kebutuhan khusus ditunda dari riset tahap ini** (permintaan 2026-11-25; baris Final di Bagian 4 tidak diubah).

## 6. Latar belakang dan masalah
Fakta riset (sebagian sumber sekunder; verifikasi ke sumber asli sebelum dipakai ulang):
- Pemkot baru mengurasi 21.270 UMKM (2024); sekitar 60.000 lainnya diperkirakan belum terkurasi (keyakinan rendah).
- Wisatawan Kota Malang 2024: sekitar 2,12 juta (domestik + mancanegara; Satu Data Kota Malang, keyakinan sedang).
- Kanal pengaduan terpecah: SAMBAT Online plus kanal per isu (MBG, kekerasan anak, SPMB). Klaim Pemkot 2025: 2.794 aduan via aplikasi, 12.300 via SMS (klaim pemerintah). Ombudsman RI (2024) mendesak tindak lanjut laporan. Rasio penyelesaian SAMBAT tidak ditemukan dipublikasikan.
- Pelajaran batu.city (tinjauan 17 Nov 2026): data uji bocor ke produksi, event kedaluwarsa tetap tampil, rating tanpa sumber, klaim "resmi" padahal independen. Maka verifikasi dan kedaluwarsa otomatis harus jadi fitur inti.
- **Belum ada data primer** tentang masalah nyata wisatawan Malang (mancanegara, lansia) maupun kesediaan bayar UMKM Klojen. Hipotesis masalah yang dinyatakan Hisyam: kurang terbiasa dengan daerah wisata, kendala bahasa, dan gagap teknologi. **Perlu divalidasi lewat wawancara dan uji verifikasi 25–30 listing di Klojen sebelum demo Januari**.
- UMKM kecil cenderung kalah terlihat dibanding usaha besar di platform pencarian/sosial media arus utama (asumsi dasar program "UMKM Underrated", belum divalidasi dengan data).
- Komposisi wisatawan 2024: mancanegara sekitar 2,3% [Estimasi: 48.309 ÷ (2.073.317 + 48.309); angka sumber Fakta-sekunder, Satu Data Kota Malang 2024, keyakinan sedang]. Jumlah wisatawan lansia, rentan, atau berkebutuhan khusus: [Tidak diketahui]. Apakah 2,12 juta berarti orang unik atau jumlah kunjungan: [Tidak diketahui] (Q-27).

## 7. Segmen pengguna
| Segmen | Kebutuhan (hipotesis) | Peran bisnis |
|---|---|---|
| Wisatawan mancanegara | Pemandu dalam bahasa sendiri, informasi lokal akurat & tepercaya | Pengguna AI Guide (mesin lalu lintas gratis di tahap awal) |
| Wisatawan luar daerah | Rekomendasi dan navigasi lokal terverifikasi | Pengguna AI Guide & direktori |
| Wisatawan lansia, rentan, berkebutuhan khusus (domestik) | Antarmuka sederhana, info kenyamanan fisik dasar, panduan percakapan | Pengguna prioritas |
| *Usulan riset:* lansia dengan pendamping (domestik) | Pendamping kemungkinan yang mencari info dan memegang ponsel; info kenyamanan dasar tempat [Hipotesis] | Pengguna (lansia dan pendamping) |
| *Usulan riset:* lansia tanpa pendamping (domestik) | Langkah sangat sedikit, bantuan saat bingung [Hipotesis] | Pengguna; ukuran segmen [Tidak diketahui] |
| *Usulan riset:* perantara (hotel/homestay, agen, kampus, komunitas) | Mengurangi beban menjawab pertanyaan tamu berulang via QR/tautan terverifikasi [Hipotesis] | **Kandidat pembayar B2B / saluran distribusi utama** |
| Pelaku UMKM/usaha wisata Klojen (berbayar) | Terlihat akurat, terverifikasi, terjemahan Inggris, alat konversi pelanggan | **Kandidat pembayar paket tenant B2B** |
| Pelaku UMKM kecil/underrated | Naik level tanpa biaya di awal, eksposur | Peserta program promosi (Fase 2+) |
| Sponsor/pebisnis | Eksposur berlabel ke wisatawan | Pembayar (setelah lalu lintas terbentuk) |
| Warga & Komunitas | Melapor dan mengawal masalah kota | Pengguna modul pelaporan (dibekukan sementara s/d pasca-demo Januari) |
| Pemerintah (Dinas Pariwisata dan lainnya) | Data agregat anonim dan umpan balik | Mitra pendukung / surat dukungan awal |

Catatan v1.3: Penyandang kebutuhan khusus ditunda dari riset tahap ini; baris asli di atas dan keputusan Final di Bagian 4 tidak diubah.

## 8. Fitur
Prioritas: **P0** = inti MVP Demo Januari 2027; **P1** = pendukung/fase pasca-demo; **P2** = pengembangan lanjut. Status semua fitur: **Usulan**, kecuali yang ditandai Final di Bagian 4.

### A. Wisata dan direktori
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| W-01 | Direktori tempat/usaha | Wisata, kuliner, kafe, penginapan, heritage, kampung tematik, UMKM, jasa (awal: 25–30 tempat nyata di Klojen) | P0 (MVP Demo) |
| W-02 | Halaman listing | Foto asli, jam buka, harga, peta, kontak, sumber & tanggal verifikasi | P0 (MVP Demo) |
| W-03 | Pencarian dan filter | Buka sekarang, halal, parkir, kenyamanan lansia, kategori Klojen | P0 (MVP Demo) |
| W-04 | Verifikasi dan kedaluwarsa otomatis | Status terverifikasi, tanggal cek terakhir, peringatan jika melewati masa berlaku | P0 (MVP Demo) |
| W-05 | Info kenyamanan fisik dasar | Catatan faktual tangga/lantai, tempat duduk, toilet, jarak parkir/drop-off | P0 (MVP Demo) |
| W-06 | Itinerary dan rute | Itinerary sehari, rute kuliner dan heritage | P1 |
| W-07 | Kalender event | Event lewat otomatis diarsipkan | P1 |
| W-08 | Info transportasi/parkir | Angkot, area padat | P2 |
| W-09 | Dwibahasa ID/EN dan terjemahan AI | Bahasa Inggris & Indonesia prioritas; terjemahan AI dengan *cache* | P0 (MVP Demo) |
| W-10 | Ulasan terautentikasi | Hanya pengguna terverifikasi, tiap rating bersumber | P2 |

### B. AI Guide
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| A-01 | Tanya-jawab dari data direktori (RAG) | Menjawab **hanya** berdasarkan data terverifikasi, menampilkan sumber & tanggal cek, fallback "tidak tahu" | P0 (MVP Demo, Final) |
| A-02 | Percakapan | Bisa diajak mengobrol tentang tempat dan rekomendasi lokal | P0 (MVP Demo) |
| A-03 | Multibahasa | Prioritas Indonesia dan Inggris; bahasa lain via AI | P0 (MVP Demo) |
| A-04 | Mode sederhana | Huruf besar, alur singkat, kontras tinggi untuk lansia | P0 (MVP Demo) |
| A-05 | Suara | Input dan keluaran suara | P1 |
| A-06 | Kuota dan kontrol biaya | Batas kuota pertanyaan per sesi/pengguna agar API aman; gratis di fase awal **[Usulan]** | P0 (kuota) / P1 (paket) |
| A-07 | Personalisasi | Preferensi, kenyamanan perjalanan (dengan persetujuan) | P2 |
| A-08 | Mode offline/hemat data | Info dasar tanpa koneksi | P2 |
| A-09 | Netralitas rekomendasi | AI merekomendasikan berdasarkan relevansi dan data terverifikasi, bukan status bayar tenant; slot promosi berlabel terpisah | P0 (prinsip, Usulan) |

### C. UMKM/tenant & Perantara
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| T-01 | Panel input & klaim listing sederhana | Input terstruktur tim + formulir pembaruan info oleh pemilik usaha | P0 (MVP Demo) |
| T-02 | Katalog produk & tombol WhatsApp | Produk UMKM, tombol kontak/reservasi langsung | P1 |
| T-03 | Statistik tenant | Dilihat, klik, kontak | P1 |
| T-04 | Pendaftaran tenant gratis dan berbayar berjenjang | Gratis (listing dasar) & berbayar (alat konversi, terjemahan, slot berlabel terpisah) | P1 (Pasca-demo) |
| T-05 | Sponsor | Dasbor sponsor dengan label jelas | P2 |
| T-09 | Program "UMKM Underrated" | Promosi gratis berkala untuk UMKM kecil yang belum populer | P2 (Pasca-demo) |
| T-10 | Halaman/QR *Digital Concierge* Perantara **[Usulan]** | Tautan/QR khusus untuk meja resepsionis hotel/homestay atau agen wisata agar tamu langsung membuka AI Guide Klojen | P1 |

### D. Event dan tiket
| ID | Fitur | Prioritas |
|---|---|---|
| E-01 | Kalender dan arsip otomatis | P1 |
| E-02 | Tiket event (QRIS/payment gateway), komisi | P2 |

### E. Pelaporan warga (pendukung — dibekukan sementara s/d pasca-demo Januari 2027 [Usulan])
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| R-01 | Form laporan | Foto, lokasi, kategori (jalan/drainase, sampah, PJU, banjir), opsi anonim | P1 (Pasca-demo) |
| R-02 | Status laporan | Diterima, Diverifikasi, Diteruskan, Ditangani, Dikonfirmasi pelapor, Selesai | P1 (Pasca-demo) |
| R-03 | Deteksi duplikat dan "Saya juga mengalami" | | P1 (Pasca-demo) |
| R-04 | Peta publik | Hanya laporan terverifikasi | P1 (Pasca-demo) |
| R-05 | Isu sensitif | Tidak dipublikasikan, diarahkan ke kanal resmi | P1 (Pasca-demo) |
| R-06 | Ruang inti dan **Ruang Laporan** | Pembuatan ruang oleh warga, **ambang minimal 10 orang (Final)**, masa percobaan | P2 |
| R-07 | Komunitas dan klaim aksi | Bukti sebelum-sesudah | P2 |
| R-08 | Dasbor "Standar Malang", eskalasi, integrasi SAMBAT/OPD, data terbuka | | P2 |

### F. Admin dan keamanan
Panel admin verifikasi listing, log audit perubahan data, pembatasan *rate-limit* AI API, kebijakan privasi, dan pemisahan ketat `is_dummy` / environment demo vs nyata (P0 untuk fondasi MVP Demo).

## 9. Cakupan prototype/MVP pertama — Target Demo Januari 2027 (Usulan)
- **Termasuk (Wajib Selesai Sebelum Demo):**
  - Direktori terverifikasi Klojen berisi **25–30 tempat nyata** yang sudah diverifikasi langsung di lapangan (W-01 s/d W-05, W-09).
  - **AI Guide (RAG)** dengan *guardrail* ketat: menjawab dari database direktori, menampilkan sumber & tanggal cek, menjawab "tidak tahu" bila data kosong, mendukung ID/EN, dan menyediakan tombol **Mode Sederhana (huruf besar)** (A-01 s/d A-04, A-06 kuota dasar).
  - Panel admin input/verifikasi listing & tampilan klaim listing dasar (T-01).
- **Tidak termasuk (Ditunda ke Pasca-Demo Januari):**
  - **Seluruh modul pelaporan warga (R-01 s/d R-08)** agar tidak memecah fokus tim inti 3 orang.
  - Tiket, pembayaran/QRIS, pendaftaran tenant berjenjang berbayar (T-04), program "UMKM Underrated" (T-09), ulasan/rating, suara, dan mode offline.
- **Disiplin data:** tidak menggunakan data *dummy* saat demo; seluruh 25–30 listing di Klojen harus berbasis observasi nyata (`OB-2` & `OB-3`) dengan izin pemilik usaha.
- **Uji kesediaan bayar & komitmen:** dilakukan manual tanpa fitur pembayaran melalui wawancara cepat K4 & K5 menjelang demo.

## 10. AI Guide: aturan dan pengaman (Usulan)
1. Jawaban **hanya** dari data direktori terverifikasi (grounded/RAG); tampilkan nama tempat/sumber listing; jawab *"Maaf, data terverifikasi untuk informasi tersebut belum tersedia"* jika tidak ada data. Jangan mengarang jam buka, harga, atau arah.
2. Tampilkan tanggal verifikasi terakhir di setiap jawaban; data kedaluwarsa diberi peringatan.
3. Info darurat memakai placeholder `[ISI: kontak darurat resmi]` sampai diverifikasi manusia. Jangan mengarang nomor.
4. Hindari klaim "pemandu resmi/berlisensi". Cek aturan pramuwisata.
5. Data kenyamanan/aksesibilitas dicatat apa adanya (tangga, kursi, toilet, parkir) tanpa menyimpan diagnosis kesehatan pengguna (UU PDP).
6. Batasi kuota pertanyaan per pengguna/IP (`rate limit`) untuk melindungi kuota API Biru Kreatif.
7. Antarmuka ramah lansia: tombol ganti ke huruf besar, alur satu langkah, kontras tinggi.
8. Terjemahan AI untuk konten Inggris/bahasa lain wajib di-*cache* di database agar tidak memanggil API berulang kali, dan diberi label "terjemahan otomatis".
9. Catat setiap pertanyaan yang dijawab "tidak tahu" ke tabel `unanswered_queries` untuk menjadi daftar target verifikasi lapangan berikutnya.
10. **Netralitas rekomendasi:** jawaban organik AI Guide tidak diurutkan berdasarkan status bayar tenant (A-09).

## 11. Teknologi
- **MVP: Laravel** (**Final**), dibangun Hisyam (fullstack/RAG) dan Fahry (frontend), desain UI/UX oleh Davin.
- **Infrastruktur MVP (Klaim-pihak 2026-11-25):** menggunakan fasilitas hosting, database, dan AI API yang disediakan tempat magang (**Biru Kreatif**), dengan catatan wajib konfirmasi batas kuota dan kejelasan hak kekayaan intelektual (Q-29).
- **Hybrid** (**Final** sebagai prinsip): layanan pendukung dipilih per fitur. Untuk MVP Demo Januari, gunakan arsitektur paling ringkas agar cepat selesai dan minim *bug*: Laravel + database relasional/full-text atau *vector search* ringan + Redis/database cache (untuk *cache* terjemahan & kuota AI) + OpenStreetMap (Leaflet) + LLM API via Biru Kreatif dengan *strict system prompt* RAG.
- **Strategi penggunaan AI Coding:** AI digunakan untuk mempercepat *boilerplate* (migrasi, CRUD admin, komponen Blade/Livewire/Inertia, *seeder*), sedangkan logika *retrieval* RAG, *guardrail* anti-halusinasi, dan validasi data dikodekan dan diuji manual secara ketat.

## 12. Model bisnis
| Sumber pendapatan | Pembayar | Fase | Status |
|---|---|---|---|
| Paket B2B pelaku usaha wisata (alat konversi, terjemahan, slot berlabel) | UMKM / usaha wisata | Pasca-demo (Fase 2) | Usulan; fokus validasi komitmen data dulu sebelum demo |
| Solusi *Digital Concierge* (QR/tautan tamu terverifikasi) **[Usulan]** | Perantara (hotel, homestay, agen) | Pasca-demo (Fase 2) | Usulan; kandidat B2B bernilai lebih tinggi dari warung satuan |
| AI Guide (gratis berkuota di fase awal; opsi paket perjalanan diuji kemudian) | Wisatawan | Awal (gratis) / Fase 2+ | **Usulan 2026-11-25:** diposisikan sebagai mesin lalu lintas gratis di fase awal |
| Sponsor | Pebisnis/sponsor | Fase 2–3 | Usulan (setelah lalu lintas nyata terbentuk) |
| Komisi tiket event | Pengguna/penyelenggara | Fase 3 | Usulan |
| Data agregat anonim & iklan pemerintah | Pemerintah | Fase 3 | **Bentuk kerja sama belum pasti** |
| Hibah/pendanaan awal & inkubasi | Lembaga / mitra | Awal | MoveNow dicoret (usia); peluang lain dicari setelah demo Januari |

Prinsip (Usulan): pelaporan warga (saat aktif nanti) selalu gratis; iklan/slot berbayar selalu berlabel; tenant dan pengiklan tidak dapat menghapus laporan atau ulasan; data pengunjung hanya dibagikan dalam bentuk anonim; **status bayar tenant tidak mengubah urutan jawaban organik AI Guide**.

Catatan finansial & titik impas (diperbarui 2026-11-25):
- Dengan adanya fasilitas hosting, database, dan AI API dari **Biru Kreatif** [Klaim-pihak], **biaya infrastruktur tunai pada fase MVP/demo menjadi Rp0 (nol)** selama masa fasilitas berlaku.
- Estimasi biaya operasional mandiri 12 bulan (jika kelak lepas dari fasilitas magang, tanpa gaji tim) tetap dicatat sebagai acuan jangka menengah: sekitar **Rp19,1 juta (hemat) hingga Rp106,9 juta (tinggi)** [Estimasi, keyakinan rendah, belum termasuk biaya inferensi AI komersial].
- Sebelum demo Januari, tim **tidak memungut biaya apa pun** kepada UMKM/perantara karena belum ada lalu lintas pengguna dan belum ada pendamping dewasa untuk urusan kontrak/rekening (Q-02).

## 13. Kemitraan
- **Biru Kreatif (tempat magang tim) [Usulan 2026-11-25]:** mitra/pembina paling dekat saat ini sebagai penyedia fasilitas infrastruktur MVP dan kandidat pembimbing/pembina dewasa (`Q-02`, `Q-29`). Wajib menyepakati batas penggunaan fasilitas dan kepemilikan IP secara transparan.
- **Pelaku usaha wisata & perantara di Klojen (hotel/homestay, kafe/kuliner legendaris, kampung tematik):** mitra pengisian 25–30 data terverifikasi pertama menjelang demo Januari.
- **Dinas Pariwisata Kota Malang:** preferensi partner pemerintah pertama (Usulan) untuk surat dukungan atau uji coba terbatas setelah prototype demo siap; bukan sumber pendapatan awal dan bukan pengendali konten.
- **Komdigi & Diskominfo Kota Malang:** Komdigi sebagai regulator PSE (kepatuhan sebelum peluncuran publik penuh); Diskominfo relevan saat modul pelaporan diaktifkan kembali pasca-demo.
- **Komunitas & Kampus:** dilibatkan untuk uji coba pengguna (termasuk lansia/pendamping) dan validasi lapangan.

## 14. Data dan fakta kunci
| Data | Nilai | Tahun | Sumber | Keyakinan |
|---|---|---|---|---|
| Penduduk Kota Malang | 889.359 (Databoks mencatat 885,27 ribu, belum direkonsiliasi) | 2024 | Satu Data Kota Malang | Sedang |
| UMKM terkurasi | 21.270 | 2024 | Newsletter UMKM Pemkot | Sedang |
| Wisatawan | sekitar 2,12 juta (domestik 2.073.317; mancanegara 48.309) | 2024 | Satu Data Kota Malang | Sedang |
| Internet Jatim (proxy) | 83,41% | 2026 | APJII | Sedang |
| Aduan aplikasi vs SMS | 2.794 vs 12.300 | 2025 | Radar Malang (klaim Pemkot) | Rendah |
| Biaya infrastruktur fase MVP/Demo | Rp0 (fasilitas tempat magang Biru Kreatif) | 2026 | Klaim pemilik (Hisyam) | Perlu konfirmasi batas kuota (Q-29) |
| Biaya 12 bulan mandiri **tanpa gaji** | sekitar Rp19,1 juta (hemat) sampai Rp106,9 juta (tinggi), termasuk cadangan 10%; **belum termasuk biaya AI/inferensi** | 2026 | Berkas acuan biaya | Rendah (acuan pasca-magang) |
| Pembanding | Lapor Cak Eri Surabaya: 13.058 dari 13.091 aduan tuntas (klaim Pemkot, hingga 31 Jul 2026); LAPOR! Bandung menurun karena sosialisasi tidak berkelanjutan | 2026 | Berkas riset, berita | Sedang |
| Regulasi | UU PDP (UU 27/2022), PP 33/2026 (berlaku 16 Jan 2027), pendaftaran PSE, UU ITE | 2026 | Berkas hukum | Verifikasi ulang ke sumber resmi |
| MoveNow Social Innovation Challenge | Syarat pendiri 18 sampai 30 tahun; tenggat 18 Des 2026 | 2026 | Situs agregator | Hisyam tidak memenuhi syarat |

## 15. Pesaing dan celah
- **Pesaing lokal & regional yang sudah dipetakan (2026-11-25):**
  - *Malang Mbois* & *TIC Malang* (portal/aplikasi resmi Pemkot): unggul di otoritas resmi, namun cenderung padat menu birokrasi/statis dan lambat memperbarui detail mikro lapangan.
  - *SAMBAT Online* & *SP4N-LAPOR!*: kanal aduan resmi pemerintah (dijadikan rujukan, bukan pesaing langsung).
  - *Atourin* & *RousaGO*: platform wisata & asisten AI (*Supini AI* di Banyuwangi), namun tidak berfokus pada akurasi mikro-lokal terverifikasi di Kota Malang maupun UI sederhana khusus lansia/pendamping.
  - *Explore Batu*: direktori kawasan Kota Batu (berbeda fokus wilayah).
  - *Google Maps, TikTok/Instagram, ChatGPT umum*: kuat secara distribusi, namun lemah dalam kepastian akurasi mikro-lokal terkini (jam buka riil, kenyamanan fisik lansia, tanggal pengecekan) dan rentan halusinasi pada AI umum.
- **Celah strategis (`wedge`) yang diambil malang.city:** parit pertahanan (*moat*) berupa **data mikro-lokal terverifikasi langsung di lapangan (mulai Klojen) dengan tanggal cek eksplisit**, dipadukan **AI Guide anti-halusinasi (RAG)** dan **antarmuka sederhana ramah lansia/pendamping**.

## 16. Asumsi
- Fasilitas hosting, database, dan AI API dari Biru Kreatif dapat digunakan hingga demo Januari 2027 tanpa biaya tunai dan tanpa sengketa kepemilikan proyek [Asumsi; perlu konfirmasi Q-29].
- Tim inti 3 orang (Hisyam, Fahry, Davin) mampu menyelesaikan MVP Direktori + AI Guide dalam ~5 minggu dengan bantuan AI coding untuk *boilerplate* [Asumsi].
- Wisatawan lebih mudah dijangkau sebagai pengguna gratis (mesin lalu lintas) daripada dipaksa membayar di awal [Hipotesis 2026-11-25].
- Perantara wisata (hotel/homestay, agen) dan pelaku usaha wisata Klojen lebih realistis menjadi sumber pendapatan B2B awal dibanding warung mikro satuan [Hipotesis 2026-11-25].
- Lansia umumnya bepergian bersama keluarga atau pendamping [Asumsi; pilihan pemilik 2026-11-25; validasi lewat K2 dan K3].
- Penyandang kebutuhan khusus: asumsi lama tidak dipakai sampai riset dilanjutkan (ditunda 2026-11-25).

## 17. Risiko dan mitigasi (Usulan)
| Risiko | Mitigasi |
|---|---|
| Ketidakjelasan batas penggunaan fasilitas & kepemilikan IP dengan tempat magang (Biru Kreatif) | Diskusikan secara terbuka di Minggu 1; buat kesepakatan tertulis sederhana tentang batas kuota API dan status kepemilikan kode/data |
| "Tim 10 orang" menjadi beban koordinasi saat 7 orang sulit dihubungi | Terapkan aturan *opt-in* 48 jam; kunci seluruh jalur kritis MVP pada 3 eksekutor inti (Hisyam, Fahry, Davin) |
| AI coding menghasilkan kode berantakan atau *bug* menjelang demo Januari | Gunakan AI hanya per modul kecil terisolasi; tulis dan uji manual logika RAG, *guardrail*, dan validasi data |
| AI Guide mengarang jawaban (*hallucination*) saat diuji penguji demo | Terapkan RAG ketat berbasis 25–30 listing terverifikasi, tampilkan sumber & tanggal cek, wajib fallback *"tidak tahu"* |
| Koneksi internet atau API lambat/limit saat demo Januari berlangsung | Siapkan *cache* untuk pertanyaan umum demo, pantau kuota API, dan siapkan rekaman video cadangan alur lengkap |
| Pendiri/anggota di bawah 18 tahun: kontrak, badan usaha, akun pembayaran, PSE | Libatkan orang tua/wali atau pembina dewasa (termasuk menjajaki pembimbing Biru Kreatif); jangan terima uang/tanda tangan kontrak sendirian |
| Terlalu banyak fitur memecah fokus sebelum Januari | Bekukan sementara modul pelaporan warga, pembayaran, dan program Underrated hingga pasca-demo |
| Data kenyamanan lansia keliru sehingga menyesatkan | Catat kondisi fisik apa adanya (tangga, kursi, toilet, jarak parkir) dan bertanggal; jangan memberi label klaim "ramah lansia" |
| Status bayar tenant kelak merusak netralitas AI Guide | Kunci prinsip *firewall* sejak desain: jawaban organik hanya berbasis relevansi & data terverifikasi; promosi hanya di slot berlabel |

## 18. Open questions
| ID | Pertanyaan | Kenapa penting | Status |
|---|---|---|---|
| Q-01 | Bentuk bisnis dengan pemerintah (data, umpan balik, iklan)? | Menentukan pendapatan dan independensi (pasca-demo) | Terbuka |
| Q-02 | Siapa pihak dewasa/wali/pembina untuk urusan hukum dan keuangan? | Kontrak, akun pembayaran, PSE (cek kemungkinan pembimbing Biru Kreatif / orang tua) | **Prioritas Minggu 1** |
| Q-03 | Harga dan bentuk AI Guide (gratis berkuota vs paket perjalanan)? | Model pendapatan & kontrol kuota API | Terbuka (diuji gratis berkuota dulu) |
| Q-04 | Biaya inferensi AI per sesi percakapan? | Menghitung *unit economics* saat kelak lepas dari kuota magang | Terbuka (pantau log API saat uji coba) |
| Q-05 | Masalah nyata wisatawan mancanegara dan lansia di Malang? | Validasi kebutuhan | Terbuka; instrumen wawancara disederhanakan untuk pra-demo |
| Q-06 | Model pasar berbasis wisatawan (TAM/SAM/SOM baru)? | Mengganti model lama berbasis penduduk untuk pitch deck | Terbuka |
| Q-07 | Stack frontend dengan Laravel (Blade/Livewire vs Inertia)? | Koordinasi teknis Hisyam & Fahry | **Prioritas Minggu 1** |
| Q-08 | Sumber data pengunjung untuk menentukan prioritas bahasa? | Keputusan bahasa berikutnya setelah ID/EN | Terbuka |
| Q-09 | Dasar kontak ke Dinas Pariwisata/Pemkot/Diskominfo? Kapan? | Kemitraan (lebih kuat setelah prototype demo jadi) | Terbuka |
| Q-10 | Sumber data batas wilayah kelurahan/kecamatan? | Validasi lokasi Klojen & Kota Malang | Terbuka |
| Q-11 | Kanal resmi untuk isu sensitif dan kontak darurat? | Keselamatan | Terbuka |
| Q-12 | Peluang pendanaan/inkubasi yang memenuhi syarat usia? | MoveNow gugur; cari setelah demo Januari | Terbuka |
| Q-13 | Ejaan nama UI/UX (Davin)? | Dokumen tim | Terbuka |
| Q-14 | Tanggal pasti demo Januari 2027, format acara, dan siapa audiens/pengujinya? | Menentukan narasi demo dan kesiapan teknis | **Prioritas Minggu 1** |
| Q-15 | Pesaing AI guide wisata mendalam (di luar pemetaan awal v1.3)? | Melengkapi analisis pasar | Terbuka |
| Q-16 | Kriteria skala usaha untuk harga tenant berjenjang? | Struktur harga T-04 (pasca-demo) | Terbuka |
| Q-17 | Apakah UMKM berbayar hanya dapat slot berlabel terpisah? | Konflik netralitas AI (A-09) | Terbuka (usulan: ya, hanya slot berlabel) |
| Q-18 s/d Q-23 | Mekanisme kurasi, frekuensi, verifikasi Instagram, hadiah, pemilik proses, dan metrik program "UMKM Underrated"? | Operasional program Underrated (pasca-demo) | Terbuka |
| Q-24 | Batas usia "lansia" yang dipakai (60 atau 65)? | UU 13/1998 menetapkan 60 [Fakta-primer] | Terbuka; usul 60 |
| Q-25 | Kapan riset penyandang kebutuhan khusus dilanjutkan? | Ditunda 2026-11-25; data sensitif | Terbuka |
| Q-26 | Nilai rupiah per jam kerja tim untuk menghitung biaya verifikasi per listing? | Dasar unit economics | Terbuka |
| Q-27 | Apakah 2,12 juta wisatawan = orang unik atau kunjungan, dan berapa yang menginap? | Dasar model pasar | Terbuka |
| Q-28 | Imbalan narasumber wawancara (ada atau tidak)? | Etika wawancara | Terbuka |
| **Q-29** | **Apa batas kuota fasilitas Biru Kreatif (server/DB/AI API) dan bagaimana kejelasan status kepemilikan proyek (IP)?** **[Baru v1.3]** | **Mencegah sengketa kepemilikan dan limit API mendadak saat demo** | **Prioritas Minggu 1** |

## 19. Status dokumen lain dan next actions
**Aset yang tertinggal dan perlu diperbarui:**
- **Pitch deck (artifact):** perlu diubah sesuai arah v1.3: wisatawan sebagai pengguna utama & AI Guide gratis berkuota, fokus B2B usaha wisata Klojen + *digital concierge* perantara, bukti 25–30 listing terverifikasi nyata, nama tim inti (Hisyam, Fahry, Davin), **hapus MoveNow**, dan sesuaikan estimasi biaya (fasilitas magang di fase MVP).
- **Prompt PRD Google AI Studio:** revisi bertahap agar sesuai cakupan MVP Demo Januari (Laravel, Klojen 25–30 tempat nyata, AI Guide RAG + Mode Sederhana lansia, tanpa modul pelaporan & pembayaran di tahap 1).

| Aksi | Pemilik | Deadline | Status |
|---|---|---|---|
| Konfirmasi batas fasilitas & status IP dengan pembimbing Biru Kreatif (Q-29 & Q-02) | Hisyam | Minggu 1 (Segera) | Belum |
| Terapkan aturan *opt-in* 48 jam di grup tim dan kunci pembagian kerja 3 orang inti | Hisyam | Minggu 1 (Segera) | Belum |
| Putuskan stack frontend Laravel (Blade/Livewire vs Inertia) dan desain UI mode standar + lansia | Hisyam, Fahry, Davin | Minggu 1 | Belum |
| Turun lapangan di Klojen: kumpulkan & verifikasi **25–30 listing nyata** (`OB-2` & `OB-3`) + 10–15 wawancara ringkas (`K4`, `K5`, `K1`/`K2`) | Tim Inti | Minggu 1–2 | Belum |
| Bangun MVP Laravel: Direktori Terverifikasi + AI Guide (RAG ketat + cache terjemahan ID/EN + Mode Sederhana) | Hisyam, Fahry | Minggu 2–3 | Belum |
| Uji coba prototype dengan 5–10 pengguna nyata (termasuk lansia/pendamping) & siapkan skenario demo | Tim Inti | Minggu 4–5 | Belum |
| Hisyam meninjau usulan Bagian 5 dan mencatat keputusan resmi ke Bagian 4 | Hisyam | Segera | Belum |

## 20. Glossary
- **AI Guide:** pemandu percakapan berbasis AI yang menjawab dari data direktori terverifikasi.
- **RAG:** *Retrieval-Augmented Generation*, pengambilan data terverifikasi untuk menjawab pertanyaan AI tanpa mengarang.
- **Digital Concierge (Perantara):** tautan atau kode QR malang.city yang dipasang di hotel/homestay/agen wisata untuk membantu tamu.
- **SAMBAT Online / SP4N-LAPOR!:** kanal pengaduan resmi pemerintah (dijadikan rujukan/pelengkap pasca-demo).
- **PSE / UU PDP / UU ITE:** Penyelenggara Sistem Elektronik / UU Pelindungan Data Pribadi / UU Informasi dan Transaksi Elektronik.
- **Ruang Laporan:** wadah laporan bertopik dengan ambang pembuatan 10 orang (dibekukan sementara s/d pasca-demo Januari).
- **Firewall (bisnis):** pemisahan pendapatan komersial dari jawaban organik AI Guide dan konten laporan sipil.
- **UMKM Underrated:** program promosi gratis berkala untuk UMKM kecil yang belum populer (fase pasca-demo).

## 21. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| **1.3** | **2026-11-25** | **Penyelarasan strategis & teknis menuju Demo Januari 2027:** (1) mencatat dukungan fasilitas infrastruktur & AI API dari tempat magang **Biru Kreatif** [Klaim-pihak] beserta kebutuhan klarifikasi kuota/IP (Q-29) dan biaya MVP Rp0; (2) mengusulkan fokus tunggal MVP Demo Januari pada **25–30 listing nyata Klojen + AI Guide (RAG)** dengan membekukan sementara modul pelaporan warga, pembayaran, dan program Underrated hingga pasca-demo; (3) mengonsolidasikan eksekusi pada **3 orang tim inti** (aturan *opt-in* 48 jam bagi 7 anggota lainnya) serta menetapkan batas pemakaian AI coding; (4) memperbarui prioritas model bisnis awal: AI Guide gratis berkuota sebagai mesin lalu lintas, validasi B2B usaha wisata Klojen & *digital concierge* perantara (K5) berbasis komitmen data; (5) memasukkan hasil pemetaan awal pesaing lokal/regional di Bagian 15. |
| 1.2 | 2026-11-25 | Usulan segmen pendapatan sementara (pelaku usaha yang melayani wisatawan) di Bagian 5; lansia dipecah menjadi dua subsegmen riset dan penyandang kebutuhan khusus ditunda (Bagian 5, 7, 16); orde besaran titik impas dan kerangka model pasar dua sisi (Bagian 12, 14); risiko baru, Q-24 sampai Q-28, dan aksi baru; label bukti ditambahkan (Bagian 0). |
| 1.1 | 2026-11-24 | Menambahkan rencana pendaftaran tenant gratis/berbayar berjenjang (T-04 revisi) dan program promosi "UMKM Underrated" (T-09 baru); prinsip netralitas AI Guide terhadap status bayar (A-09); 8 open question baru (Q-16 sampai Q-23). |
| 1.0 | 2026-11-24 | Dokumentasi lengkap awal: wisatawan segmen utama, AI Guide masuk MVP, pelaporan pendukung dan paralel, Laravel + hybrid, tim tanpa gaji, ambang Ruang Laporan 10, MoveNow dicoret (usia). |

## Perubahan v1.4 (2026-12-05)

Pemeliharaan dokumentasi oleh Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam. Tanpa renumber; tanpa mengubah baris Final lama. Rincian:

1. **Restrukturisasi folder**: berkas dipindah ke `docs\{product,tech,research,archive}`, `prompts\`, `catalog\`, `guide\`, `patches\`; 12 berkas usang + isi `old\` diarsipkan ke `docs\archive\`; perbaikan typo nama (KATALOG-STANDART → KATALOG_STANDAR; Rekonlisiasi → S99-rekonsiliasi); lintas-referensi diperbarui ke path baru.
2. **Patch ditempel**: KATALOG v0.2 (P-01..P-14, tempel dicatat 0.2.1) dan S5 rev 0.3 (S5P-01..12) ke `catalog\S5-ai-guide.md`; patch terkonsumsi diarsipkan di `docs\archive\patch\`.
3. **Keputusan dicatat di Bagian 4** (semua [Usulan], menunggu ratifikasi): D1 (stateless, N=3), D3 (Google Maps URLs), D4 (`show_hard_stale` default false, label "DATA LAMA"), D5 (default G untuk Q-42/50/52/53/54), pembekuan S7/S8/S10 sampai pasca-demo (menimpa baris "dibangun paralel"), Q-39/Q-40 reserved-empty. D2 dicatat dua tahap dalam sesi yang sama: pertama versi kanonik (anonim + `ip_hash` ketat; akun `user_ref` kuota lebih tinggi; menimpa arah P-08c/D2 rev 0.3), LALU DITOLAK pemilik dan direvisi menjadi **D2 FINAL (login-only)** — lihat baris D2 FINAL di Bagian 4.
4. **Blok bertanggal** ditambah tanpa menulis ulang konten asli: "Catatan D2 (2026-12-05)" di `catalog\S5-ai-guide.md` (setelah §0), `guide\00-konvensi-api.md` (rev 0.3; §3/§4 kredensial wajib login `user_ref`; `ip_hash` hanya rate-limit penyalahgunaan, bukan kuota), `docs\tech\audit-teknis-schema.md` (§A.4.3/AUD-04) — seluruhnya kini memuat D2 FINAL (login-only), riwayat versi anonim dicatat sebagai DITOLAK/historis; "Catatan D4 (2026-12-05)" di audit (AUD-03/NFR-DATA-01).
5. **Rekonstruksi `catalog\S1-nfr.md`** dari rujukan silang (berkas asli hilang, PANDUAN §9 catatan #2) — dikerjakan dalam sesi ini (FEAT-004; status lihat PROJECT_STATE.md / CHANGELOG.md).
6. **Berkas baru**: stub kanonik `MalangCity-Definition.md` (definisi v1.0 diarsipkan), `PROJECT_STATE.md`, `CHANGELOG.md`, `guide\02-akun.md` bagian 2 (TODO-stub), PANDUAN §9 diperbarui.
7. **Temuan**: berkas-berkas asli tertentu terserang kerusakan karakter sistematis (mis. `00-konvensi-api`, prompt S1/S3/S6/S8/S9/S11/S99); yang dalam cakupan sesi ini direkonstruksi deterministik, sisanya dicatat sebagai hutang. Tidak ada git repo; tidak ada commit.
8. **Revisi D2 FINAL (login-only)**: pemilik menolak resolusi D2 versi anonim yang dicatat run sebelumnya (FEAT-003). D2 FINAL ditambahkan sebagai baris baru di Bagian 4 (baris lama diberi anotasi SUPERSEDED, tidak dihapus): AI Guide HANYA untuk pengguna SUDAH LOGIN, kuota ketat per akun (`user_ref`), `ip_hash` hanya proteksi penyalahgunaan (rate-limit), bukan kuota. Atribusi: Keputusan pemilik via sesi 2026-12-05. Direvisi di: `catalog\S5-ai-guide.md`, `guide\00-konvensi-api.md` (rev 0.3), `docs\tech\audit-teknis-schema.md`, `prompts\S2-akun.prompt.md`, `KATALOG_STANDAR.md` §11.1 (patch log 0.2.2), `catalog\S1-nfr.md` (NFR-AI-13, NFR-PRIV-03/10, NFR-L-AI-01, glosarium, §6), serta anotasi "Catatan D2 2026-12-05" pada `docs\product\katalog-fitur.md` (AK-01), `docs\product\user-stories.md` (US-19/US-40/US-48), `catalog\S2-akun.md` §A/§I.