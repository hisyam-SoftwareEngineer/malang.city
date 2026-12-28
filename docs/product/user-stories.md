---
project: malang.city
dokumen: User Stories
version: 1.1
status: Diselaraskan dengan cakupan MVP Demo Januari 2027 & dokumen proyek v1.3
last_updated: 2026-11-25
---

# User Stories

Format: `ID | Sebagai [peran], saya ingin [aksi], supaya [tujuan] | Prioritas`

Catatan Prioritas (v1.1):
- **P0 (MVP Demo):** Wajib tersedia dalam prototype Laravel untuk demo Januari 2027.
- **P1 (Pasca-Demo Tahap 1):** Relevan setelah demo selesai dan validasi lapangan terkumpul.
- **P2 (Lanjutan):** Pengembangan fase berikutnya.

Dipilah menjadi tiga kelompok:

1. User story lama yang masih relevan
2. User story baru (mengikuti arah terbaru & hasil evaluasi 2026-11-25)
3. User story yang kurang sesuai arah sekarang atau ditunda, disimpan sebagai pencegah kegagalan (*prevent from failure*)

---

## 1. User story lama yang masih relevan

| ID | User story | Prioritas |
|---|---|---|
| US-01 | Sebagai pengunjung (wisatawan/warga), saya ingin mencari tempat berdasarkan kategori dan kecamatan (awal: Klojen), supaya menemukan tempat yang relevan dengan cepat | P0 (MVP Demo) |
| US-02 | Sebagai pengunjung, saya ingin melihat status verifikasi dan tanggal terakhir diverifikasi pada sebuah listing, supaya saya tahu datanya masih akurat | P0 (MVP Demo) |
| US-03 | Sebagai pengunjung, saya ingin memfilter tempat (buka sekarang, halal, kenyamanan fisik lansia, parkir), supaya hasil sesuai kebutuhan saya | P0 (MVP Demo) |
| US-04 | Sebagai pemilik usaha, saya ingin mengklaim atau memperbarui listing saya dengan bukti kepemilikan, supaya informasi usaha saya akurat dan terlihat | P0 (dasar) / P1 (penuh) |
| US-05 | Sebagai warga, saya ingin melaporkan masalah kota dengan foto dan lokasi, supaya masalah tercatat dan bisa ditindaklanjuti | P1 (Dibekukan s/d pasca-demo) |
| US-06 | Sebagai pelapor, saya ingin melacak status laporan saya hingga selesai, supaya saya tahu perkembangannya | P1 (Dibekukan s/d pasca-demo) |
| US-07 | Sebagai pelapor, saya ingin melapor secara anonim, supaya saya merasa aman melapor | P1 (Dibekukan s/d pasca-demo) |
| US-08 | Sebagai moderator, saya ingin memverifikasi laporan sebelum tampil publik, supaya konten yang terbit sudah tersaring | P1 (Dibekukan s/d pasca-demo) |
| US-09 | Sebagai pengguna, saya ingin menekan "Saya juga mengalami" pada laporan yang mirip, supaya tidak terjadi duplikasi laporan | P1 (Dibekukan s/d pasca-demo) |
| US-10 | Sebagai warga, saya ingin membuat Ruang baru jika topik laporan saya belum punya wadah, dengan dukungan minimal 10 orang, supaya isu saya punya tempat yang jelas | P1 (Dibekukan s/d pasca-demo) |
| US-11 | Sebagai admin, saya ingin melihat log audit setiap perubahan status, supaya ada jejak yang bisa dipertanggungjawabkan | P0 (MVP Demo) |
| US-12 | Sebagai pelapor dengan isu sensitif (kekerasan, pelecehan), saya ingin diarahkan ke kanal resmi tanpa dipublikasikan, supaya privasi dan keselamatan saya terjaga | P1 (Saat modul laporan aktif) |
| US-13 | Sebagai pengguna, saya ingin mengganti bahasa antarmuka antara Indonesia dan Inggris, supaya saya nyaman menggunakannya | P0 (MVP Demo) |

---

## 2. User story baru (mengikuti arah terbaru & evaluasi 2026-11-25)

### Wisatawan dan AI Guide

| ID | User story | Prioritas |
|---|---|---|
| US-14 | Sebagai wisatawan mancanegara, saya ingin bertanya ke AI Guide dalam bahasa Inggris/bahasa saya tentang tempat dan rute di Malang, supaya saya tidak bergantung pada kemampuan bahasa Indonesia saya | P0 (MVP Demo) |
| US-15 | Sebagai wisatawan lansia atau pengguna non-teknis, saya ingin antarmuka dengan huruf besar (Mode Sederhana) dan langkah yang sangat singkat, supaya saya tidak kebingungan memakai aplikasi | P0 (MVP Demo) |
| US-16 | Sebagai wisatawan, saya ingin mengobrol dengan AI Guide seperti bertanya ke orang lokal, supaya saya mendapat rekomendasi yang terasa personal | P0 (MVP Demo) |
| US-17 | Sebagai wisatawan, saya ingin AI Guide menjawab hanya berdasarkan data yang terverifikasi dan menunjukkan sumber serta tanggal ceknya, supaya saya tidak disesatkan informasi yang salah | P0 (MVP Demo) |
| US-18 | Sebagai wisatawan dengan kebutuhan khusus atau pendampingnya, saya ingin melihat info kondisi fisik suatu tempat (tangga, kursi, toilet, parkir), supaya saya bisa merencanakan kunjungan dengan aman | P0 (info dasar lansia) / P1 (lanjutan) |
| US-19 | Sebagai wisatawan di fase awal, saya ingin memakai AI Guide secara gratis dalam batas kuota yang wajar tanpa hambatan pembayaran, supaya saya langsung merasakan manfaatnya | P0 (MVP Demo — Usulan) |
| US-20 | Sebagai wisatawan yang akan pergi dalam beberapa hari (jika paket berbayar diaktifkan di fase lanjut), saya ingin membeli paket AI Guide per durasi perjalanan, supaya saya tidak membayar langganan bulanan | P2 (Pasca-demo) |
| US-21 | Sebagai wisatawan, saya ingin AI Guide menerjemahkan konten lokal (berbahasa Indonesia) ke bahasa saya dengan cepat (ter-cache), supaya saya tetap mendapat informasi akurat | P0 (MVP Demo) |
| US-22 | Sebagai tim produk, saya ingin melihat data asal/bahasa pengunjung serta pertanyaan yang tidak terjawab AI, supaya saya tahu bahasa dan data tempat mana yang harus diprioritaskan | P0 (MVP Demo) |

> **Catatan D2 2026-12-05 (US-19; teks asli story tidak diubah):** D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) MENIMPA asumsi "tanpa hambatan" akses langsung pada US-19 — AI Guide HANYA untuk pengguna SUDAH LOGIN, kuota ketat per akun `user_ref`; tidak ada akses anonim/tamu. "Gratis dalam batas kuota wajar" tetap berlaku untuk akun login. Friksi login = risiko terukur Q-59 (KRITIS, uji K2/K3/K5).

### UMKM, Perantara (B2B), dan model bisnis

| ID | User story | Prioritas |
|---|---|---|
| US-23 | Sebagai pelaku UMKM wisata, saya ingin tempat usaha saya tampil akurat dan relevan di AI Guide kepada wisatawan yang sesuai, supaya saya mendapat pelanggan baru tanpa merusak kepercayaan pengguna | P1 |
| US-24 | Sebagai pelaku UMKM, saya ingin melihat statistik berapa kali usaha saya dilihat dan diklik, supaya saya tahu nilai nyata yang saya dapat dari platform | P1 |
| US-25 | Sebagai sponsor atau pebisnis, saya ingin memasang iklan berlabel jelas kepada wisatawan di platform, supaya saya mendapat eksposur tanpa merusak kepercayaan pengguna | P2 |
| US-26 | Sebagai instansi pemerintah, saya ingin menerima data pengunjung yang teragregasi dan anonim, supaya saya punya bahan evaluasi pariwisata tanpa melanggar privasi individu | P2 |
| **US-48** | **Sebagai pengelola penginapan/homestay atau agen wisata (perantara), saya ingin menyediakan tautan atau kode QR malang.city untuk tamu saya, supaya pertanyaan tamu yang berulang tentang tempat terverifikasi di Malang terjawab otomatis** | **P1 (Usulan 2026-11-25)** |

> **Catatan D2 2026-12-05 (US-48; teks asli story tidak diubah):** D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) mengubah alur kanal QR Digital Concierge (T-10/K5): **tamu memindai QR lalu diminta login** (Google; AI Guide hanya untuk pengguna SUDAH LOGIN). Friksi bagi tamu hotel/lansia menjadi risiko terukur berprioritas KRITIS (Q-59, uji K2/K3/K5); pisahkan pencatatan friksi login dari minat perantara saat wawancara K5-08.

### Pelaporan (pendukung — dibekukan sementara s/d pasca-demo Januari 2027)

| ID | User story | Prioritas |
|---|---|---|
| US-27 | Sebagai warga, saya ingin melapor lewat WhatsApp tanpa harus mengunduh aplikasi, supaya saya tetap bisa melapor dengan cara yang sudah saya kenal | P1 (Dibekukan s/d pasca-demo) |
| US-28 | Sebagai tim produk, saya ingin modul pelaporan dipisahkan sepenuhnya dari modul wisata/AI, supaya pembangunan MVP Demo Januari tidak terganggu | P0 (arsitektur modular) |

### Pendamping lansia dan transparansi rekomendasi (Usulan, menunggu hasil wawancara)

| ID | User story | Prioritas |
|---|---|---|
| US-43 | Sebagai pendamping lansia, saya ingin bertanya ke AI Guide atas nama lansia yang saya dampingi dan menerima jawaban ringkas yang mudah diteruskan, supaya perencanaan dan pendampingan di lokasi lebih mudah | P1 (Usulan; menunggu H-06, wawancara K2) |
| US-44 | Sebagai pendamping lansia, saya ingin melihat info kenyamanan fisik dasar sebuah tempat sebelum berangkat (tangga/lantai, tempat duduk, toilet, jarak jalan dari parkir atau drop-off, tanggal pengecekan), supaya saya bisa memilih tempat yang sesuai | P0 (MVP Demo — Usulan; menunggu H-08) |
| US-45 | Sebagai lansia yang bepergian tanpa pendamping, saya ingin AI Guide mengatakan dengan jelas bila datanya tidak ada dan ke mana harus bertanya langsung, supaya saya tidak mengira info yang kosong berarti aman | P0 (fallback AI) / P1 (alur lanjut) |
| US-46 | Sebagai pelaku usaha, saya ingin tahu dengan jelas apa yang saya bayar dan apa yang tidak dijanjikan (misalnya jumlah pengunjung), supaya saya tidak merasa dirugikan | P1 (Usulan; terkait T-04) |
| US-47 | Sebagai wisatawan, saya ingin dapat membedakan rekomendasi organik dari slot berlabel yang berbayar, supaya saya tahu mana yang dipengaruhi pembayaran | P0 (Prinsip desain — Usulan) |

---

## 3. User story yang kurang sesuai arah sekarang, disimpan sebagai pencegah kegagalan (*prevent from failure*)

### (a) Fitur lama, turun prioritas tapi jangan dihapus total

| ID | User story | Kenapa disimpan |
|---|---|---|
| US-29 | Sebagai mahasiswa/pendatang, saya ingin mencari kos dan kuliner murah di platform ini | Prioritas turun karena wisatawan jadi fokus, tapi mahasiswa tetap pengguna sekitar kampus; jangan ditutup aksesnya |
| US-30 | Sebagai warga, saya ingin mendorong eskalasi laporan yang macet ke DPRD atau Ombudsman | Butuh basis data dan kepercayaan dulu; simpan sebagai fase lanjut pasca-demo, bukan dihapus |
| US-31 | Sebagai peneliti, saya ingin mengakses data terbuka (CSV/API) laporan kota | Bisa jadi nilai jual B2G nanti; jangan tutup kemungkinan struktur datanya dari awal |

### (b) Skenario kegagalan yang harus dicegah (negative/failure-mode stories)

| ID | User story (dalam bentuk pencegahan) | Risiko yang dicegah |
|---|---|---|
| US-32 | Sebagai wisatawan lansia, saya **tidak ingin** menerima jawaban AI yang salah tentang jam buka atau rute, sehingga saya tersesat atau kecewa | AI mengarang jawaban (hallucination); mitigasi: RAG ketat hanya dari data terverifikasi, fallback "tidak tahu" |
| US-33 | Sebagai pengguna gratis, saya **tidak ingin** tiba-tiba kehabisan kuota AI Guide di tengah jalan tanpa peringatan yang jelas | Pengalaman buruk yang merusak kepercayaan |
| US-34 | Sebagai operator platform, saya **tidak ingin** biaya/kuota inferensi AI di akun Biru Kreatif jebol akibat *spam* atau tidak adanya *caching* terjemahan | Risiko kehabisan kuota API saat demo/uji coba; mitigasi: *rate limit* & *cache* terjemahan |
| US-35 | Sebagai wisatawan dengan data kenyamanan/aksesibilitas, saya **tidak ingin** data pribadi saya dipakai tanpa persetujuan jelas atau bocor ke pihak lain | Pelanggaran UU PDP dan kepercayaan pengguna rentan |
| US-36 | Sebagai pengguna maupun penguji demo Januari, saya **tidak ingin** melihat data uji/dummy tercampur dengan data asli di direktori | Pelajaran dari batu.city: data placeholder bocor ke produksi/demo |
| US-37 | Sebagai warga, saya **tidak ingin** laporan sensitif saya (kekerasan, pelecehan) malah tampil publik | Risiko keselamatan dan privasi (saat modul laporan aktif) |
| US-38 | Sebagai pemilik Ruang Laporan, saya **tidak ingin** bisa membelokkan atau menyembunyikan laporan yang tidak saya sukai | Penyalahgunaan kuasa pemilik ruang (saat modul laporan aktif) |
| US-39 | Sebagai tenant berbayar, saya **tidak ingin** bisa menghapus ulasan atau laporan buruk tentang usaha saya | Pelanggaran prinsip firewall; merusak kredibilitas platform |
| US-40 | Sebagai pengguna non-teknis (lansia, gagap teknologi), saya **tidak ingin** terjebak alur yang rumit saat mencoba bertanya ke AI | Churn pengguna rentan yang justru jadi target utama |
| US-41 | Sebagai pendiri yang masih di bawah umur, saya **tidak ingin** menandatangani kontrak, memakai fasilitas magang tanpa kejelasan batas, atau membuka akun pembayaran sendirian tanpa pendampingan dewasa | Risiko hukum pribadi dan sengketa proyek (`Q-02`, `Q-29`) |
| US-42 | Sebagai tim produk, saya **tidak ingin** meluncurkan fitur Ruang Laporan yang akhirnya ramai dibuat lalu ditinggalkan ("kuburan ruang") | Merusak kepercayaan (saat modul laporan aktif) |
| **US-49** | **Sebagai tim inti 3 orang menjelang demo Januari, saya tidak ingin pekerjaan terhambat karena menunggu anggota non-aktif atau karena kode hasil AI coding yang tidak teruji** | **Kegagalan tenggat demo Januari; mitigasi: aturan *opt-in* 48 jam tim & pengujian manual modul RAG** |

> **Catatan D2 2026-12-05 (US-40; teks asli story tidak diubah):** D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) menambah satu langkah pada alur US-40 — pengguna non-teknis/lansia harus **login lebih dulu** (Google) sebelum bisa bertanya ke AI (SUDAH LOGIN wajib; tanpa akses anonim/tamu). Risiko "terjebak alur rumit" kini terukur dan berprioritas **KRITIS** (Q-59, uji K2/K3/K5; ambang tinjau: > separuh peserta uji gagal "masuk lalu bertanya satu hal").

### Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| **1.1** | **2026-11-25** | Menyelaraskan prioritas `P0 (MVP Demo)` dengan target Demo Januari 2027; menandai user story pelaporan warga (`US-05` s/d `US-10`, `US-27`) sebagai dibekukan sementara hingga pasca-demo; menyesuaikan `US-19` menjadi AI Guide gratis berkuota di fase awal dan memindahkan paket perjalanan `US-20` ke `P2`; menambahkan `US-48` (*Digital Concierge* perantara B2B) dan `US-49` (pencegahan risiko keterlambatan demo & utang teknis AI coding). |
| 1.0 | 2026-11-24 | Daftar user stories awal (relevan lama, baru wisata/AI/UMKM, dan *prevent from failure*). |