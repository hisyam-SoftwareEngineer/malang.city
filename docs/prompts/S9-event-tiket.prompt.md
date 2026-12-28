Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S9.
Induk: Event dan tiket | Kode: E | Keluaran: catalog/S9-event-tiket.md
Status: Usulan. Versi prompt: rekonstruksi 2026-12-05 (lihat blok di bawah).

> **Rekonstruksi 2026-12-05**
> - Metode: berkas asli terserang kerusakan karakter sistematis (d→o, f→i); didekode per frasa memakai konteks, lalu token faktual divalidasi ke dokumentasi_proyek_malang_city_v1_3.md (Bagian 8A W-07, 8D E-01/E-02, 12) dan docs\product\katalog-fitur.md §A3 (E-03).
> - Sumber: pola prompt sehat prompts\S2, S4, S5, S7, S10; deskripsi tahap di .agents\tasks\docs-investigation-report.md §(g) (S9 = E-01 R1; tiket R3; jangan spec rinci sebelum Q-02).
> - Dibangun ulang: baris versi/status; rujukan berkas disesuaikan struktur folder baru; baris STATUS "tidak ada endpoint R0" ditulis eksplisit (mengikuti pola prompt S7). Seluruh klausul substansi pulih dari dekode bersih; tidak ada klausul yang dikarang.

STATUS: tidak ada endpoint R0 (modul event/tiket tidak masuk MVP demo Januari 2027; E-01 = R1 ke atas).

Sumber: dokumentasi_proyek_malang_city_v1_3.md Bagian 8A (W-07), 8D, 12; docs\product\katalog-fitur.md §A3 (E-03); batu.city sebagai pelajaran (event kedaluwarsa tetap tampil).
Prasyarat: S3, S4.
Rilis: E-01 R1 (atau digabung dengan W-07: K-8); E-02 R3; E-03 R3.
T2: tidak ada, kecuali Hisyam menjadwalkan E-01 di R1 setelah W-07 dan E-01 dirapikan.
Cek wajib: akun dan verifikasi penyelenggara, kedaluwarsa dan arsip otomatis, inventori tiket, QRIS/payment gateway (webhook, idempoten), check-in QR, refund, komisi (acuan Loket 3,5% tahun 2026: [Fakta-sekunder, belum diverifikasi]), laporan pajak dan rekonsiliasi (E-03), pendamping dewasa dan badan usaha (Q-02; sulit dibalik).
Pemblokir: keputusan K-8; Q-02.
Catatan khusus: jangan menyusun spec rinci tiket sebelum Q-02 selesai.
