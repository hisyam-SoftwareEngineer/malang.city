Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S7.
Induk: Pelaporan warga | Kode: R | Keluaran: catalog/S7-pelaporan.md
Versi prompt: v0.2 (2026-11-26) = P-10 (KATALOG_STANDAR v0.2); ditempel 2026-12-05 (sesi agen, atas delegasi pemilik; menunggu ratifikasi Hisyam). Status: Usulan.
Status: DIBEKUKAN sampai pasca-demo Januari 2027 [Usulan, dok. v1.3 §5 dan §9; katalog v1.1 A4]. Konflik (K-9): decision log Bagian 4 (Final) memuat "dibangun paralel"; laporkan di Langkah A, jangan menimpa Final. Tidak ada endpoint R0.

Sumber: dokumentasi_proyek_malang_city_v1_3.md Bagian 8E, 9, 12, 17; docs\product\katalog-fitur.md §A4 (R-09..14); docs\product\user-stories.md US-05 sampai 09, 12, 27, 28, 30, 31, 37.
Prasyarat: S2, S3.
Rilis: R-01 sampai R-05 = R1 (Pasca-demo, dok. v1.3 §8E); R-10, R-11 R1; R-09 R1 setelah WA API (K-1); R-06 sampai R-08 R2 ke atas; R-12 sampai R-14 R2 ke atas. Pemetaan R0-kondisional (klasifikasi lama Bagian 9) dicabut.
T2: tidak ada. Ganti dengan bagian "Invarian arsitektur R0": aturan yang harus dijaga saat R0 dibangun agar pelaporan nanti tidak memerlukan migrasi mahal [Usulan]: (1) modul terpisah tanpa dependensi data langsung ke wisata/AI (US-28, P0); (2) memakai ulang users, peran, dan audit_logs tanpa kolom khusus laporan; (3) stempel waktu status, kategori, dan wilayah (selaras S11); (4) PII pelapor terpisah dari isi laporan; anonim harus sungguh anonim; (5) tidak ada tabel atau rute laporan di lingkungan demo.
Cek wajib (daftar periksa saat pembekuan dicabut; di R0 hanya yang memengaruhi invarian di atas): moderasi sebelum tampil, deteksi kategori sensitif (US-37; kanal resmi Q-11), penyamaran wajah/plat (R-11, UU PDP), anonim vs anti-penyalahgunaan dan deteksi akun ganda (catat ketegangannya), anti-spam dan hoaks, risiko UU ITE (pencemaran nama baik), mesin status R-02 (siapa boleh mengubah, bukti, audit), deteksi duplikat (radius geografis), peta publik hanya laporan terverifikasi (batas wilayah Q-10), banding moderasi, retensi laporan, hak pelapor menarik/menghapus laporan, peristiwa notifikasi untuk S10.
Pemblokir: keputusan pembekuan (Bagian 4); Q-11, Q-10; ahli hukum UU ITE/PDP (sulit dibalik); kapasitas tim 3 orang.
Temuan terkait: K-1 (R-09), K-2, K-9. Risiko Bag. 17: hoaks/UU ITE, kapasitas, persepsi alat politik. Catatan: modul terpisah dari wisata/AI (US-28), tanpa dependensi data langsung.
