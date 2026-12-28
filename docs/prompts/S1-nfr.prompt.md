Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S1.
Induk: Persyaratan non-fungsional lintas modul | Kode: NFR | Keluaran: catalog/S1-nfr.md
Status: Usulan. Versi prompt: rekonstruksi 2026-12-05 (lihat blok di bawah).

> **Rekonstruksi 2026-12-05**
> - Metode: berkas asli terserang kerusakan karakter sistematis (d→o, f→i); seluruh teks didekode per frasa memakai konteks (contoh pemetaan dicantumkan di temuan FEAT-102, tidak dikutip ulang agar bebas pola korup), lalu token faktual divalidasi ke KATALOG_STANDAR.md, dokumentasi_proyek_malang_city_v1_3.md, dan docs\product\katalog-fitur.md.
> - Sumber: pola prompt sehat prompts\S2, S4, S5, S7, S10; deskripsi tahap di .agents\tasks\docs-investigation-report.md §(c).
> - Dibangun ulang: baris versi/status (asli tidak tersisa); rujukan berkas disesuaikan struktur folder baru (fitur-catalog.md → docs\product\katalog-fitur.md; dokumen utama → dokumentasi_proyek_malang_city_v1_3.md). Seluruh klausul substansi pulih dari dekode bersih; tidak ada klausul yang dikarang.
> - Catatan tahap: S1 SUDAH DIJALANKAN — keluaran catalog\S1-nfr.md (rev 0.1-rekon, 82 NFR, 16 kategori; direvisi D2 FINAL 2026-12-05) sudah tersedia. Prompt ini disimpan sebagai instruksi tahap bila S1 perlu dijalankan ulang.

Adaptasi: ini bukan daftar fitur. Ganti Registry T1 dengan Katalog NFR (ID | persyaratan | metode verifikasi | ambang berlabel | berlaku untuk modul | profil R0 minimal vs R1+ | status | bukti) dan matriks NFR x modul. Pakai lensa B untuk menemukan kategori yang terlewat. Tambahkan glosarium lintas modul, konfirmasi konvensi ID, dan DoD global.
Sumber: docs\product\katalog-fitur.md §A10, §A11; dokumentasi_proyek_malang_city_v1_3.md Bagian 10, 11, 14 (regulasi), 17.
Kategori awal: A11Y, SEC, PRIV, PERF, AVAIL, OBS, AUD, I18N, DATA (verifikasi, kedaluwarsa), AI (grounding, injeksi, eval), COST (kuota, biaya inferensi), COMP (PSE, UU PDP, UU ITE), DEV (testability, CI, clean code, SEO teknis).
Pemblokir: tingkat OWASP ASVS (Open); perangkat dan jaringan pengguna [Tidak diketahui]; retensi data [Tidak diketahui]; target ketersediaan [Asumsi].
Aturan khusus: setiap ambang berlabel [Asumsi] + cara validasi + pemilik. Jangan menyalin angka standar tanpa tanggal dan "belum diverifikasi".
Prasyarat: tidak ada. Keluaran ini dipakai tahap S2 sampai S11.
