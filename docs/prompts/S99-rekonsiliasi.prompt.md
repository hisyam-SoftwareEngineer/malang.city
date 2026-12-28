Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S99.
Tugas: rekonsiliasi lintas katalog. Status: Usulan. Versi prompt: rekonstruksi 2026-12-05 (lihat blok di bawah).

> **Rekonstruksi 2026-12-05**
> - Metode: berkas asli terserang kerusakan karakter sistematis (d→o, f→i); didekode per frasa memakai konteks, lalu token faktual divalidasi ke KATALOG_STANDAR.md (§5 kolom registry, §8 lint) dan dokumentasi_proyek_malang_city_v1_3.md (Bagian 4, 8, 9, 18, 21).
> - Sumber: pola prompt sehat prompts\S2, S4, S5, S7, S10; deskripsi tahap di .agents\tasks\docs-investigation-report.md §(c) (S99 = rekonsiliasi registry, REGISTRY.md, peta rilis).
> - Dibangun ulang: baris versi/status; nama berkas keluaran tidak-baku hasil korupsi ("SSER_STORIES.mo") dipetakan ke docs\product\user-stories.md; rujukan berkas disesuaikan struktur folder baru. Butir (1)-(8) pulih dari dekode bersih; tidak ada butir yang dikarang.

Tugas: baca semua catalog/S*.md yang tersedia, lalu hasilkan: (1) catalog/REGISTRY.md (registry gabungan, kolom §5); (2) deteksi ID duplikat, dependensi siklik, dan fitur yang rilisnya lebih awal dari dependensinya; (3) peta rilis R0 sampai R3 dengan ringkasan beban per rilis (tanpa estimasi jam kecuali ada dasar: tulis [Tidak diketahui]); (4) matriks keterlacakan gabungan dan daftar US baru; (5) daftar Q baru; (6) daftar perubahan yang perlu dicatat di dokumen utama (Bagian 4, 8, 9, 18, 21) dan docs\product\user-stories.md, dalam bentuk patch siap tempel, bukan tulis ulang; (7) backlog patch gabungan; (8) usul revisi Bagian 9 berdasarkan dependensi. Jalankan lint §8 untuk seluruh registry.
Jalankan setelah tiap gelombang, bukan hanya di akhir.
