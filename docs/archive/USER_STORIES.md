# User Stories

Format: `ID | Sebagai [peran], saya ingin [aksi], supaya [tujuan] | Prioritas`

Dipilah menjadi tiga kelompok:

1. User story lama yang masih relevan
2. User story baru (mengikuti arah terbaru)
3. User story yang kurang sesuai arah sekarang, disimpan sebagai pencegah kegagalan (*prevent from failure*)

---

## 1. User story lama yang masih relevan

Dari katalog F-01 sampai F-38 sebelumnya, ini yang tetap berlaku setelah pivot ke wisata dan AI.

| ID | User story | Prioritas |
|---|---|---|
| US-01 | Sebagai pengunjung (wisatawan/warga), saya ingin mencari tempat berdasarkan kategori dan kecamatan, supaya menemukan tempat yang relevan dengan cepat | P0 |
| US-02 | Sebagai pengunjung, saya ingin melihat status verifikasi dan tanggal terakhir diverifikasi pada sebuah listing, supaya saya tahu datanya masih akurat | P0 |
| US-03 | Sebagai pengunjung, saya ingin memfilter tempat (buka sekarang, halal, akses disabilitas, parkir), supaya hasil sesuai kebutuhan saya | P0 |
| US-04 | Sebagai pemilik usaha, saya ingin mengklaim dan mengelola listing saya dengan bukti kepemilikan, supaya informasi usaha saya akurat dan terlihat | P0 |
| US-05 | Sebagai warga, saya ingin melaporkan masalah kota dengan foto dan lokasi, supaya masalah tercatat dan bisa ditindaklanjuti | P1 |
| US-06 | Sebagai pelapor, saya ingin melacak status laporan saya hingga selesai, supaya saya tahu perkembangannya | P1 |
| US-07 | Sebagai pelapor, saya ingin melapor secara anonim, supaya saya merasa aman melapor | P1 |
| US-08 | Sebagai moderator, saya ingin memverifikasi laporan sebelum tampil publik, supaya konten yang terbit sudah tersaring | P1 |
| US-09 | Sebagai pengguna, saya ingin menekan "Saya juga mengalami" pada laporan yang mirip, supaya tidak terjadi duplikasi laporan | P1 |
| US-10 | Sebagai warga, saya ingin membuat Ruang baru jika topik laporan saya belum punya wadah, dengan dukungan minimal 10 orang, supaya isu saya punya tempat yang jelas | P1 |
| US-11 | Sebagai admin, saya ingin melihat log audit setiap perubahan status, supaya ada jejak yang bisa dipertanggungjawabkan | P0 |
| US-12 | Sebagai pelapor dengan isu sensitif (kekerasan, pelecehan), saya ingin diarahkan ke kanal resmi tanpa dipublikasikan, supaya privasi dan keselamatan saya terjaga | P0 |
| US-13 | Sebagai pengguna, saya ingin mengganti bahasa antarmuka antara Indonesia dan Inggris, supaya saya nyaman menggunakannya | P0 |

---

## 2. User story baru (mengikuti arah terbaru)

### Wisatawan dan AI Guide

| ID | User story | Prioritas |
|---|---|---|
| US-14 | Sebagai wisatawan mancanegara, saya ingin bertanya ke AI Guide dalam bahasa saya tentang tempat dan rute, supaya saya tidak bergantung pada kemampuan bahasa Indonesia saya | P0 |
| US-15 | Sebagai wisatawan lansia atau gagap teknologi, saya ingin antarmuka dengan huruf besar dan langkah yang sangat sederhana, supaya saya tidak kebingungan memakai aplikasi | P0 |
| US-16 | Sebagai wisatawan, saya ingin mengobrol dengan AI Guide seperti bertanya ke orang lokal, supaya saya mendapat rekomendasi yang terasa personal | P0 |
| US-17 | Sebagai wisatawan, saya ingin AI Guide menjawab hanya berdasarkan data yang terverifikasi dan menunjukkan sumbernya, supaya saya tidak disesatkan informasi yang salah | P0 |
| US-18 | Sebagai wisatawan dengan kebutuhan khusus, saya ingin melihat info aksesibilitas suatu tempat (akses kursi roda, toilet, dsb), supaya saya bisa merencanakan kunjungan dengan aman | P0 |
| US-19 | Sebagai wisatawan, saya ingin mencoba AI Guide gratis dalam masa atau kuota tertentu sebelum berlangganan, supaya saya yakin fitur ini bermanfaat sebelum membayar | P1 |
| US-20 | Sebagai wisatawan yang akan pergi dalam beberapa hari, saya ingin membeli paket AI Guide per durasi perjalanan (bukan langganan bulanan), supaya saya tidak membayar untuk waktu yang tidak saya pakai | P1 |
| US-21 | Sebagai wisatawan, saya ingin AI Guide menerjemahkan konten lokal (berbahasa Indonesia) ke bahasa saya, supaya saya tetap mendapat informasi walau belum tersedia dalam bahasa saya | P1 |
| US-22 | Sebagai tim produk, saya ingin melihat data asal/bahasa pengunjung, supaya saya tahu bahasa mana yang perlu diprioritaskan berikutnya | P1 |

### UMKM dan model bisnis

| ID | User story | Prioritas |
|---|---|---|
| US-23 | Sebagai pelaku UMKM, saya ingin tempat usaha saya direkomendasikan oleh AI Guide kepada wisatawan yang relevan, supaya saya mendapat pelanggan baru | P1 |
| US-24 | Sebagai pelaku UMKM, saya ingin melihat statistik berapa kali usaha saya direkomendasikan AI Guide dan diklik, supaya saya tahu nilai yang saya dapat dari platform | P1 |
| US-25 | Sebagai sponsor atau pebisnis, saya ingin memasang iklan berlabel jelas kepada wisatawan di platform, supaya saya mendapat eksposur tanpa merusak kepercayaan pengguna | P2 |
| US-26 | Sebagai instansi pemerintah, saya ingin menerima data pengunjung yang teragregasi dan anonim, supaya saya punya bahan evaluasi pariwisata tanpa melanggar privasi individu | P2 |

### Pelaporan (pendukung, dibangun paralel)

| ID | User story | Prioritas |
|---|---|---|
| US-27 | Sebagai warga, saya ingin melapor lewat WhatsApp tanpa harus mengunduh aplikasi, supaya saya tetap bisa melapor dengan cara yang sudah saya kenal | P1 |
| US-28 | Sebagai tim produk, saya ingin modul pelaporan dibangun terpisah dari modul wisata/AI, supaya pengembangan keduanya bisa berjalan paralel tanpa saling menghambat | P1 |

### Pendamping lansia dan transparansi rekomendasi (tambahan 2026-11-25, **Usulan**, menunggu hasil wawancara)

| ID | User story | Prioritas |
|---|---|---|
| US-43 | Sebagai pendamping lansia, saya ingin bertanya ke AI Guide atas nama lansia yang saya dampingi dan menerima jawaban yang mudah diteruskan kepada mereka, supaya perencanaan dan pendampingan di lokasi lebih mudah | P1 (Usulan; menunggu H-06, wawancara K2) |
| US-44 | Sebagai pendamping lansia, saya ingin melihat info kenyamanan dasar sebuah tempat sebelum berangkat (tangga/lantai, tempat duduk, toilet, jarak jalan dari parkir atau drop-off, tanggal pengecekan), supaya saya bisa memilih tempat yang sesuai | P1 (Usulan; menunggu H-08) |
| US-45 | Sebagai lansia yang bepergian tanpa pendamping, saya ingin AI Guide mengatakan dengan jelas bila datanya tidak ada dan ke mana harus bertanya langsung, supaya saya tidak mengira info yang kosong berarti aman | P1 (Usulan; menunggu H-07, wawancara K3) |
| US-46 | Sebagai pelaku usaha, saya ingin tahu dengan jelas apa yang saya bayar dan apa yang tidak dijanjikan (misalnya jumlah pengunjung), supaya saya tidak merasa dirugikan | P1 (Usulan; terkait T-04) |
| US-47 | Sebagai wisatawan, saya ingin dapat membedakan rekomendasi biasa dari slot berlabel yang berbayar, supaya saya tahu mana yang dipengaruhi pembayaran | P0 (Usulan; terkait A-09 dan Q-17) |

---

## 3. User story yang kurang sesuai arah sekarang, disimpan sebagai pencegah kegagalan (*prevent from failure*)

Dua jenis di sini: (a) fitur lama yang turun prioritas karena pivot, disimpan sebagai jaring pengaman; (b) skenario kegagalan yang harus dicegah sejak desain, ditulis sebagai user story negatif.

### (a) Fitur lama, turun prioritas tapi jangan dihapus total

| ID | User story | Kenapa disimpan |
|---|---|---|
| US-29 | Sebagai mahasiswa/pendatang, saya ingin mencari kos dan kuliner murah di platform ini | Prioritas turun karena wisatawan jadi fokus, tapi mahasiswa tetap pengguna sekitar kampus; jangan ditutup aksesnya |
| US-30 | Sebagai warga, saya ingin mendorong eskalasi laporan yang macet ke DPRD atau Ombudsman | Butuh basis data dan kepercayaan dulu; simpan sebagai fase lanjut, bukan dihapus |
| US-31 | Sebagai peneliti, saya ingin mengakses data terbuka (CSV/API) laporan kota | Bisa jadi nilai jual B2G nanti; jangan tutup kemungkinan struktur datanya dari awal |

### (b) Skenario kegagalan yang harus dicegah (negative/failure-mode stories)

| ID | User story (dalam bentuk pencegahan) | Risiko yang dicegah |
|---|---|---|
| US-32 | Sebagai wisatawan lansia, saya **tidak ingin** menerima jawaban AI yang salah tentang jam buka atau rute, sehingga saya tersesat atau kecewa | AI mengarang jawaban (hallucination); mitigasi: jawaban hanya dari data terverifikasi, fallback "tidak tahu" |
| US-33 | Sebagai pengguna gratis, saya **tidak ingin** tiba-tiba kehabisan kuota AI Guide di tengah jalan tanpa peringatan | Pengalaman buruk yang merusak kepercayaan sebelum konversi ke berbayar |
| US-34 | Sebagai operator platform, saya **tidak ingin** biaya inferensi AI membengkak tanpa kendali saat masa gratis diserbu pengguna | Risiko keuangan; mitigasi: batas kuota dan pemantauan biaya real-time |
| US-35 | Sebagai wisatawan dengan data aksesibilitas (disabilitas, kondisi kesehatan), saya **tidak ingin** data saya dipakai tanpa persetujuan jelas atau bocor ke pihak lain | Pelanggaran UU PDP dan kepercayaan pengguna rentan |
| US-36 | Sebagai pengguna, saya **tidak ingin** melihat data uji/dummy tercampur dengan data asli di direktori | Pelajaran dari batu.city: data placeholder bocor ke produksi |
| US-37 | Sebagai warga, saya **tidak ingin** laporan sensitif saya (kekerasan, pelecehan) malah tampil publik | Risiko keselamatan dan privasi; mitigasi: deteksi kategori sensitif sebelum publikasi |
| US-38 | Sebagai pemilik Ruang Laporan, saya **tidak ingin** bisa membelokkan atau menyembunyikan laporan yang tidak saya sukai | Penyalahgunaan kuasa pemilik ruang; mitigasi: moderator platform tetap berwenang |
| US-39 | Sebagai tenant berbayar, saya **tidak ingin** bisa menghapus ulasan atau laporan buruk tentang usaha saya | Pelanggaran prinsip firewall; merusak kredibilitas platform |
| US-40 | Sebagai pengguna non-teknis (lansia, gagap teknologi), saya **tidak ingin** terjebak alur yang rumit saat mencoba melapor atau bertanya ke AI | Churn pengguna rentan yang justru jadi target utama |
| US-41 | Sebagai pendiri yang masih di bawah umur, saya **tidak ingin** menandatangani kontrak atau membuka akun pembayaran sendirian tanpa pendampingan dewasa | Risiko hukum pribadi dan proyek |
| US-42 | Sebagai tim produk, saya **tidak ingin** meluncurkan fitur Ruang Laporan yang akhirnya ramai dibuat lalu ditinggalkan ("kuburan ruang") | Merusak kepercayaan; mitigasi: ambang 10 pendukung, masa percobaan, pengarsipan otomatis |

---

## Catatan konsistensi

- US-10 (ambang 10 orang) sudah sesuai keputusan terbaru.
- US-29 sengaja diturunkan prioritasnya, bukan dihapus, karena kebutuhan mahasiswa/pendatang tumpang tindih secara geografis dengan wisatawan domestik di Kota Malang.
- Tambahan 2026-11-25 (Usulan): US-15, US-18, dan US-40 ditulis seolah lansia atau penyandang kebutuhan khusus mengoperasikan aplikasi sendiri. Sampai wawancara K2 dan K3 selesai, belum jelas siapa pengguna sebenarnya (lansia, pendamping, atau keduanya). US-43 sampai US-45 ditambahkan untuk menutup celah itu; US-15 tetap berlaku untuk lansia tanpa pendamping.
- Penyandang kebutuhan khusus ditunda dari riset tahap ini (2026-11-25); bagian US-18 yang menyebut akses kursi roda tidak diubah, tetapi belum diuji.
