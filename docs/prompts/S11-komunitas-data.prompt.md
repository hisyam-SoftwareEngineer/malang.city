Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S11.
Induk: Komunitas (K) dan transparansi/data (G) | Keluaran: catalog/S11-komunitas-data.md
Status: Usulan. Versi prompt: rekonstruksi 2026-12-05 (lihat blok di bawah).

> **Rekonstruksi 2026-12-05**
> - Metode: berkas asli terserang kerusakan karakter sistematis (d→o, f→i); didekode per frasa memakai konteks, lalu token faktual divalidasi ke dokumentasi_proyek_malang_city_v1_3.md (Bagian 8E R-07/R-08, 12, 13, 17) dan docs\product\katalog-fitur.md (§A6 K-01..K-05, §A7 G-01..G-04).
> - Sumber: pola prompt sehat prompts\S2, S4, S5, S7, S10; deskripsi tahap di .agents\tasks\docs-investigation-report.md §(g) (S11 = G-01..04 + "kesiapan data" sejak R0).
> - Dibangun ulang: baris versi/status; rujukan berkas disesuaikan struktur folder baru; baris STATUS "tidak ada endpoint R0" dan ketergantungan pada S7/S8 yang DIBEKUKAN ditulis eksplisit. Seluruh klausul substansi pulih dari dekode bersih; tidak ada klausul yang dikarang.

STATUS: tidak ada endpoint R0 (komunitas/transparansi data tidak masuk MVP demo Januari 2027). Prasyarat S7 dan S8 saat ini DIBEKUKAN sampai pasca-demo — tahap hanya menghasilkan invarian "kesiapan data", bukan spec endpoint.

Sumber: docs\product\katalog-fitur.md §A6, §A7; dokumentasi_proyek_malang_city_v1_3.md Bagian 8E (R-07, R-08), 12, 13, 17; docs\product\user-stories.md US-30, US-31.
Prasyarat: S7, S8.
Rilis: R3 atau Belum dijadwalkan.
T2: tidak ada. Ganti dengan "Kesiapan data": data apa yang harus dikumpulkan sejak R0 (stempel waktu status, kategori, wilayah) agar G-01..G-04 mungkin dibangun tanpa migrasi mahal.
Cek wajib: verifikasi komunitas (AK-04), metodologi terbuka dan perlakuan setara antar wilayah, pengaburan lokasi (G-04), lisensi data terbuka, hak jawab instansi, risiko persepsi sebagai alat politik, manajemen kasus (K-02) dan privasi pelapor.
Pemblokir: Q-01 (hubungan dengan pemerintah); keputusan lisensi data (sulit dibalik, tinjau ahli).
