Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S2.
Induk: Akun dan identitas | Kode: AK | Keluaran: catalog/S2-akun.md
Sumber: fitur-catalog.md §A1 (AK-01..05); dokumen utama Bagian 8F, 10 poin 5, 11, 17; US-13, 15, 40, 41.
Prasyarat: catalog/S1-nfr.md (jika belum ada, pakai NFR-lokal ⚑).
Rilis: R0 = email + Google; WhatsApp = R1 (K-1).
T2: AK-01 (+varian a, b), AK-02, AK-03 (hanya peran yang aktif di R0), verifikasi email, sesi, pembatasan percobaan/laju, hapus akun.
Cek wajib (pendukung): verifikasi kontak, template email transaksional, sesi (logout, kedaluwarsa, cabut sesi), rate limit OTP, pemulihan akses (email berganti), ganti kontak, hapus akun dan data, persetujuan data profil (AK-02 memuat preferensi aksesibilitas = data sensitif, terhubung AD-04), RBAC per peran, batas usia akun (RM-08), deteksi akun ganda (AD-02).
Pemblokir: Q-29 (passwordless vs kata sandi; rekomendasi awal passwordless, Hipotesis bahwa lebih sederhana untuk lansia, belum diuji; berubah bila wawancara menunjukkan pengguna sasaran tidak memakai email) dan Q-30 (mode tamu untuk AI Guide: kuota per tamu lemah dan mudah disalahgunakan). Keduanya struktural: jika belum dijawab, BERHENTI di langkah C dan ajukan pertanyaan.
Temuan terkait: K-1, K-2. Risiko Bag. 17: data sensitif lansia/disabilitas; pendiri di bawah 18 (akun pembayaran); beban tim.
Catatan khusus: hak penghapusan akun harus selaras dengan audit log (data audit tidak boleh memuat PII mentah). Jangan menjanjikan fitur sosial atau reputasi (AK-05 = Ide, T1 saja).