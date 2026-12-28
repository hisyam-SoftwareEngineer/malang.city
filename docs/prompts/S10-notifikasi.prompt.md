Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S10.
Induk: Notifikasi | Kode: N | Keluaran: catalog/S10-notifikasi.md
Versi prompt: v0.2 (2026-11-26) = P-11 (KATALOG_STANDAR v0.2); ditempel 2026-12-05 (sesi agen, atas delegasi pemilik; menunggu ratifikasi Hisyam). Status: Usulan.

Sumber: docs\product\katalog-fitur.md §A8; dokumentasi_proyek_malang_city_v1_3.md Bagian 9, 11; keluaran S2 (peristiwa OTP/verifikasi email admin; "AK-12" tidak ada di katalog [maks AK-05], rujuk tanpa ID sampai S2 selesai); S7 hanya sebagai rujukan (dibekukan, K-9).
Prasyarat: S2; S7 hanya ditandai.
Rilis: R0 = email transaksional untuk login admin, hanya bila Q-37 memilih OTP. N-01 (status laporan via WhatsApp dan email) = R1 Pasca-demo; WhatsApp = R1 (K-1); N-02, N-03 R2.
T2: tidak ada di R0. Ganti dengan "Katalog peristiwa R0" (pemicu, penerima, kanal, template, urgensi) dan invarian notifikasi. N-01: Spec ditahan (pemicu: pembekuan S7 dicabut dan S2 selesai).
Cek wajib: Katalog peristiwa (kompilasi dari semua modul: pemicu, penerima, kanal, template, urgensi), preferensi dan opt-out, persetujuan (transaksional vs promosi; UU PDP), antrean dan retry, penanganan bounce, log pengiriman tanpa isi sensitif, template ID/EN, biaya WhatsApp [Tidak diketahui], throttle.
Pemblokir: penyedia email dan WA [Belum dipilih]; Q-37 (menentukan apakah email transaksional R0 ada); kanal pengiriman tautan koreksi pemilik (AUD-09) [Tidak diketahui; Q-41 usulan di §4 KATALOG_STANDAR]; Q-02 bila WA Business API diurus atas nama badan usaha.
