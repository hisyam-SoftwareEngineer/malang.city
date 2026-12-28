---
project: malang.city
version: 1.2
status: Konsep/proposal. Prototype MVP (Laravel) belum dibangun. Dokumen ini adalah pegangan lengkap proyek
last_updated: 2026-11-25
owner: Abdullah Hisyam Alfaiyadh (Hisyam), Founder, 085198185449
source: Seluruh diskusi dengan Claude s/d 2026-11-25, 6 berkas riset (biaya, benchmark, hukum, pengaduan, pesaing, pasar), pengecekan MoveNow, jawaban Hisyam, Panduan Wawancara dan Observasi v1.0 (2026-11-25)
---

# malang.city: Dokumentasi Proyek

## 0. Cara memakai file ini
- Label: **Final** = keputusan/pernyataan Hisyam; **Usulan** = disusun penyusun, belum disetujui; **Asumsi** = perkiraan; **Open question** = belum diputuskan; **Belum dibahas**.
- Jangan mengubah Usulan atau Asumsi menjadi fakta. Jangan mengarang data, sumber, atau URL; tulis "tidak diketahui" jika tidak ada.
- File ini adalah sumber kebenaran, bukan chat. Untuk sesi AI baru, tempel seluruh file ini.
- Beri analisis kritis, bukan sekadar setuju. Bahasa Indonesia.
- Label bukti (tambahan v1.2, untuk angka dan klaim; dipakai bersama label status di atas): **[Fakta-primer]**, **[Fakta-sekunder]**, **[Klaim-pihak]**, **[Data-internal]** (wajib ada n dan tanggal), **[Estimasi]** (tulis rumus dan input), **[Asumsi]**, **[Hipotesis]**, **[Pilihan pemilik]**, **[Tidak diketahui]**. Nilai turunan tidak boleh lebih tepercaya daripada input terlemahnya.

## 1. Ringkasan
malang.city adalah platform digital untuk **Kota Malang** dengan **wisatawan sebagai segmen utama** dan **UMKM sebagai segmen bisnis utama**, dengan misi tambahan "semua UMKM Malang naik level" lewat jalur berbayar maupun jalur promosi gratis untuk usaha kecil. Inti produk: direktori tempat/usaha terverifikasi, **AI Guide** (pemandu percakapan untuk wisatawan, terutama mancanegara, luar daerah, lansia, rentan, dan berkebutuhan khusus), serta ekosistem UMKM (pendaftaran gratis dan berbayar, program promosi "UMKM Underrated"), sponsor, dan tiket event. Modul **pelaporan masalah kota (termasuk Ruang Laporan)** dibangun paralel tetapi berstatus **pendukung**. Posisi: independen dan melengkapi SAMBAT Online, bukan pesaing dan bukan kanal resmi pemerintah. Prototype pertama dibangun dengan **Laravel**.

## 2. Status saat ini
| Item | Status |
|---|---|
| Fase | Konsep/proposal; belum ada kode, pengguna, atau pendapatan |
| Prototype/MVP | Belum ada; akan dibangun dengan Laravel |
| Pitch deck (artifact, 9 slide) | Ada, tetapi **sudah tertinggal** (lihat Bagian 19) |
| Prompt PRD untuk Google AI Studio | Ada, **belum dijalankan** dan perlu direvisi bertahap |
| Dokumentasi proyek | File ini adalah prioritas saat ini |
| Kontak Pemkot/Komdigi/Dinas | Masih perencanaan; belum ada kontak yang dikonfirmasi |
| Program UMKM (tier + Underrated) | Baru diusulkan 2026-11-24; mekanisme belum final (lihat Bagian 8C dan Open Questions) |
| Segmen pendapatan sementara | **Usulan** 2026-11-25 (Bagian 5); belum dicatat di decision log; belum Final |
| Panduan wawancara dan observasi | Disusun 2026-11-25 (berkas terpisah v1.0 dan lembar catat); **belum dijalankan**; belum ada data wawancara |

## 3. Tim
| Nama | Peran | Catatan |
|---|---|---|
| Abdullah Hisyam Alfaiyadh (Hisyam) | Founder, fullstack | Usia 17 tahun |
| Fahry | Frontend | |
| Davin | UI/UX | Ejaan nama perlu dikonfirmasi |
- Usia anggota: rentang 17 sampai 19 tahun. **Final**
- Belum ada gaji di fase awal karena tim adalah founder sendiri. **Final**
- Implikasi hukum karena usia di bawah 18 (kontrak, badan usaha, akun pembayaran, PSE): lihat Risiko dan Open Questions.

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

> Catatan v1.2: tidak ada baris keputusan Final yang ditambah atau diubah. Usulan 2026-11-25 (segmen pendapatan sementara, pemecahan subsegmen lansia, penundaan penyandang kebutuhan khusus dari riset) ada di Bagian 5 dan baru menjadi keputusan jika Hisyam mencatatnya di sini. Bila ada keputusan yang tidak didukung data, catat sebagai "Final (pilihan strategis, tanpa data)" beserta alasan dan pemicu tinjau ulang.

## 5. Usulan (belum final)
- Dinas Pariwisata sebagai **partner pemerintah pertama** (preferensi Hisyam: "lebih condong"), bukan satu-satunya.
- Bentuk kerja sama pemerintah: surat dukungan atau pilot terbatas, bukan MoU eksklusif.
- Menawarkan ke pemerintah: data pengunjung (anonim), umpan balik wisatawan, dan iklan pemerintah (berlabel). Bentuk bisnisnya belum pasti.
- Paket AI Guide per perjalanan (misalnya 3 atau 7 hari) lebih cocok dibanding langganan bulanan karena wisatawan singgah sebentar. Hipotesis yang perlu diuji.
- Masa gratis untuk pengguna awal dengan kuota terbatas, durasi belum ditetapkan.
- Tech stack pendukung (Bagian 11).
- Kriteria skala usaha untuk harga tenant berjenjang: belum ditentukan (omzet, jumlah cabang, kategori, atau penilaian manual).
- Program "UMKM Underrated" diadakan berkala (bulanan/musiman), dengan kurasi campuran tim dan data publik (views Instagram, feedback pengunjung); mekanisme verifikasi data (anti-manipulasi) belum ditentukan.
- **Segmen pendapatan sementara (Usulan 2026-11-25):** pelaku usaha yang melayani wisatawan (kuliner, kafe, penginapan/homestay, kampung tematik, oleh-oleh, jasa wisata), dimulai dari Klojen, sampai survei dan observasi selesai. Wisatawan tetap segmen pengguna utama; AI Guide diuji sebagai gratis berkuota pada fase ini. Dasar: penalaran mutualisme (AI Guide butuh data usaha, usaha butuh terlihat), cold start, dan kemampuan menjangkau pembayar satu per satu [Hipotesis; belum ada bukti primer]. Tidak menimpa keputusan Final di Bagian 4. Pemicu tinjau ulang [Usulan]: kurang dari 2 dari 5 usaha menyatakan harga konkret wajar dan menjalankan komitmen nyata, atau biaya verifikasi per listing melebihi batas yang ditetapkan tim (H-02, H-03); atau hasil wawancara wisatawan dan riset pesaing menunjukkan celah B2C (H-04).
- **Penyempitan benefit tenant berbayar (Usulan):** frasa "rekomendasi ke pengguna" pada T-04 menjadi "slot berlabel terpisah"; urutan jawaban organik AI Guide tidak dipengaruhi status bayar (A-09). Q-17 tetap terbuka sampai Hisyam memutuskan.
- **Tidak menerima pembayaran** (rekening, invoice, kontrak) sebelum pendamping dewasa dan konsultasi hukum ada (Q-02) [Usulan].
- **Tahan sampai ada bukti (Usulan):** harga publik, janji "gratis selamanya", peluncuran program Underrated, dan slide pasar di pitch deck.
- **Lansia dipecah menjadi dua subsegmen riset (Usulan 2026-11-25):** dengan pendamping dan tanpa pendamping; pendamping dicatat sebagai pengguna potensial tersendiri [Hipotesis]. **Penyandang kebutuhan khusus ditunda dari riset tahap ini** (permintaan 2026-11-25; baris Final di Bagian 4 tidak diubah).
- **Perantara** (hotel/homestay, agen, kampus, komunitas) diuji sebagai kandidat cadangan segmen pendapatan [Hipotesis].
- **Wawancara dan observasi:** lima kelompok (K1 sampai K5) dan observasi OB-1 sampai OB-4 sesuai Panduan Wawancara v1.0 [Usulan]; ambang keputusan ada di panduan dan bersifat usulan.

## 6. Latar belakang dan masalah
Fakta riset (sebagian sumber sekunder; verifikasi ke sumber asli sebelum dipakai ulang):
- Pemkot baru mengurasi 21.270 UMKM (2024); sekitar 60.000 lainnya diperkirakan belum terkurasi (keyakinan rendah).
- Wisatawan Kota Malang 2024: sekitar 2,12 juta (domestik + mancanegara; Satu Data Kota Malang, keyakinan sedang).
- Kanal pengaduan terpecah: SAMBAT Online plus kanal per isu (MBG, kekerasan anak, SPMB). Klaim Pemkot 2025: 2.794 aduan via aplikasi, 12.300 via SMS (klaim pemerintah). Ombudsman RI (2024) mendesak tindak lanjut laporan. Rasio penyelesaian SAMBAT tidak ditemukan dipublikasikan.
- Pelajaran batu.city (tinjauan 17 Nov 2026): data uji bocor ke produksi, event kedaluwarsa tetap tampil, rating tanpa sumber, klaim "resmi" padahal independen. Maka verifikasi dan kedaluwarsa otomatis harus jadi fitur inti.
- **Belum ada data** tentang masalah nyata wisatawan Malang (mancanegara, lansia, berkebutuhan khusus). Hipotesis masalah yang dinyatakan Hisyam: kurang terbiasa dengan daerah wisata, kendala bahasa, dan gagap teknologi. **Perlu divalidasi lewat wawancara**.
- UMKM kecil cenderung kalah terlihat dibanding usaha besar di platform pencarian/sosial media arus utama (asumsi dasar program "UMKM Underrated", belum divalidasi dengan data).
- Komposisi wisatawan 2024: mancanegara sekitar 2,3% [Estimasi: 48.309 ÷ (2.073.317 + 48.309); angka sumber Fakta-sekunder, Satu Data Kota Malang 2024, keyakinan sedang]. Jumlah wisatawan lansia, rentan, atau berkebutuhan khusus: [Tidak diketahui]. Apakah 2,12 juta berarti orang unik atau jumlah kunjungan: [Tidak diketahui] (Q-27).

## 7. Segmen pengguna
| Segmen | Kebutuhan (hipotesis) | Peran bisnis |
|---|---|---|
| Wisatawan mancanegara | Pemandu dalam bahasa sendiri, informasi tepercaya | Pengguna AI Guide, calon pembayar |
| Wisatawan luar daerah | Rekomendasi dan navigasi lokal | Pengguna, pembeli tiket |
| Wisatawan lansia, rentan, berkebutuhan khusus (domestik) | Antarmuka sederhana, info aksesibilitas, panduan percakapan | Pengguna prioritas |
| *Usulan riset:* lansia dengan pendamping (domestik) | Pendamping kemungkinan yang mencari info dan memegang ponsel; info kenyamanan dasar tempat [Hipotesis] | Pengguna (lansia dan pendamping); pembayar belum diketahui |
| *Usulan riset:* lansia tanpa pendamping (domestik) | Langkah sangat sedikit, bantuan saat bingung [Hipotesis] | Pengguna; ukuran segmen [Tidak diketahui] |
| *Usulan riset:* perantara (hotel/homestay, agen, kampus, komunitas) | Pertanyaan tamu berulang [Hipotesis] | Kandidat pembayar/saluran; belum terbukti |
| Pelaku UMKM/usaha (berbayar) | Terlihat, terverifikasi, pelanggan, iklan dan rekomendasi | Pembayar paket tenant |
| Pelaku UMKM kecil/underrated | Naik level tanpa biaya di awal, eksposur | Peserta program promosi, calon pembayar di masa depan |
| Sponsor/pebisnis | Eksposur ke wisatawan | Pembayar |
| Warga | Melapor dan melacak masalah kota | Pengguna modul pelaporan |
| Komunitas | Mengawal dan menyelesaikan masalah | Mitra |
| Pemerintah (Dinas Pariwisata dan lainnya) | Data dan umpan balik | Mitra, mungkin pembeli data/iklan |
Catatan v1.2 (Usulan): baris bertanda *Usulan riset* adalah pemecahan untuk keperluan wawancara. Penyandang kebutuhan khusus ditunda dari riset tahap ini; baris asli di atas dan keputusan Final di Bagian 4 tidak diubah. Persona detail: **Belum dibahas**.

## 8. Fitur
Prioritas: **P0** = inti (wisata, AI, UMKM); **P1** = pendukung (pelaporan, dibangun paralel); **P2** = nanti. Status semua fitur: **Usulan**, kecuali yang ditandai Final di Bagian 4.

### A. Wisata dan direktori
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| W-01 | Direktori tempat/usaha | Wisata, kuliner, kafe, penginapan, heritage, kampung tematik, UMKM, jasa | P0 |
| W-02 | Halaman listing | Foto, jam buka, harga, peta, kontak, tanggal verifikasi | P0 |
| W-03 | Pencarian dan filter | Buka sekarang, halal, ramah mahasiswa, parkir, aksesibilitas, geolokasi nyata | P0 |
| W-04 | Verifikasi dan kedaluwarsa otomatis | Verifikasi berjenjang, lencana bermasa berlaku | P0 |
| W-05 | Info aksesibilitas | Detail untuk lansia, kursi roda, kebutuhan khusus | P0 |
| W-06 | Itinerary dan rute | Itinerary sehari, rute kuliner dan heritage | P1 |
| W-07 | Kalender event | Event lewat otomatis diarsipkan | P1 |
| W-08 | Info transportasi/parkir | Angkot, area padat | P2 |
| W-09 | Dwibahasa ID/EN dan terjemahan AI | Bahasa lain via sinkronisasi AI dari konten Indonesia | P0 |
| W-10 | Ulasan terautentikasi | Hanya pengguna terverifikasi, tiap rating bersumber | P2 |

### B. AI Guide
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| A-01 | Tanya-jawab dari data direktori | Menjawab berdasarkan data terverifikasi, menampilkan sumber | P0 (MVP, Final) |
| A-02 | Percakapan | Bisa diajak mengobrol tentang daerah dan rekomendasi | P0 |
| A-03 | Multibahasa | Prioritas Indonesia dan Inggris; bahasa lain via AI | P0 |
| A-04 | Mode sederhana | Huruf besar, alur singkat, kontras tinggi | P0 |
| A-05 | Suara | Input dan keluaran suara | P1 |
| A-06 | Kuota dan paket | Masa gratis terbatas, freemium/subscription atau paket per perjalanan | P1 |
| A-07 | Personalisasi | Preferensi, aksesibilitas (dengan persetujuan) | P2 |
| A-08 | Mode offline/hemat data | Info dasar tanpa koneksi | P2 |
| A-09 | Netralitas rekomendasi | AI merekomendasikan berdasarkan relevansi dan data terverifikasi, bukan status bayar tenant (lihat Bagian 10 dan 12); label jelas jika ada slot dipromosikan | P0 (prinsip, Usulan) |

### C. UMKM/tenant
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| T-01 | Klaim dan kelola listing | Bukti kepemilikan, profil, jam, foto | P0 |
| T-02 | Katalog produk | Produk UMKM, tombol pesan WhatsApp | P1 |
| T-03 | Statistik tenant | Dilihat, klik, kontak | P1 |
| T-04 | Pendaftaran tenant gratis dan berbayar berjenjang | Gratis (listing dasar) sampai berbayar sesuai skala usaha (kriteria skala: Open question); benefit berbayar: iklan, rekomendasi ke pengguna (dengan label, lihat A-09) | P1 |
| T-05 | Sponsor | Dasbor sponsor dengan label jelas | P2 |
| T-09 | Program "UMKM Underrated" (working title) | Promosi gratis berkala untuk UMKM kecil yang belum populer; kandidat dinilai dari views Instagram, pendapat/feedback pengunjung, dan kriteria lain yang akan didiskusikan tim; hadiah dan mekanisme kurasi: Open question | P2 |

### D. Event dan tiket
| ID | Fitur | Prioritas |
|---|---|---|
| E-01 | Kalender dan arsip otomatis | P1 |
| E-02 | Tiket event (QRIS/payment gateway), komisi | P2 |

### E. Pelaporan warga (pendukung, dibangun paralel sebagai modul terpisah)
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| R-01 | Form laporan | Foto, lokasi, kategori (jalan/drainase, sampah, PJU, banjir), opsi anonim | P1 |
| R-02 | Status laporan | Diterima, Diverifikasi, Diteruskan, Ditangani, Dikonfirmasi pelapor, Selesai | P1 |
| R-03 | Deteksi duplikat dan "Saya juga mengalami" | | P1 |
| R-04 | Peta publik | Hanya laporan terverifikasi | P1 |
| R-05 | Isu sensitif | Tidak dipublikasikan, diarahkan ke kanal resmi | P1 |
| R-06 | Ruang inti dan **Ruang Laporan** | Pembuatan ruang oleh warga, **ambang minimal 10 orang (Final)**, tinjau moderator, masa percobaan (30 sampai 60 hari, Asumsi), permanen/gabung/arsip | P1 sampai P2 |
| R-07 | Komunitas dan klaim aksi | Bukti sebelum-sesudah | P2 |
| R-08 | Dasbor "Standar Malang", eskalasi, integrasi SAMBAT/OPD, data terbuka | | P2 |

### F. Admin dan keamanan
Panel admin/moderasi, RBAC, log audit, anti-penyalahgunaan, kebijakan privasi, PWA, analitik ramah privasi, kontrol persetujuan data (P0 untuk fondasi; detail Belum dibahas). Tambahan: panel kurasi program "UMKM Underrated" (verifikasi data kandidat, pengumuman pemenang) — Belum dibahas siapa pemiliknya di tim.

## 9. Cakupan prototype/MVP pertama (Usulan)
- **Termasuk:** direktori terverifikasi (W-01 sampai W-05, W-09), AI Guide sederhana (A-01 sampai A-04), klaim listing tenant (T-01), pelaporan dasar sebagai modul terpisah (R-01, R-02, R-05) bila kapasitas memungkinkan.
- **Tidak termasuk:** tiket dan pembayaran, ulasan dan rating, Ruang Laporan buatan warga, dasbor Standar Malang, integrasi SAMBAT/OPD, suara dan mode offline, **pendaftaran tenant berjenjang berbayar (T-04) dan program "UMKM Underrated" (T-09)** — keduanya butuh kriteria dan mekanisme yang belum final, jadi masuk fase 2 ke atas kecuali diputuskan lain.
- Data contoh wajib berlabel "DATA CONTOH"; data uji tidak boleh bercampur dengan data nyata (pelajaran batu.city).
- Kecamatan uji: Klojen (**Final** sebagai contoh), ruang lingkup produk: Kota Malang.
- Hasil MVP ini adalah prototype yang bisa dicoba, bukan produk produksi.
- Uji kesediaan bayar tenant dilakukan manual (tanpa fitur), lewat wawancara dan komitmen nyata, sebelum T-04 dibangun [Usulan; Panduan Wawancara v1.0].

## 10. AI Guide: aturan dan pengaman (Usulan)
1. Jawaban **hanya** dari data direktori terverifikasi (grounded); tampilkan sumber listing; jawab "tidak tahu" jika tidak ada data. Jangan mengarang jam buka, harga, atau arah.
2. Tampilkan tanggal verifikasi terakhir di jawaban; data kedaluwarsa diberi peringatan.
3. Info darurat memakai placeholder `[ISI: kontak darurat resmi]` sampai diverifikasi manusia. Jangan mengarang nomor.
4. Hindari klaim "pemandu resmi/berlisensi". Cek aturan pramuwisata.
5. Data aksesibilitas dan kebutuhan pengguna adalah data sensitif (UU PDP): butuh persetujuan jelas, minimalisasi, dan opsi hapus.
6. Batasi kuota per pengguna dan pantau biaya inferensi per percakapan.
7. Antarmuka ramah lansia: huruf besar, alur satu langkah, bahasa sederhana.
8. Terjemahan AI untuk konten bahasa lain harus di-cache, diberi label "terjemahan otomatis", dan dievaluasi untuk istilah kritis (alamat, harga, aksesibilitas).
9. Catat pertanyaan yang tidak terjawab untuk memperkaya data direktori.
10. **Rekomendasi tempat oleh AI tidak boleh diurutkan berdasarkan status bayar tenant** (lihat A-09); jika ada slot dipromosikan, beri label jelas terpisah dari jawaban organik. Prinsip ini harus ditegaskan sebelum fitur T-04 dibangun, supaya tidak bertabrakan dengan janji "firewall" di Bagian 12.

## 11. Teknologi
- **MVP: Laravel** (**Final**), dibangun Hisyam sebagai fullstack.
- **Hybrid** (**Final** sebagai prinsip): layanan pendukung dipilih per fitur. Usulan (belum final): PostgreSQL + PostGIS atau database yang didukung Laravel untuk MVP; Meilisearch (Laravel Scout) untuk pencarian; Redis untuk cache/antrean; OpenStreetMap (Leaflet/MapLibre) untuk peta; penyedia LLM via API dengan pengambilan data dari direktori (RAG) untuk AI Guide; WhatsApp Business API dan QRIS di fase berikutnya; object storage S3-compatible; Docker, CI/CD, Cloudflare, Sentry/Grafana.
- Stack frontend dengan Laravel (Blade/Livewire, Inertia + Vue/React, atau lainnya): **Open question** (perlu keputusan Fahry dan Hisyam).
- Struktur kode jangan mengunci pilihan; pisahkan modul wisata/AI dan modul pelaporan agar bisa dibangun paralel.
- Kebutuhan teknis baru: integrasi ke API Instagram (atau metode lain) untuk memverifikasi views sebagai tolok ukur program Underrated — **Belum dibahas**, dan API resmi Instagram untuk metrik publik per-post terbatas; perlu dicek kelayakannya.

## 12. Model bisnis
| Sumber pendapatan | Pembayar | Fase | Status |
|---|---|---|---|
| AI Guide (freemium/langganan atau paket per perjalanan) | Wisatawan | Awal sampai 2 | Usulan; harga dan durasi gratis belum ditentukan |
| Pendaftaran tenant gratis dan berjenjang berbayar (T-04) | UMKM/usaha | 2 | Usulan; kriteria skala usaha belum ditentukan |
| Sponsor | Pebisnis/sponsor | 2 | Usulan |
| Komisi tiket event | Pengguna/penyelenggara | 3 | Usulan |
| Data dan umpan balik wisatawan, iklan pemerintah | Pemerintah | 3 | **Bentuk kerja sama belum pasti** |
| Hibah/pendanaan awal | Lembaga | Awal | MoveNow dicoret; peluang lain belum dicari |

Prinsip (Usulan): pelaporan warga selalu gratis; iklan selalu berlabel; tenant dan pengiklan (termasuk pemerintah) tidak dapat menghapus atau menyembunyikan laporan dan ulasan; data pengunjung hanya dijual/dibagikan dalam bentuk anonim dan berdasarkan persetujuan; **status bayar tenant tidak mengubah jawaban organik AI Guide atau hasil pencarian, hanya menambah slot berlabel terpisah**.

Urutan prioritas pendapatan sementara (Usulan 2026-11-25, sampai survei selesai): (1) paket atau jasa untuk pelaku usaha yang melayani wisatawan; (2) AI Guide untuk wisatawan, gratis berkuota; (3) sponsor setelah ada lalu lintas; (4) pemerintah belum. Tabel di atas tidak diubah. Orde besaran titik impas (hanya ilustrasi): jumlah usaha = biaya tahunan ÷ 12 ÷ harga bulanan, dibulatkan ke atas. Biaya Rp19,1 juta: 32 usaha pada Rp50.000 per bulan, 16 usaha pada Rp100.000. Biaya Rp106,9 juta: 179 usaha pada Rp50.000, 90 usaha pada Rp100.000. [Estimasi; input biaya dari Bagian 14 (keyakinan rendah, belum termasuk biaya AI, gateway, dan pajak), dan harga adalah Asumsi tanpa dasar, sehingga hasilnya tetap berstatus Asumsi.] 179 usaha setara sekitar 0,84% dari 21.270 UMKM terkurasi [Estimasi: 179 ÷ 21.270]; berapa dari mereka yang melayani wisatawan: [Tidak diketahui].

Catatan kritis: klaim "UMKM berdaya beli tinggi" belum punya data; riset acuan justru menunjukkan UMKM peka margin (biaya total marketplace dilaporkan 18 sampai 30%, sumber media, keyakinan rendah). Acuan komisi tiket: Loket 3,5% tarif standar (2026). Perlu uji kesediaan bayar UMKM dan wisatawan. **Program "UMKM Underrated" berarti ada jalur eksposur gratis berdampingan dengan jalur berbayar — perlu dipastikan jalur gratis ini tidak membuat UMKM enggan upgrade ke paket berbayar** (kanibalisasi pendapatan), sekaligus tetap konsisten dengan misi "naik level".

## 13. Kemitraan
- **Dinas Pariwisata Kota Malang:** preferensi partner pemerintah pertama (Usulan). Risiko: birokrasi, siklus anggaran, keinginan mengontrol konten/label "resmi". Dinas ini tidak memegang jalan, sampah, atau lampu jalan.
- **Komdigi:** regulator, bukan mitra. Platform wajib terdaftar sebagai PSE; itu kepatuhan, bukan kolaborasi (verifikasi ke sumber resmi/ahli hukum). **Diskominfo Kota Malang** lebih relevan (pemilik SAMBAT).
- **Sekarang (Usulan):** asosiasi pelaku wisata dan kuliner (misalnya PHRI), kelompok sadar wisata dan kampung tematik, 2 sampai 3 kampus, 5 sampai 10 komunitas jangkar (bank sampah, karang taruna). **Tambahan relevan untuk program UMKM:** Dinas Koperasi dan UKM Kota Malang, asosiasi UMKM lokal — sebagai sumber data kurasi dan legitimasi program "Underrated".
- **Setelah data pilot:** Diskominfo, dinas teknis pemilik laporan, media lokal, Ombudsman Jatim sebagai penguji netral.
- **Saat skala:** penyedia pembayaran dan sponsor korporasi.
- Prinsip: jangan menjadi vendor pemerintah; mulai dengan surat dukungan atau pilot terbatas. Status kontak: perencanaan.

## 14. Data dan fakta kunci
| Data | Nilai | Tahun | Sumber | Keyakinan |
|---|---|---|---|---|
| Penduduk Kota Malang | 889.359 (Databoks mencatat 885,27 ribu, belum direkonsiliasi) | 2024 | Satu Data Kota Malang | Sedang |
| UMKM terkurasi | 21.270 | 2024 | Newsletter UMKM Pemkot | Sedang |
| Wisatawan | sekitar 2,12 juta (domestik 2.073.317; mancanegara 48.309) | 2024 | Satu Data Kota Malang | Sedang |
| Internet Jatim (proxy) | 83,41% | 2026 | APJII | Sedang |
| Aduan aplikasi vs SMS | 2.794 vs 12.300 | 2025 | Radar Malang (klaim Pemkot) | Rendah |
| Pasar penduduk (TAM/SAM/SOM) | 727 sampai 742 ribu / 131 sampai 208 ribu / 1.047 sampai 2.804 pengguna | 2026 | Berkas riset pasar | Rendah (Asumsi) |
| Biaya 12 bulan **tanpa gaji** (hitungan ulang) | sekitar Rp19,1 juta (hemat) sampai Rp106,9 juta (tinggi), sudah termasuk cadangan 10%; **belum termasuk biaya AI/inferensi** | 2026 | Komponen infrastruktur, WhatsApp API, QRIS, hukum dari berkas acuan biaya | Rendah |
| Biaya 12 bulan jika tim digaji | sekitar Rp250 juta sampai Rp538 juta | 2026 | Hitungan sebelumnya | Rendah; tidak berlaku sekarang |
| Pembanding | Lapor Cak Eri Surabaya: 13.058 dari 13.091 aduan tuntas (klaim Pemkot, hingga 31 Jul 2026); LAPOR! Bandung menurun karena sosialisasi tidak berkelanjutan | 2026 | Berkas riset, berita | Sedang |
| Regulasi | UU PDP (UU 27/2022), PP 33/2026 (berlaku 16 Jan 2027), pendaftaran PSE, UU ITE | 2026 | Berkas hukum | Verifikasi ulang ke sumber resmi |
| MoveNow Social Innovation Challenge | Syarat pendiri 18 sampai 30 tahun; tenggat 18 Des 2026 | 2026 | Situs agregator | Hisyam tidak memenuhi syarat |

Catatan: angka pasar di atas dihitung berbasis **penduduk**, sedangkan segmen utama sekarang **wisatawan**. Model pasar perlu dihitung ulang (Open question). Kerangka perhitungan ulang (Usulan 2026-11-25): dua pasar terpisah. Pasar AI Guide = wisatawan per tahun → pengguna ponsel yang relevan → yang mencoba → yang membayar → harga per paket. Pasar tenant = jumlah usaha → aktif digital → mau klaim listing → mau membayar → harga per jenjang. Setiap persentase berstatus [Asumsi] sampai ada [Data-internal] dari wawancara. Data yang sengaja tidak dipakai: wisatawan bulanan 3,15 juta, angka Instagram/TikTok, Yellow Pages 2016, hibah yang sudah tutup, populasi Lowokwaru (hasil hitungan sisa). **Belum ada data** jumlah UMKM kecil/"underrated" yang berpotensi menjadi peserta program (belum diriset).

## 15. Pesaing dan celah
SAMBAT Online (mitra/rujukan), SP4N-LAPOR! (rujukan), Google Maps, Instagram/TikTok, Tripadvisor/Traveloka. **Pesaing AI guide/chatbot wisata belum diriset.** **Pesaing/pembanding program promosi UMKM (misalnya kurasi marketplace, kampanye "UMKM naik kelas" instansi lain) belum diriset.** Celah (hipotesis, belum divalidasi): data lokal terverifikasi, AI yang dijawab dari data terverifikasi, fokus lansia dan berkebutuhan khusus, terjemahan multibahasa, kaitan dengan pelaporan, dan jalur promosi gratis untuk UMKM kecil yang digabung dengan AI Guide.

## 16. Asumsi
- Semua target KPI dan model pasar (Bagian 14) adalah perkiraan.
- Harga AI Guide, paket tenant, durasi dan kuota masa gratis belum ditentukan.
- Masa percobaan ruang 30 sampai 60 hari.
- Kerja sama pemerintah bersifat sukarela; platform tetap berjalan tanpa integrasi resmi.
- Biaya inferensi AI belum dihitung.
- Target pengguna tahun pertama 1.000 sampai 2.800 berasal dari model penduduk; belum disesuaikan dengan segmen wisatawan.
- Program "UMKM Underrated" diasumsikan tidak membebani biaya besar karena tidak memakai hadiah uang tunai (bentuk hadiah belum final).
- Lansia umumnya bepergian bersama keluarga atau pendamping. [Asumsi; pilihan pemilik 2026-11-25; alasan: logika pemilik, tanpa sumber; validasi: wawancara K2 dan K3 (H-06, H-07); pemilik validasi: Belum ditetapkan (usul: Hisyam)].
- Penyandang kebutuhan khusus: asumsi bepergian dalam rombongan kecil yang sempat dibahas **tidak dipakai** sampai riset dilanjutkan (ditunda 2026-11-25).
- Titik harga ilustrasi Rp50.000 dan Rp100.000 per bulan (Bagian 12) adalah [Asumsi] tanpa dasar; hanya untuk orde besaran dan uji reaksi, bukan usulan harga.
- Pelaku usaha yang melayani wisatawan bersedia membayar untuk layanan yang benar-benar ada (H-02): [Hipotesis]; validasi lewat K4 dan OB-4; pemilik validasi: Belum ditetapkan.

## 17. Risiko dan mitigasi (Usulan)
| Risiko | Mitigasi |
|---|---|
| AI memberi informasi salah sehingga wisatawan rentan tersesat | Jawab hanya dari data terverifikasi, tampilkan sumber dan tanggal, fallback "tidak tahu" |
| Biaya inferensi menguras dana saat masa gratis | Kuota per pengguna, pantau biaya, hitung unit economics sebelum menetapkan batas gratis |
| Data sensitif lansia/disabilitas, privasi (UU PDP) | Persetujuan jelas, minimalisasi data, opsi hapus |
| Pendiri/anggota di bawah 18 tahun: kontrak, badan usaha, akun pembayaran, PSE | Libatkan orang tua/wali atau pembina dewasa; konsultasi hukum; hindari tanda tangan kontrak sendirian; tulis kesepakatan pendiri |
| Langganan bulanan tidak cocok untuk wisatawan singgah | Uji paket per perjalanan |
| Konflik kepentingan jika pemerintah/tenant menjadi pengiklan di platform yang juga menerima laporan | Perluas "firewall" ke iklan pemerintah |
| Menjual data pengunjung ke pemerintah | Hanya data anonim dan atas persetujuan |
| Kualitas terjemahan AI untuk istilah kritis | Cache, label "terjemahan otomatis", evaluasi periodik |
| Cold start direktori (AI bergantung pada data) | Mulai kecil di Klojen, verifikasi kualitas, komunitas dan asosiasi sebagai sumber data |
| Hoaks dan risiko UU ITE pada modul pelaporan | Bukti wajib, moderasi sebelum tampil |
| Fragmentasi/"kuburan" Ruang Laporan | Ambang 10 orang, masa percobaan, pengarsipan otomatis |
| Beban kerja tim 17 sampai 19 tahun (sekolah/kuliah, tanpa gaji) | Batasi cakupan MVP, bangun paralel hanya jika kapasitas ada |
| Persepsi sebagai alat politik atau konflik dengan Pemkot | Pernyataan independensi, metodologi terbuka, perlakuan setara |
| Status bayar tenant diam-diam memengaruhi jawaban AI Guide, merusak kepercayaan pengguna | Tegakkan prinsip netralitas (A-09, Bagian 10 poin 10), audit berkala jawaban AI |
| Data views Instagram untuk kurasi "Underrated" dimanipulasi (bot, beli views) | Verifikasi manual, kombinasikan dengan feedback pengunjung dan kunjungan nyata, jangan andalkan satu metrik |
| Program promosi gratis mengurangi insentif UMKM upgrade ke paket berbayar | Batasi durasi/manfaat program Underrated, posisikan sebagai batu loncatan menuju paket berbayar, bukan pengganti permanen |
| Beban kurasi manual program UMKM menambah beban tim kecil | Tentukan pemilik proses dan frekuensi sejak awal; otomatisasi sebagian jika memungkinkan |
| Pewawancara di bawah 18 tahun bertemu narasumber dewasa (keselamatan dan hukum) | Berpasangan, tempat umum, beri tahu orang tua/wali atau pembina dewasa, tidak ke rumah pribadi, narasumber hanya dewasa (Panduan E-3) |
| Mengklaim eksposur ke wisatawan sebelum ada pengguna | Tawarkan hanya jasa yang nyata ada; tidak menjanjikan lalu lintas; slot selalu berlabel |
| Sampel wawancara kecil dan bias rekrutmen menghasilkan kesimpulan keliru | Perlakukan hasil sebagai indikatif; catat jalur rekrutmen; tambah sesi jika hasil terbelah; komitmen nyata lebih dihargai daripada pernyataan minat |
| Data wawancara dan data sensitif (kesehatan lansia) tersimpan tidak aman | ID sesi, kontak dipisah dengan akses terbatas, jangan catat diagnosis, konsultasi ahli hukum (UU PDP) |
| Info kenyamanan atau aksesibilitas salah sehingga klaim "ramah lansia" menyesatkan | Catat apa adanya dan bertanggal, jangan menyatakan "ramah", AI menjawab "tidak tahu" bila data tidak ada |

## 18. Open questions
| ID | Pertanyaan | Kenapa penting | Status |
|---|---|---|---|
| Q-01 | Bentuk bisnis dengan pemerintah (data, umpan balik, iklan)? | Menentukan pendapatan dan independensi | Terbuka |
| Q-02 | Siapa pihak dewasa/wali/pembina untuk urusan hukum dan keuangan? | Kontrak, akun pembayaran, PSE | Terbuka |
| Q-03 | Harga dan bentuk AI Guide (langganan vs paket per perjalanan) dan durasi/kuota gratis? | Model pendapatan, biaya | Terbuka |
| Q-04 | Biaya inferensi AI per pengguna? | Unit economics | Terbuka |
| Q-05 | Masalah nyata wisatawan mancanegara dan lansia di Malang? | Belum ada bukti | Terbuka; instrumen wawancara disusun (Panduan v1.0), belum dijalankan |
| Q-06 | Model pasar berbasis wisatawan (TAM/SAM/SOM baru)? | Model lama berbasis penduduk | Terbuka; kerangka usulan di Bagian 14 |
| Q-07 | Stack frontend dengan Laravel? | Koordinasi tim | Terbuka |
| Q-08 | Sumber data pengunjung untuk menentukan prioritas bahasa? | Keputusan bahasa | Terbuka |
| Q-09 | Dasar kontak ke Dinas Pariwisata/Pemkot/Diskominfo? Kapan? | Kemitraan | Terbuka |
| Q-10 | Sumber data batas wilayah kelurahan/kecamatan? | Validasi lokasi | Terbuka |
| Q-11 | Kanal resmi untuk isu sensitif dan kontak darurat? | Keselamatan | Terbuka |
| Q-12 | Peluang pendanaan lain yang memenuhi syarat usia? | MoveNow gugur | Terbuka |
| Q-13 | Ejaan nama UI/UX (Davin)? | Dokumen tim | Terbuka |
| Q-14 | Target tanggal prototype Laravel dan pembagian kerja? | Jadwal | Terbuka |
| Q-15 | Pesaing AI guide dan chatbot wisata? | Belum diriset | Terbuka |
| Q-16 | Kriteria skala usaha untuk harga tenant berjenjang (omzet, cabang, kategori, atau manual)? | Menentukan struktur harga T-04 | Terbuka |
| Q-17 | Apakah UMKM berbayar boleh memengaruhi urutan/rekomendasi AI Guide, atau hanya dapat slot berlabel terpisah? | Konflik dengan prinsip netralitas AI (Bagian 10, 12) | Terbuka |
| Q-18 | Siapa yang menilai pemenang program "UMKM Underrated": tim, voting pengguna, atau gabungan? | Mekanisme kurasi | Terbuka |
| Q-19 | Seberapa sering program "Underrated" diadakan? | Beban operasional dan ekspektasi UMKM | Terbuka |
| Q-20 | Bagaimana memverifikasi data views Instagram agar tidak dimanipulasi? | Integritas program | Terbuka |
| Q-21 | Apa hadiah konkret pemenang "Underrated" (slot gratis sementara di AI Guide, promosi beranda, badge, atau lainnya)? | Nilai program bagi UMKM | Terbuka |
| Q-22 | Siapa pemilik proses kurasi program UMKM di tim 3 orang? | Kapasitas tim | Terbuka |
| Q-23 | Target metrik keberhasilan program "naik level" (berapa UMKM naik ke paket berbayar per periode)? | Mengukur keberhasilan misi UMKM | Terbuka |
| Q-24 | Batas usia "lansia" yang dipakai (60 atau 65)? | UU 13/1998 menetapkan 60 [Fakta-primer, dicek 2026-11-25]; BPS dilaporkan memakai 65 [Fakta-sekunder, belum dicek] | Terbuka; usul 60 |
| Q-25 | Kapan riset penyandang kebutuhan khusus dilanjutkan, dan dengan pendamping serta persetujuan apa? | Ditunda 2026-11-25; data sensitif | Terbuka |
| Q-26 | Nilai rupiah per jam kerja tim untuk menghitung biaya verifikasi per listing? | Dasar H-03 dan unit economics | Terbuka |
| Q-27 | Apakah 2,12 juta wisatawan = orang unik atau kunjungan, dan berapa yang menginap? | Dasar model pasar | Terbuka |
| Q-28 | Imbalan narasumber wawancara (ada atau tidak, bentuk)? | Etika dan bias sampel | Terbuka |

## 19. Status dokumen lain dan next actions
**Aset yang tertinggal dan perlu diperbarui:**
- **Pitch deck (artifact):** masih memakai posisi lama. Perlu diubah: wisatawan sebagai segmen utama, slide AI Guide, nama tim (Fahry, Davin), slide pasar berbasis wisatawan, **hapus MoveNow dari slide penutup**, ganti estimasi biaya (tanpa gaji), **tambahkan model UMKM gratis/berbayar dan program Underrated** jika sudah matang.
- **Prompt PRD Google AI Studio:** perlu direvisi: stack ke Laravel, Klojen sebagai kecamatan uji, AI Guide masuk MVP (sebelumnya non-goal), pelaporan menjadi P1, bahasa ID/EN dengan terjemahan AI, ambang Ruang Laporan 10. Dilakukan bertahap setelah dokumentasi. Fitur T-04/T-09 sengaja **belum** dimasukkan ke MVP (lihat Bagian 9).
- Dokumen proposal (teks) dan ringkasan lama masih menyebut Malang Raya dan pelaporan sebagai pilar setara.

| Aksi | Pemilik | Deadline | Status |
|---|---|---|---|
| Simpan file ini sebagai sumber kebenaran | Hisyam | Segera | Belum |
| Revisi pitch deck sesuai keputusan | Hisyam/Claude | Belum ditetapkan | Belum |
| Revisi prompt PRD (bertahap) | Hisyam/Claude | Belum ditetapkan | Belum |
| Tentukan pihak dewasa untuk urusan hukum | Hisyam | Belum ditetapkan | Belum |
| Wawancara dan observasi sesuai Panduan v1.0 (K1 sampai K5, OB-1 sampai OB-4; sekitar 25 sesi wawancara, Usulan) | Tim | Belum ditetapkan | Panduan dan lembar catat disusun 2026-11-25; belum dijalankan |
| Uji verifikasi 20 sampai 30 listing Klojen (OB-3) | Tim | Belum ditetapkan | Belum |
| Riset meja RM-1 sampai RM-3 (pesaing, definisi data wisatawan, daftar usaha Klojen) | Claude/Hisyam | Belum ditetapkan | Belum |
| Hisyam memutuskan menerima, merevisi, atau menolak usulan Bagian 5 dan mencatatnya di Bagian 4 | Hisyam | Belum ditetapkan | Belum |
| Tetapkan pendamping dewasa untuk wawancara dan urusan hukum (Q-02) | Hisyam | Sebelum wawancara dimulai [Usulan] | Belum |
| Simpan ulang ke project: dokumen v1.2, USER_STORIES.md terbaru, panduan, lembar catat | Hisyam | Segera | Belum |
| Hitung biaya AI dan model pasar wisatawan | Hisyam/Claude | Belum ditetapkan | Belum |
| Riset pesaing AI guide | Claude/Hisyam | Belum ditetapkan | Belum |
| Cari peluang pendanaan yang memenuhi syarat usia | Hisyam/Claude | Belum ditetapkan | Belum |
| Keputusan stack frontend | Fahry/Hisyam | Belum ditetapkan | Belum |
| Prototype Laravel | Hisyam/Fahry/Davin | Belum ditetapkan | Belum |
| Diskusikan dan putuskan Q-16 sampai Q-23 (program UMKM) dengan tim | Tim | Belum ditetapkan | Belum |
| Cek kelayakan teknis mengambil data views Instagram (API resmi vs manual) | Hisyam | Belum ditetapkan | Belum |

## 20. Glossary
- **AI Guide:** pemandu percakapan berbasis AI yang menjawab dari data direktori.
- **RAG:** pengambilan data terverifikasi untuk menjawab pertanyaan AI.
- **SAMBAT Online:** kanal pengaduan digital resmi Pemkot Malang.
- **SP4N-LAPOR!:** kanal pengaduan nasional.
- **PSE:** Penyelenggara Sistem Elektronik (wajib daftar).
- **UU PDP/UU ITE:** UU Pelindungan Data Pribadi / UU Informasi dan Transaksi Elektronik.
- **UMKM:** Usaha Mikro, Kecil, dan Menengah.
- **Ruang Laporan:** wadah laporan bertopik dengan status dan penutupan (ambang pembuatan 10 orang).
- **Firewall (bisnis):** pemisahan pendapatan komersial dari konten laporan sipil.
- **TAM/SAM/SOM:** ukuran pasar total, yang dapat dilayani, dan yang dapat diraih.
- **UMKM Underrated (working title):** program promosi gratis berkala untuk UMKM kecil yang belum populer, dinilai dari metrik seperti views media sosial dan feedback pengunjung.

## 21. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.2 | 2026-11-25 | Usulan segmen pendapatan sementara (pelaku usaha yang melayani wisatawan) di Bagian 5; lansia dipecah menjadi dua subsegmen riset dan penyandang kebutuhan khusus ditunda (Bagian 5, 7, 16); orde besaran titik impas dan kerangka model pasar dua sisi (Bagian 12, 14); risiko baru, Q-24 sampai Q-28, dan aksi baru; label bukti ditambahkan (Bagian 0). Tidak ada keputusan Final yang diubah; semua tambahan berstatus Usulan, Asumsi, atau Hipotesis |
| 1.1 | 2026-11-24 | Menambahkan rencana pendaftaran tenant gratis/berbayar berjenjang (T-04 revisi) dan program promosi "UMKM Underrated" (T-09 baru); prinsip netralitas AI Guide terhadap status bayar (A-09); 8 open question baru (Q-16 sampai Q-23); update risiko, model bisnis, kemitraan, dan next actions terkait |
| 1.0 | 2026-11-24 | Dokumentasi lengkap: wisatawan segmen utama, AI Guide masuk MVP, pelaporan pendukung dan paralel, Laravel + hybrid, tim Fahry dan Davin tanpa gaji, ambang Ruang Laporan 10, MoveNow dicoret (usia), analisis partner, risiko usia dan AI |