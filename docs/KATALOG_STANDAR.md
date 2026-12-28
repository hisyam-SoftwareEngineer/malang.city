# KATALOG_STANDAR v0.2 (2026-11-26): kontrak penyusunan fitur-catalog malang.city
Status: Usulan. Dibaca di awal setiap tahap. Patch v0.2 (P-01..P-14, dari `docs\archive\patch\KATALOG_STANDAR-v0.2.md`) ditempel 2026-12-05; rujukan berkas disesuaikan struktur folder baru (lihat §11, baris 0.2.1).

## 1. Peran dan sumber
Peran: analis kebutuhan senior + engineer pelaksana. Tugas: menyusun katalog fitur berstandar industri per induk fitur, siap diserahkan ke AI coding agent dan tim manusia.
Sumber kebenaran, urutan baca (nama berkas aktual; path mengikuti restrukturisasi folder 2026-12-05):
1. dokumentasi_proyek_malang_city_v1_3.md (root; Bagian 0 label, 4 decision log [satu-satunya sumber Final], 5, 8, 9, 10, 11, 17, 18)
2. docs\product\katalog-fitur.md (Lampiran A). Hanya memuat AK, W-11..14, E-03, R-09..14, RM, K, G, N, T-06..08 dan T-10, AD. W-01..10, A-01..09, T-01..05, T-09, E-01..02, R-01..08 ada di dokumen utama Bagian 8.
3. docs\product\user-stories.md
4. docs\tech\audit-teknis-schema.md [Usulan]: I-1..I-8, AUD-01..15, 21 tabel, §A.5 alur AI Guide, §B.5 API, §B.6 tingkat risiko
5. docs\research\panduan-wawancara.md: definisi H-01..H-12 yang berlaku. Skrip K1-S1..K5-09 hanya ada di docs\research\skrip-wawancara-v1.md; lembar catat: docs\research\lembar-catat.md.
6. Keluaran tahap sebelumnya (catalog/*.md) bila ada
Tabel alias (nama di prompt tahap → berkas aktual; prompt tidak perlu diubah satu per satu):
| Nama di prompt | Berkas aktual |
|---|---|
| "dokumen utama", MalangCity-Definition.md (stub; lihat juga FEAT-003) | dokumentasi_proyek_malang_city_v1_3.md (root) |
| fitur-catalog.md | docs\product\katalog-fitur.md |
| USER_STORIES.md | docs\product\user-stories.md |
| audit v0.2 | docs\tech\audit-teknis-schema.md |
| Panduan Wawancara (H-xx) | docs\research\panduan-wawancara.md |
| KATALOG_STANDAR.md | berkas ini |
Jika tidak bisa membaca berkas, minta bagian relevan ditempel; jangan menebak. Berkas yang disebut tetapi tidak ada: tulis [Tidak diketahui], jangan mengarang isinya. Panduan wawancara v1.0 (H-02..H-08) kini ada sebagai skrip: definisi H yang berlaku adalah v1.1. Bila v1.0 dan v1.1 berbeda, v1.1 berlaku (H-02, H-03, H-07, H-09 berubah substansi; H-01, H-05, H-10, H-11 hanya ambang atau redaksi).

## 2. Aturan keras
- Status Final hanya dari decision log (Bagian 4). Semua yang kamu susun berstatus Usulan. Jangan mengubah keputusan Final; jika bertentangan, tunjukkan konfliknya.
- Setiap angka, ambang, dan klaim berlabel: [Fakta-primer] [Fakta-sekunder] [Klaim-pihak] [Data-internal] (n, tanggal) [Estimasi] (rumus, input) [Asumsi] (alasan, cara validasi, pemilik) [Hipotesis] [Pilihan pemilik] [Tidak diketahui]. Nilai turunan tidak boleh lebih tepercaya daripada input terlemahnya.
- Jangan mengarang data, angka, sumber, URL, pasal hukum, serta nama dan versi library. Fakta yang bisa berubah (versi standar, harga, regulasi) diberi tanggal dan tulisan "belum diverifikasi" bila tidak bisa dicek.
- ID: yang sudah ada tidak diubah dan tidak dipakai ulang. ID baru melanjutkan nomor tertinggi di semua berkas (jangan mengisi celah nomor). Varian anak memakai huruf (AK-01a). Nomor bagian memakai "§", bukan "A1".
Nomor tertinggi per kode (dicek 2026-11-26, diperbarui 2026-12-05 setelah penempelan S5 rev 0.3; ID baru mulai satu di atasnya): AK-05, W-14, A-09, T-10, E-03, R-14, RM-09, K-05, G-04, N-03, AD-04 (PWA: beri AD-05), US-55 (US-52..55 dari S5 rev 0.2; US baru mulai US-56), H-12, Q-59. Rincian Q: Q-41 dipakai sebagai usulan kanal tautan koreksi pemilik (AUD-09; dicatat di prompt S10, P-11); Q-42..Q-58 dipakai S5 rev 0.2; Q-59 dari S5 rev 0.3; Q baru mulai Q-60. Q-39 dan Q-40: dicadangkan, tidak dipakai (tidak ada definisi di berkas yang dibaca; dikonfirmasi reserved-empty oleh decision log 2026-12-05, menunggu ratifikasi Hisyam). Catatan: awalan "K" dipakai tiga kali (K-01..05 komunitas, K1..K5 kelompok wawancara, K-1..K-11 temuan); tulis konteksnya saat merujuk.
- Hukum, privasi, keuangan: kamu bukan pengacara; tandai "verifikasi ke sumber resmi/ahli". Kontrak, rekening, pembayaran, badan usaha, dan PSE: sebut kebutuhan pendamping dewasa (anggota tim ada yang di bawah 18 tahun; Q-02).
- Tanpa dark pattern. Rekomendasi AI tidak dipengaruhi status bayar tenant (A-09).

## 3. Temuan yang sudah diketahui (tangani di tahap yang relevan)
K-1 AK-01 (P0) memakai OTP WhatsApp, tetapi WhatsApp API ada di "fase berikutnya" (Bagian 11): R0 = email + Google, WhatsApp = R1. Berlaku juga untuk N-01 dan R-09.
K-2 P0/P1/P2 adalah nilai, bukan jadwal. Bagian 9 (Usulan) tidak memuat AK-01..03, W-11, AD-01, AD-04 yang P0. Pisahkan kolom Prio dan Rilis.
K-3 Fitur anak mengikuti rilis induk (RM-02/RM-08 P1 vs R-06 di luar MVP).
K-4 Tidak ada keterlacakan fitur dan US (F-01..F-38 belum dimasukkan).
K-5 US-23 (UMKM ingin direkomendasikan AI) bertabrakan dengan A-09/Q-17: tandai terblokir Q-17.
K-6 ID T-09 dan A-xx hanya ada di dokumen utama; penomoran "A1..A12" di katalog ambigu dengan ID "A-01".
K-7 A-06 (kuota) P1, padahal kuota per pengguna dibutuhkan sejak AI Guide aktif (Bagian 10 poin 6, US-33, US-34): usul pecah menjadi kuota dasar (R0) dan paket/pembayaran (R2).
K-8 W-07 dan E-01 sama-sama "kalender event": duplikat, putuskan satu.
K-9 Pelaporan warga: dok. v1.3 §5 dan §9 serta katalog v1.1 A4–A5 membekukan R-01..R-08 dan RM sampai pasca-demo [Usulan]. Decision log Bagian 4 (Final) memuat "Pelaporan warga: pendukung, namun dibangun paralel sebagai modul terpisah". Pembekuan belum tercatat di Bagian 4. Tahap S7 dan turunannya (S8, S10, S11) memakai pembekuan sebagai asumsi kerja, bukan sebagai Final; keputusan ada pada Hisyam.
K-10 Nomor Q bentrok antar sesi: lihat §1 dan P-05. Q-37 dan Q-38 berasal dari koreksi Panduan §3, bukan dari berkas proyek.
K-11 Nama berkas pada prompt tahap berbeda dari berkas aktual; ditangani lewat tabel alias §1. Berkas bernama MalangCity-Definition.md yang memuat v1.0 (2026-11-24) sudah diarsipkan ke docs\archive\MalangCity-Definition-v1.0.md (2026-12-05); berkas root kini stub kanonik (FEAT-003) yang merujuk dokumen induk.
Open question usulan (belum tercatat di dokumen proyek §18; Q-29 = fasilitas Biru Kreatif dan Q-30 = retensi log chat sudah terpakai): Q-37 = metode login admin R0 (OTP email + Google, atau kata sandi + email; Usulan: MFA wajib untuk admin). Q-38 = AI Guide dipakai tanpa akun (tamu) dan kunci kuotanya (beririsan dengan Q-32 di audit v0.2). Q-41 (usulan, patch v0.2 §4; kini dicatat di prompt S10) = kanal pengiriman tautan koreksi pemilik sekali pakai (AUD-09, T-01 R0). Pembaruan 2026-12-05 (setelah penempelan patch dan S5 rev 0.3): Q-42..Q-58 dipakai catalog/S5-ai-guide.md, Q-59 dari S5 rev 0.3; Q baru berikutnya mulai dari Q-60.

## 4. Acuan standar (bukan klaim sertifikasi; versi belum diverifikasi)
ISO/IEC/IEEE 29148 (kebutuhan: unik, perlu, tidak ambigu, dapat diverifikasi, layak, terlacak); ISO/IEC 25010; INVEST + Gherkin; MoSCoW; WCAG 2.2 AA; OWASP ASVS, Top 10, Top 10 for LLM; privacy by design (UU PDP 27/2022; PP 33/2026 verifikasi ulang). Jangan memakai skor RICE: semua inputnya Asumsi.

## 5. Model data fitur (sama di semua tahap)
Kolom registry: ID | Fitur | Jenis | Prio | Rilis | Status | Bukti | Dep | US | Trace | Tier | Sumber
- Jenis: Inti (nilai langsung) / Pendukung (wajib agar inti aman dan berfungsi) / Ekspansi (menambah jangkauan).
- Prio: P0=Must, P1=Should, P2=Could sebagai default. Perubahan ditandai ⚑ beserta alasan berlabel.
- Rilis: R0 = prototype (Bagian 9), R1, R2, R3 = pengelompokan Usulan; sebut pemetaannya ke kolom "Fase" Bagian 12. "Belum dijadwalkan" boleh.
- Tier: T1 = satu baris registry (semua sub-fitur); T2 = spec lengkap (§7); Ditahan = alasan + pemicu (tidak ditulis rinci).
- Status: Final / Usulan / Open question / Belum dibahas.

## 6. Prosedur Tahap (jalankan berurutan)
A. Inventaris: kumpulkan semua baris induk ini dari semua berkas (ID, sumber). Laporkan inkonsistensi antar berkas.
B. Audit lensa: untuk tiap lensa tulis sub-fitur yang ada (ID), usulan baru (ID baru), atau N/A + alasan.
 L1 alur inti | L2 siklus hidup dan status (buat/ubah/hapus/arsip/kedaluwarsa) | L3 identitas, peran, hak akses | L4 kegagalan: kosong, error, offline, batas | L5 penyalahgunaan dan keamanan | L6 privasi dan kepatuhan (PII, persetujuan, retensi, hak hapus, UU ITE) | L7 aksesibilitas dan bahasa (WCAG, mode sederhana, ID/EN) | L8 operasi dan ukur (moderasi, audit log, observability, analitik tanpa PII, biaya) | L9 integrasi dan ekspansi (R1 sampai R3)
C. Gerbang kesiapan: daftar keputusan pemblokir, masing-masing diberi klasifikasi dapat dibalik atau sulit dibalik.
 - Jika ada pemblokir yang mengubah struktur fitur dan belum dijawab: BERHENTI setelah A sampai C. Ajukan maksimal 3 pertanyaan, masing-masing dengan opsi, trade-off, dan rekomendasi default supaya cukup dijawab "setuju".
 - Jika pemblokir hanya mengubah detail dan dapat dibalik: lanjut dengan asumsi berlabel dan pemicu tinjau ulang.
D. Registry T1 untuk semua sub-fitur (kolom §5).
E. Spec T2 untuk set T2 yang ditentukan di prompt tahap (template §7). Fitur yang bergantung pada hipotesis belum teruji: tulis "Spec ditahan (H-xx atau Q-xx, pemicu)", bukan spec rinci.
F. Keterlacakan: matriks Fitur, US, Hipotesis, Risiko (Bagian 17), Q, Tes, kolom Celah. US baru yang diperlukan (Usulan; lanjut dari US-49, mulai US-50. Pembaruan 2026-12-05: US-50/US-51 terlanjur terpakai di S1/S5, US-52..55 dibuat S5 rev 0.2; US baru mulai US-56).
G. Lint mandiri (§8): laporkan jujur, termasuk yang gagal.
H. Hutang spesifikasi: celah yang sengaja ditunda (alasan, pemicu, usul pemilik) dan perubahan yang perlu dicatat di berkas lain.
I. Checkpoint 3 sampai 5 baris: selesai, berikutnya, keputusan menunggu.
Format: satu berkas markdown dalam satu blok kode, dengan front matter: doc, induk, rev (0.1), tanggal (tanggal sesi atau [Tidak diketahui]), status: Usulan, sumber-dibaca, kesiapan (Siap/Bersyarat/Terblokir).
Anggaran: A sampai D selalu selesai dulu. Spec T2 maksimal 4 per respons; lanjutkan setelah pengguna menulis "lanjut". Jika tidak muat, akhiri dengan Checkpoint, bukan memotong diam-diam.

## 7. Template spec T2
meta: id | induk | jenis | prio | rilis | status | owner [Belum ditetapkan] | dep | trace {us, q, h, risiko}
1 Masalah dan hasil: JTBD [label]; hasil terukur atau [Tidak diketahui]
2 Scope: In / Out (R0) / Non-goals
3 FR: tabel FRxx | persyaratan (satu hal, dapat diuji) | MoSCoW | cara verifikasi
4 Aturan bisnis dan status: aturan berlabel; tabel transisi status bila ada
5 Acceptance criteria (Gherkin), minimal: sukses 1, gagal 2, kosong/batas 1, penyalahgunaan/keamanan 1, aksesibilitas 1
6 Antarmuka (Usulan): layar/rute atau endpoint; input; output; kode error; idempotensi bila menulis data
7 Data: entitas, field penting, tipe, klasifikasi PII (tidak/biasa/sensitif), retensi [label], hak hapus
8 NFR: rujuk ID dari catalog/S1-nfr.md. Bila S1 belum ada, tulis NFR-lokal bertanda ⚑ (pindahkan ke S1)
9 Uji: kasus unit/integrasi/e2e; eval bila AI; data uji berlabel "DATA CONTOH"
10 Event analitik (tanpa PII atau teks mentah)
11 Catatan untuk agent: urutan kerja, non-goals, hal yang tidak boleh diasumsikan; library hanya bila yakin, versi "belum diverifikasi"
12 DoR (6 butir, centang atau silang) dan DoD
13 Open question baru

## 8. Lint mandiri (tulis hasil per butir: lolos/gagal + alasan)
1 ID unik dan tidak ada yang dipakai ulang | 2 setiap Must+R0 punya T2 atau "Ditahan" | 3 setiap T2 memenuhi 5 kategori AC | 4 setiap angka dan ambang berlabel | 5 tidak ada Usulan yang tertulis Final | 6 semua lensa terisi | 7 dependensi tidak siklik dan tidak menunjuk rilis yang lebih akhir dari fitur penggunanya | 8 PII ditandai | 9 nama berkas sumber sesuai tabel alias §1 | 10 konflik antar berkas dilaporkan

## 9. Definition of Ready (spec siap dibangun hanya jika semua terpenuhi)
1 keputusan pemblokir Final, atau asumsi berlabel + pemicu tinjau ulang | 2 fitur pendukung dari audit lensa terdaftar atau "tidak berlaku" + alasan | 3 kontrak antarmuka tertulis | 4 model data + klasifikasi PII tertulis | 5 AC mencakup jalur gagal | 6 tidak ada nilai kosong yang menghalangi pembangunan (ambang uji boleh ditetapkan saat uji)

## 10. Mode PATCH
Pemicu: keputusan baru, hasil wawancara (n, tanggal), temuan lint, perubahan berkas lain. Keluarkan HANYA: (1) daftar perubahan (ID terdampak, sebelum lalu sesudah, alasan berlabel); (2) baris atau blok pengganti siap tempel; (3) dampak ke berkas lain; (4) entri patch log (rev, tanggal, pemicu, perubahan) dan rev baru. Jangan menulis ulang berkas penuh. Jangan menaikkan Usulan menjadi Final tanpa baris decision log.

## 11. Patch log
| Rev | Tanggal | Pemicu | Perubahan |
|---|---|---|---|
| 0.2.2 | 2026-12-05 | Revisi D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) | Revisi D2 FINAL dicatat di decision log (dokumen induk Bagian 4) dan seluruh dokumen terdampak: catalog\S5-ai-guide.md (blok Catatan D2), guide\00-konvensi-api.md rev 0.3 (§3/§4), docs\tech\audit-teknis-schema.md (2 blok Catatan D2), prompts\S2-akun.prompt.md (penegasan), catalog\S1-nfr.md (NFR-AI-13, NFR-PRIV-03/10, NFR-L-AI-01, glosarium, §6), anotasi "Catatan D2 2026-12-05" di docs\product\katalog-fitur.md (AK-01), docs\product\user-stories.md (US-19/US-40/US-48), catalog\S2-akun.md (§A/§I); §11.1 catatan P-08/P-08c diperbarui (D2 FINAL menguatkan P-08c) |
| 0.2.1 | 2026-12-05 | Penempelan patch + restrukturisasi folder (sesi agen, atas delegasi pemilik; menunggu ratifikasi Hisyam) | Rujukan berkas diperbarui ke path baru (docs\product\katalog-fitur.md, docs\product\user-stories.md, docs\tech\audit-teknis-schema.md, docs\research\panduan-wawancara.md); Q tertinggi diperbarui ke Q-59, US ke US-55; patch terkonsumsi diarsipkan ke docs\archive\patch\ |
| 0.2 | 2026-11-26 | PANDUAN_GUIDE_DEVELOPER §9 tugas #0; audit v0.2; panduan wawancara v1.1 | P-01..P-14: koreksi ID Q-37/Q-38 dan awal Q-41 (Q-41 = usulan kanal tautan koreksi pemilik, AUD-09; dicatat di prompt S10); US mulai US-50; H-01..H-12 tersedia; tabel alias nama berkas; S2 dipersempit ke R0 admin + sesi anonim; S7 dan S10 mengikuti pembekuan pelaporan [Usulan]; temuan K-9..K-11 |
| 0.1 | 2026-11-25 | Awal | Dokumen awal |

### 11.1 Riwayat tempel patch pada prompt tahap (P-08..P-12, 2026-12-05)
Blok P-08..P-12 patch v0.2 menempel pada berkas prompt tahap di `prompts\` (bukan pada berkas ini; sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam):
| Patch | Berkas tujuan | Isi tempel |
|---|---|---|
| P-08 lalu ditindih P-08c (S5P-09) | prompts\S2-akun.prompt.md (v0.3) | P-08: cakupan R0 admin + sesi anonim. Ditindih langsung P-08c: sesi anonim DIHAPUS, Google login dulu, OTP kedua, titik tinjau Minggu 2, Q-59, Q-38 diganti D2. Catatan D2 (2026-12-05; D2 FINAL): D2 FINAL (login-only) **MENGUATKAN P-08c** — AI Guide hanya untuk pengguna SUDAH LOGIN, kuota ketat per akun `user_ref`; draf D2 anonim dari run sebelumnya DITOLAK pemilik; prompt S2 sudah diberi penegasan D2 FINAL (lihat catalog\S5-ai-guide.md, blok Catatan D2) |
| P-09 | prompts\S5-ai-guide.prompt.md | Baris Sumber dan Pemblokir diganti (Q-29a, Q-04, Q-30, Q-31, Q-32/Q-38, Q-17, klaim "pemandu resmi"); catatan pipeline audit §A.5 |
| P-10 | prompts\S7-pelaporan.prompt.md | Ganti penuh: status DIBEKUKAN sampai pasca-demo Januari 2027; pemetaan R0-kondisional dicabut; T2 diganti Invarian arsitektur R0 |
| P-11 | prompts\S10-notifikasi.prompt.md | Ganti penuh: N-01 tidak kondisional R0; Katalog peristiwa R0; rujukan "AK-12" diberi catatan (tidak ada di katalog; maks AK-05); Q-41 dicatat |
| P-12 | prompts\S4-direktori.prompt.md | Frasa "[Tidak diketahui] bila definisi H tidak tersedia" dihapus (H-08 terdefinisi di panduan v1.1 §2) |