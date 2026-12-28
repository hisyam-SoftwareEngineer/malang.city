Jalankan Prosedur Tahap (KATALOG_STANDAR.md §6), tahap S2.
Induk: Akun dan identitas | Kode: AK | Keluaran: catalog/S2-akun.md
Versi prompt: v0.3 (2026-11-26) = P-08 (KATALOG_STANDAR v0.2) + P-08c (catalog/S5-ai-guide rev 0.3, keputusan D2). Status: Usulan.

Catatan D2 FINAL (2026-12-05; Keputusan pemilik via sesi 2026-12-05): AI Guide HANYA dapat digunakan oleh pengguna yang SUDAH LOGIN — tanpa akses anonim; kunci kuota `user_ref` per akun (Google login dulu; email OTP kedua); `ip_hash` hanya proteksi penyalahgunaan (rate-limit), bukan kuota. Dengan D2 FINAL, arah prompt ini JUSTRU sesuai: blok **"Sesi anonim wisatawan DIHAPUS" di bawah TETAP BERLAKU** (P-08c benar dan dikonfirmasi), Google login tetap jalur utama, Q-38 ditutup oleh D2. Resolusi D2 versi anonim sesi sebelumnya (anonim + `ip_hash`) DITOLAK pemilik; lihat catalog\S5-ai-guide.md blok "Catatan D2 (2026-12-05)" dan decision log D2 FINAL. Menunggu ratifikasi formal Hisyam.

Sumber: docs\product\katalog-fitur.md §A1 (AK-01..05); dokumentasi_proyek_malang_city_v1_3.md Bagian 8F, 9, 10 poin 5, 11, 17; docs\tech\audit-teknis-schema.md (AUD-04, I-8, tabel users dan ai_conversations); US-13, 15, 19, 40, 41, 52, 55; catalog/S5-ai-guide.md rev 0.2 + patch 0.3 (D2, A-06a, user_ref).
Prasyarat: catalog/S1-nfr.md; catalog/S5-ai-guide.md (konsumen sesi pengguna).

Rilis (R0 direvisi, keputusan D2, Usulan bersyarat):
(a) Login admin/kurator/tim inti: AK-01 varian admin, a = email, b = Google. WhatsApp = R1 (K-1).
(b) Login pengguna untuk AI Guide: AK-01 varian pengguna, Google login lebih dulu (tanpa email transaksional). Email OTP dikerjakan kedua, hanya bila waktu cukup atau uji K2/K3 menunjukkan pengguna sasaran tidak punya akun Google [Hipotesis].
(c) AK-03 peran R0: admin, kurator, editor, pengguna (visitor).
(d) Hapus akun pengguna dan data terkait (hak PDP) masuk R0, termasuk pemurnian baris ber-user_ref dan penghitung kuota.
Sesi anonim wisatawan untuk AI Guide DIHAPUS dari R0 (tidak ada kuota tamu). Direktori publik tetap tanpa sesi.
AK-02 (profil), AK-04, AK-05 = R1 ke atas, T1 saja. Di R0 tidak ada nama tampilan, foto, negara, atau preferensi aksesibilitas di server.

T2: AK-01 varian admin (email, Google); AK-01 varian pengguna (Google; OTP sebagai Should); verifikasi email admin; AK-03 peran R0 dan RBAC; sesi (logout, kedaluwarsa, cabut sesi); MFA admin; pembatasan percobaan/laju login; pembentukan user_ref (HMAC dari ID akun, dipakai S5 sebagai kunci kuota); hapus akun pengguna.

Cek wajib (pendukung): scope Google minimal, hanya identitas untuk membentuk user_ref, tanpa nama dan foto bila memungkinkan [verifikasi teknis]; syarat layanan 18+ sebagai default sampai Q-55 dijawab ahli hukum; pemberitahuan privasi dan consent_version sebelum pemakaian AI (A-23); template email transaksional hanya bila OTP dikerjakan (S10, P-11); rate limit OTP; pemulihan akses admin (email berganti); audit login tanpa PII mentah; kuota awal akun baru dan batas pembuatan akun per jaringan (anti akun ganda, AD-02) [angka Belum ditetapkan]; 401 auth_required untuk AI Guide tanpa sesi (NFR-L-AI-01).
Ditandai R1 (T1 atau invarian saja): persetujuan data profil AK-02 (preferensi aksesibilitas = data sensitif, terhubung AD-04; preferensi Mode Sederhana tidak disimpan di server), batas usia akun (RM-08), login WhatsApp.

Titik tinjau berwaktu: bila login pengguna belum berjalan di akhir Minggu 2, jangan menunda demo; turun ke cadangan Q-56 (akun Google penguji disiapkan lebih dulu + video alur lengkap).

Pemblokir: Q-37 (metode login admin dan pengguna; default Asumsi: admin email + Google dengan MFA wajib, pengguna Google dulu); Q-55 (syarat usia dan dasar pemrosesan akun, sulit dibalik, ahli hukum; menghalangi peluncuran, bukan pembangunan); Q-56 (login penguji demo); Q-59 (ambang friksi login, default: lebih dari separuh peserta uji gagal "masuk lalu bertanya satu hal" = tinjau ulang D2). Q-38 diganti D2. Bila Hisyam tidak setuju bahwa Q-37 dapat dibalik, BERHENTI di langkah C dan ajukan pertanyaan.

Temuan terkait: K-1, K-2, KS5-11 (D2 bertentangan dengan AK-01 katalog, AUD-04, P-08 lama, US-19/40, kanal T-10/K5). Risiko Bag. 17: data sensitif lansia/disabilitas; pendiri di bawah 18 (akun penagihan atau pembayaran butuh pendamping dewasa, Q-02); beban tim pada jalur sekitar 5 minggu.
Catatan khusus: hak hapus akun selaras dengan audit log (audit tidak memuat PII mentah). Jangan menjanjikan fitur sosial atau reputasi (AK-05 = Ide, T1 saja). Di kanal QR hotel (K5-08), catat friksi login terpisah dari minat perantara.
