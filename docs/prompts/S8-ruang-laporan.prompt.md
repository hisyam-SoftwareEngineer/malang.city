Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S8.
Induk: Ruang Laporan | Kode: RM (+R-06) | Keluaran: catalog/S8-ruang-laporan.md
Status: Usulan. Versi prompt: rekonstruksi 2026-12-05 (lihat blok di bawah).

> **Rekonstruksi 2026-12-05**
> - Metode: berkas asli terserang kerusakan karakter sistematis (d→o, f→i); didekode per frasa memakai konteks, lalu token faktual divalidasi ke dokumentasi_proyek_malang_city_v1_3.md (Bagian 8E R-06, ambang 10 orang Final) dan docs\product\katalog-fitur.md §A5 (RM-01..RM-09, "ambang pembuatan: 10 orang, Final — dibekukan sementara s/d pasca-demo [Usulan]").
> - Sumber: pola prompt sehat prompts\S2, S4, S5, S7, S10; deskripsi tahap di .agents\tasks\docs-investigation-report.md §(g) (S8 = invarian arsitektur R0; ambang 10 orang Final).
> - Dibangun ulang: baris versi/status; rujukan berkas disesuaikan struktur folder baru; blok STATUS DIBEKUKAN ditulis eksplisit (mengikuti pola prompt S7). Seluruh klausul substansi pulih dari dekode bersih; tidak ada klausul yang dikarang.

STATUS: DIBEKUKAN sampai pasca-demo Januari 2027 [Usulan, dok. v1.3 §5 dan §9; katalog v1.1 A5]. Tidak ada endpoint R0. Konflik (K-9): decision log Bagian 4 (Final) memuat "dibangun paralel"; laporkan di Langkah A, jangan menimpa Final.

Sumber: docs\product\katalog-fitur.md §A5; dokumentasi_proyek_malang_city_v1_3.md Bagian 8E (R-06), 9, 17; docs\product\user-stories.md US-10, US-38, US-42.
Prasyarat: S7.
Rilis: R2 ke atas (di luar MVP). Fitur anak mengikuti rilis induk (K-3).
T2: tidak ada. Ganti dengan bagian "Invarian arsitektur R0": model data dan aturan di R-01..R-06 yang tidak boleh terkunci agar Ruang Laporan nanti tidak memerlukan migrasi mahal (mis. entitas "ruang", peran, kategori).
Cek wajib: definisi operasional "10 orang" (Final; ambang) yaitu akun unik terverifikasi atau bukan, pendukung vs anggota, perlindungan terhadap akun ganda; masa percobaan 30 sampai 60 hari [Asumsi]; gabung, pisah, arsip; topik terlarang (SARA, politik praktis, doxxing, tuduhan tanpa bukti); batas ruang per akun; pergantian pemilik; pemilik tidak bisa menyembunyikan laporan (US-38); audit log; kapasitas moderator.
Pemblokir: definisi "10 orang"; kapasitas moderasi; keputusan rilis.
Risiko Bagian 17: kuburan Ruang Laporan, persepsi alat politik.
