---
project: malang.city
dokumen: Lampiran A — Katalog Fitur Lengkap
version: 1.1
status: Usulan kecuali ditandai Final. Diselaraskan dengan cakupan MVP Demo Januari 2027 (v1.3)
last_updated: 2026-11-25
---

# Lampiran A: Katalog Fitur Lengkap

Status semua baris: **Usulan** kecuali ditandai lain. Prioritas: **P0** inti MVP Demo Januari 2027, **P1** pendukung / pasca-demo tahap awal, **P2** pengembangan lanjut. "Ide" = gagasan yang belum jelas bentuknya.

### A1. Akun dan identitas
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| AK-01 | Login | OTP WhatsApp/email dan Google (untuk admin/tenant; wisatawan bisa akses AI Guide langsung dengan batas kuota sesi) | P0 (Admin) / P1 (User) |
| AK-02 | Profil pengguna | Nama tampilan, negara/wilayah asal, bahasa, preferensi kenyamanan (dengan persetujuan) | P1 |
| AK-03 | Peran | Wisatawan, tenant, admin/kurator (peran warga, moderator ruang, relawan, dan instansi ditunda ke pasca-demo) | P0 (inti) / P1 (lanjutan) |
| AK-04 | Verifikasi akun komunitas/instansi | Lencana terverifikasi | P2 |
| AK-05 | Reputasi pengguna | Laporan valid dan kontribusi | P2 (Ide) |

> **Catatan D2 2026-12-05 (AK-01; teks asli baris tidak diubah):** D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) MENIMPA asumsi "wisatawan bisa akses AI Guide langsung" pada baris AK-01 di atas — AI Guide kini HANYA untuk pengguna SUDAH LOGIN, kuota ketat per akun `user_ref`; tidak ada akses anonim. Friksi lansia/tamu = risiko terukur Q-59 (KRITIS). Konflik tercatat di catalog\S2-akun.md §A/§I; lihat decision log D2 FINAL.

### A2. Direktori dan wisata
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| W-11 | Navigasi wilayah | Fokus awal Kecamatan Klojen (25–30 titik terverifikasi nyata), siap diperluas ke 5 kecamatan Kota Malang | P0 |
| W-12 | SEO lokal | Data terstruktur LocalBusiness | P1 |
| W-13 | Kurasi tematik | Rute kuliner, heritage, kampung tematik | P1 |
| W-14 | Fitur mahasiswa/pendatang | Kos, kuliner murah, layanan kampus | P2 (Ide, relevansi menurun karena wisatawan segmen utama) |

### A3. Event dan tiket
| ID | Fitur | Prioritas |
|---|---|---|
| E-03 | Laporan pajak dan rekonsiliasi untuk penyelenggara | P2 |

### A4. Pelaporan warga (modul pendukung — dibekukan sementara s/d pasca-demo Januari 2027 [Usulan])
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| R-09 | Bot WhatsApp | Melapor tanpa unduh aplikasi (klaim Pemkot 2025: SMS jauh lebih banyak dipakai daripada aplikasi) | P1 (Pasca-demo) |
| R-10 | Bukti tambahan dan saksi | Foto lanjutan dari warga lain | P1 (Pasca-demo) |
| R-11 | Penyamaran wajah/plat | Otomatis atau manual (UU PDP) | P1 (Pasca-demo) |
| R-12 | Kategori lanjutan | Layanan publik, lingkungan, PKL, parkir, keamanan pangan/harga, ruang publik | P2 |
| R-13 | Eskalasi bertahap | Atasan, DPRD, Ombudsman, media; dengan persetujuan pelapor | P2 |
| R-14 | Integrasi SAMBAT/OPD | Kirim dan sinkron status dua arah | P2 |

### A5. Ruang Laporan (ambang pembuatan: 10 orang, Final — dibekukan sementara s/d pasca-demo [Usulan])
| ID | Fitur | Prioritas |
|---|---|---|
| RM-01 | Template laporan per ruang (kolom wajib khusus topik) | P2 |
| RM-02 | Peran dalam ruang (pemilik, moderator, anggota, relawan, instansi) | P1 (Pasca-demo) |
| RM-03 | Tag instansi terkait dan cross-post antar ruang | P2 |
| RM-04 | Ruang terbatas (RW/kampus) dengan undangan | P2 |
| RM-05 | Ruang kampanye sementara, otomatis ditutup | P2 |
| RM-06 | Penggabungan dan pemisahan ruang oleh moderator platform | P2 |
| RM-07 | Ringkasan mingguan otomatis dan dasbor ruang | P2 |
| RM-08 | Pengaman: topik terlarang (SARA, politik praktis, doxxing, tuduhan tanpa bukti), batas jumlah ruang per akun, syarat usia akun, pelaporan ruang/pemilik, audit log | P1 (Pasca-demo) |
| RM-09 | Pergantian pemilik, deteksi ruang tidak aktif, pengarsipan otomatis | P2 |

### A6. Komunitas
| ID | Fitur | Prioritas |
|---|---|---|
| K-01 | Profil komunitas terverifikasi | P2 |
| K-02 | Manajemen kasus (penugasan relawan, catatan internal) | P2 |
| K-03 | Agenda dan ajakan aksi (kerja bakti, kampanye) | P2 |
| K-04 | Kampanye isu (gabungkan laporan jadi dokumen advokasi) | P2 |
| K-05 | Galeri dampak (cerita keberhasilan) | P2 |

### A7. Transparansi dan data
| ID | Fitur | Prioritas |
|---|---|---|
| G-01 | Dasbor "Standar Malang" (waktu respons, penyelesaian terverifikasi, titik rawan) | P2 |
| G-02 | Rapor kecamatan/kelurahan dengan metodologi terbuka | P2 |
| G-03 | Laporan triwulan dan rekomendasi kebijakan | P2 |
| G-04 | Data terbuka (CSV/API), lokasi dikaburkan bila perlu | P2 |

### A8. Notifikasi
| ID | Fitur | Prioritas |
|---|---|---|
| N-01 | Notifikasi status via WhatsApp dan email | P1 (Pasca-demo) |
| N-02 | Notifikasi per wilayah dan per ruang | P2 |
| N-03 | Buletin bulanan | P2 |

### A9. Tenant dan monetisasi (tambahan)
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| T-06 | Ruang penyimpanan berkas tenant | Terlihat di batu.city; kegunaan untuk malang.city belum dibahas | P2 (Ide) |
| T-07 | Sistem kredit transaksi | Terlihat di batu.city; bentuk belum jelas | P2 (Ide, Open question) |
| T-08 | Kontrak layanan instansi (B2G) | Bergantung Q-01 | P2 |
| **T-10** | ***Digital Concierge* QR/Tautan Perantara** **[Baru v1.1]** | Tautan/QR khusus hotel, homestay, dan agen wisata di Klojen agar tamu langsung mengakses AI Guide terverifikasi | P1 (Pasca-demo) |

### A10. Admin dan kepatuhan
| ID | Fitur | Prioritas |
|---|---|---|
| AD-01 | Kebijakan privasi, syarat layanan, kanal pelaporan konten | P0 |
| AD-02 | Anti-penyalahgunaan (*rate limit* pertanyaan AI Guide, deteksi spam) | P0 (rate limit) / P1 (lainnya) |
| AD-03 | Analitik ramah privasi & pencatatan pertanyaan AI tidak terjawab (`unanswered_queries`) | P0 |
| AD-04 | Kontrol persetujuan data (aksesibilitas, preferensi) | P0 |

### A11. Persyaratan non-fungsional
- **Keamanan dan privasi:** enkripsi data, minimalisasi data pribadi, opsi anonim yang sungguh anonim, penyamaran wajah/plat (saat modul pelaporan aktif).
- **Performa dan ketersediaan:** responsif di ponsel, halaman ringan, *caching* jawaban/terjemahan AI untuk efisiensi kuota API, pencadangan berkala.
- **Aksesibilitas:** WCAG dasar; mode huruf besar dan kontras tinggi wajib kuat karena pengguna lansia dan pendamping.
- **Auditabilitas:** log audit seluruh perubahan status verifikasi listing dan aturan.
- **Kepatuhan:** PSE, UU PDP (UU 27/2022, PP 33/2026), UU ITE.

### A12. Catatan
- Cakupan di luar Kota Malang (Malang Raya) bukan bagian katalog ini (keputusan: fokus Kota Malang).
- Chatbot "Asisten Batu" di batu.city adalah pendahulu konsep AI Guide, tetapi malang.city menuntut jawaban yang bersumber dari data terverifikasi dengan tanggal pengecekan eksplisit.
- User story dan functional requirements per fitur akan disusun ulang pada tahap PRD setelah target demo Januari 2027 terkunci.

### Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| **1.1** | **2026-11-25** | Menyelaraskan prioritas P0 dengan cakupan MVP Demo Januari 2027 (W-11 fokus 25–30 titik Klojen, AD-02 *rate limit* AI API, AD-03 pencatatan pertanyaan tidak terjawab); menandai fitur pelaporan warga (A4–A5) sebagai dibekukan sementara hingga pasca-demo; menambahkan fitur T-10 (*Digital Concierge* QR/Tautan Perantara). |
| 1.0 | 2026-11-24 | Katalog fitur lengkap awal berbasis benchmark batu.city dan arah produk malang.city. |