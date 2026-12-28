---
doc: catalog/S1-nfr
induk: NFR lintas modul
rev: 0.1-rekon.1
tanggal: 2026-12-05
status: Usulan (rekonstruksi; **Revisi D2 2026-12-05 (login-only)** — entri terdampak D2 FINAL direvisi: NFR-AI-13, NFR-PRIV-03/10, NFR-L-AI-01, glosarium `ip_hash`, §6; Keputusan pemilik via sesi 2026-12-05, menunggu ratifikasi Hisyam)
sumber-dibaca: dokumentasi_proyek_malang_city_v1_3.md (Bagian 4, 8, 10, 11, 14); docs\product\katalog-fitur.md (§A11); catalog\S5-ai-guide.md (rev 0.3); catalog\S2-akun.md (rev 0.1); docs\tech\audit-teknis-schema.md (AUD-01..15, Catatan D2/D4); guide\00-konvensi-api.md (rev 0.2); guide\05-ai-guide.md; guide\02-akun.md; prompts\S1-nfr.prompt.md; KATALOG_STANDAR.md (v0.2); PANDUAN_GUIDE_DEVELOPER.md (rev 0.2)
kesiapan: Bersyarat (lihat §7 Pemblokir)
---

# S1: Persyaratan Non-Fungsional (NFR) Lintas Modul

**Rekonstruksi 2026-12-05** — berkas S1-nfr asli hilang dari project (PANDUAN §9 catatan #2); dibuat ulang dari rujukan silang dokumen di atas; **berkas asli dianggap hilang**; ID NFR mungkin berbeda dari penomoran asli, cek bentrok di S99. Penomoran disusun agar semua ID NFR yang **dirujuk** berkas lain (S5 rev 0.3, S2, guide/02, guide/05, 00-konvensi-api) tetap koheren dengan isi NFR di berkas ini; kecocokan persis dengan teks asli tidak bisa dijamin [Tidak diketahui]. — Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam.

Semua isi berstatus **Usulan** kecuali dikutip sebagai Final dari decision log (Bagian 4 dokumen induk). Setiap angka dan ambang diberi label bukti; tidak ada nilai yang dikarang.

## 0. Konvensi ID dan format

- ID NFR: `NFR-<KATAGORI>-<nn>`; kategori 16 (lihat §1). NFR lokal bertanda `NFR-L-AI-xx` (⚑, didefinisikan di katalog S5 rev 0.3 dan diakui di sini sebagai bagian AI).
- Tabel katalog NFR (adaptasi Registry T1 sesuai prompt S1): **ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti**.
- Modul: S2 akun, S3 admin, S4 direktori, S5 AI Guide, S6 tenant, S10 notifikasi; "semua" = seluruh modul R0.
- Pemblokir yang diwarisi prompt S1: tingkat OWASP ASVS (Open); perangkat dan jaringan pengguna [Tidak diketahui]; retensi data [Tidak diketahui; Q-30]; target ketersediaan [Asumsi].

## 1. Kategori dan pemetaan ke sumber (16 kategori)

| Kategori | Nama | Sumber utama |
|---|---|---|
| A11Y | Aksesibilitas | katalog §A11; dok. §10.7; S5 A-04 |
| SEC | Keamanan | S2/guide/02; S5 FR10; audit AUD-06 |
| PRIV | Privasi | katalog §A11; S5 §7 Data; audit AUD-07; D2 |
| PERF | Performa | katalog §A11; dok. §10.8 |
| AVAIL | Ketersediaan | katalog §A11; audit AUD-13; S5 A-16 |
| OBS | Observability | S5 A-19; dok. §10.9 |
| AUD | Audit trail | katalog §A11; guide/02 AK-03; S2 |
| I18N | Internasionalisasi | S5 A-03; dok. §10.8; audit AUD-11 |
| DATA | Integritas dan kesegaran data | audit AUD-01..03, 08..11, 15; D4 |
| AI | AI Guide (grounding, injeksi, eval, akses) | dok. §10.1..10.6; S5; D1, D2 |
| COST | Biaya dan kuota | S5 A-06a; 00-konvensi §4; Q-04 |
| COMP | Kepatuhan | katalog §A11; dok. §14 |
| DEV | Pengembangan (testability, CI, SEO teknis) | audit AUD-12; guide/02; prompt S1 |
| RESIL | Ketangguhan/degradasi | S5 A-24; 00-konvensi §4 |
| INT | Integrasi eksternal | D3; dok. §11 |
| MNT | Pemeliharaan | audit AUD-14; PANDUAN |

## 2. Katalog NFR

### 2.1 A11Y — Aksesibilitas (3)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-A11Y-01 | Dasar aksesibilitas antarmuka publik mengikuti WCAG 2.2 AA (acuan; bukan klaim sertifikasi; versi standar belum diverifikasi) | Audit manual + alat otomatis [alat belum diverifikasi] | WCAG 2.2 AA [Usulan; KATALOG_STANDAR §4, belum diverifikasi] | semua | R0 | Usulan | KATALOG_STANDAR §4; katalog §A11 |
| NFR-A11Y-02 | Mode huruf besar, kontras tinggi, dan alur satu langkah tersedia untuk lansia dan pendamping | Uji K2/K3 (5–10 narasumber [Usulan; angka tanpa dasar data]); hasil [Data-internal] setelah n dan tanggal | — | S5, S4 | R0 | Usulan | dok. §10.7 [Usulan]; H-06/H-07 |
| NFR-A11Y-03 | Mode Sederhana: UI sederhana dapat dipakai tanpa menyimpan indikator usia/disabilitas di server (`ui_mode` tidak disimpan di server pada R0) | Uji privasi: tidak ada kolom `ui_mode` di tabel percakapan R0 | — | S5, S2 | R0 | Usulan | S5 KS5-7; Q-54; A-04 |

### 2.2 SEC — Keamanan (8)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-SEC-01 | Login staf (admin) memakai email+password dengan hash default framework (bcrypt/argon2; versi belum diverifikasi) setelah verifikasi email | Tes login; cek hash tersimpan | — | S2 | R0 | Usulan | guide/02; S2 AK-01a/d |
| NFR-SEC-02 | Proteksi CSRF dan session cookie aktif pada seluruh rute yang menulis data | Tes penolakan permintaan tanpa token | — | semua | R0 | Usulan | guide/02 (NFR-SEC-02/03) |
| NFR-SEC-03 | Sesi dapat dikelola: logout, kedaluwarsa, cabut semua sesi (AK-06) | Tes kedaluwarsa dan pencabutan | TTL sesi [Belum ditetapkan] | S2 | R0 | Usulan | S2 AK-06 |
| NFR-SEC-04 | MFA TOTP untuk admin berstatus Should | Tes alur TOTP | — | S2 | R0 (Should) | Usulan | S2 Q-55 (default: tidak wajib) |
| NFR-SEC-05 | Rate limit dan pembatasan percobaan login aktif (AK-08) | Tes penguncian setelah percobaan gagal | Batas percobaan [Belum ditetapkan] | S2 | R0 | Usulan | S2 AK-08; katalog AD-02 |
| NFR-SEC-06 | Konteks yang dikirim ke LLM diperlakukan sebagai data berdelimiter; instruksi di dalam data diabaikan; hanya fakta `ai_visible` yang lolos | Set uji injeksi (A-12) | 100% injeksi ditolak (terikat NFR-AI-02) | S5 | R0 | Usulan | S5 FR10; audit AUD-06 |
| NFR-SEC-07 | Kunci HMAC `user_ref` diambil dari env (`MALANG_USER_REF_KEY`), minimal 32 byte, tidak masuk repo | Inspeksi konfigurasi + repositori | ≥ 32 byte [Usulan; guide/02] | S2, S5 | R0 | Usulan | guide/02 AK-09 |
| NFR-SEC-08 | Otorisasi RBAC 4 peran (admin, kurator, editor, pengguna) deny-by-default, diperiksa di server | Tes matriks peran × aksi (setiap sel satu tes) | Semua sel matriks teruji | semua | R0 | Usulan | S2 AK-03; guide/02 (deny by default) |

### 2.3 PRIV — Privasi (11)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-PRIV-01 | Tautan kebijakan privasi wajib tampil di layar login | Uji UI | — | S2 | R0 | Usulan | guide/02 |
| NFR-PRIV-02 | Login Google memakai scope `openid email` saja; disimpan hanya `google_sub`, `email`, `email_verified_at` | Inspeksi scope + kolom | — | S2 | R0 | Usulan | guide/02 |
| NFR-PRIV-03 | Kunci kuota tidak berupa ID akun maupun IP mentah: kunci kuota = `user_ref` (HMAC) per akun — **satu-satunya kunci kuota (D2 FINAL)**. `ip_hash` (hash tanpa PII) hanya proteksi penyalahgunaan (rate-limit), BUKAN kunci kuota | Inspeksi skema + log | — | S2, S5 | R0 | Usulan | guide/02 AK-09; D2 FINAL; 00-konvensi §3/§4 |
| NFR-PRIV-04 | Minimalisasi data pribadi: hanya field yang dipakai fitur yang dikumpulkan | Tinjauan skema per tabel | — | semua | R0 | Usulan | katalog §A11 |
| NFR-PRIV-05 | Pembersih PII pada teks yang masuk jalur AI (A-13) | Set uji dengan masukan mengandung pola PII | 0 pola PII lolos [Usulan] | S5 | R0 | Usulan | S5 A-13 |
| NFR-PRIV-06 | Hak hapus data percakapan pseudonim tersedia (R0: manual) | Prosedur manual terdokumentasi | Mekanisme per sesi [Belum ditetapkan; ahli hukum] | S5 | R0 | Usulan | S5 §7 |
| NFR-PRIV-07 | Enkripsi data sensitif saat simpan (contoh: `ai_messages.content` terenkripsi; `mfa_secret` terenkripsi) | Inspeksi kolom | — | S5, S2 | R0 | Usulan | katalog §A11; S5 §7; S2 F |
| NFR-PRIV-08 | Hapus akun memurnikan baris pseudonim terkait (`user_ref` dan data turunannya) | Tes hapus akun | — | S2 | R0 | Usulan | S2 AK-10; S5 §7 |
| NFR-PRIV-09 | Isu transfer data lintas negara dinilai hanya setelah penyedia LLM diketahui; sampai itu, data pribadi tidak dibagikan ke pihak ketiga | Penilaian saat penyedia diketahui | Penyedia [Tidak diketahui; Q-29] | S5 | R0+ | Usulan | audit AUD-07; S5 |
| NFR-PRIV-10 | Opsi anonim yang sungguh anonim: **cakupan dipindah ke modul pelaporan (US-07, saat diaktifkan)**, BUKAN AI Guide — AI Guide hanya untuk pengguna SUDAH LOGIN (D2 FINAL); tidak ada pemakaian AI Guide anonim yang perlu "opsi anonim" | Tinjauan cakupan; uji modul pelaporan saat aktif (0 data identitas tersimpan) | — | S7 (pelaporan) | R1+ (modul dibekukan) | Usulan | katalog §A11; D2 FINAL 2026-12-05 |
| NFR-PRIV-11 | IP tidak disimpan di tabel atau log mana pun (hanya `ip_hash`) | Sweep skema + log | 0 kolom/log IP mentah | S5, S2 | R0 | Usulan | S5 KS5-5; 00-konvensi §3 |

### 2.4 PERF — Performa (3)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-PERF-01 | Antarmuka responsif di ponsel dan halaman ringan | Uji beban halaman di perangkat nyata [perangkat pengguna: Tidak diketahui] | Ukuran/kecepatan halaman [Belum ditetapkan] | semua | R0 | Usulan | katalog §A11 |
| NFR-PERF-02 | Latensi respons AI Guide diukur sebelum demo; penurunan layanan ke pencarian direktori bila LLM lambat/gagal (terikat NFR-RESIL-01) | Uji beban dengan LLM di-mock | Target latensi [Belum ditetapkan] | S5 | R0 | Usulan | S5 A-01; A-06a |
| NFR-PERF-03 | Cache jawaban dan terjemahan AI dipakai untuk efisiensi kuota API; cache jawaban dikunci `corpus_version`, cache terjemahan di-invalidasi via `source_hash` | Tes invalidasi (ubah sumber → cache basi tidak disajikan) | — | S5 | R0 | Usulan | dok. §10.8; audit AUD-11; S5 A-25 |

### 2.5 AVAIL — Ketersediaan (3)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-AVAIL-01 | Target ketersediaan layanan ditetapkan sebelum demo | Analisis pasca-uji beban | Target [Asumsi; pemblokir S1; belum ditetapkan] | semua | R0 | Usulan | prompt S1 (pemblokir) |
| NFR-AVAIL-02 | Pencadangan berkala: ekspor snapshot terjadwal (JSON/CSV plus foto) ke penyimpanan di bawah kendali tim | Uji restore | Jadwal [Belum ditetapkan]; backup hosting [Tidak diketahui; Q-29] | S3, S4 | R0 | Usulan | katalog §A11; audit AUD-13 |
| NFR-AVAIL-03 | Kill switch AI tersedia untuk operator (mematikan AI tanpa mematikan direktori) | Uji saklar | — | S5 (milik S3) | R0 | Usulan | S5 A-16 (NFR-AVAIL-03) |

### 2.6 OBS — Observability (3)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-OBS-01 | Metrik dan event analitik tidak memuat PII atau teks mentah percakapan | Audit isi metrik/event | 0 PII [Usulan] | semua | R0 | Usulan | S5 §10; KATALOG_STANDAR §6F |
| NFR-OBS-02 | Pemantauan kuota dan biaya inferensi (panggilan LLM, sisa budget) tercatat | Uji: dashboard/log kuota dan budget harian | — | S5 | R0 | Usulan | S5 A-19 (NFR-OBS-02) |
| NFR-OBS-03 | Setiap pertanyaan yang dijawab "tidak tahu" tercatat ke `unanswered_queries` (daftar target verifikasi berikutnya) | Tes pencatatan fallback | — | S5 | R0 | Usulan [dicatat Final arahnya di katalog] | dok. §10.9; AD-03; US-22 |

### 2.7 AUD — Audit trail (5)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-AUD-01 | Seluruh perubahan status verifikasi listing dan aturan tercatat di log audit | Uji perubahan status → baris log | Retensi log [Belum ditetapkan] | S3, S4 | R0 | Usulan | katalog §A11 |
| NFR-AUD-02 | Sumber dan tanggal verifikasi dicatat per fakta (bukan per listing) | Uji skema `listing_facts` | — | S4 | R0 | Usulan | audit AUD-01; AUD-02 |
| NFR-AUD-03 | Event login, logout, dan hapus akun tercatat di `audit_logs` | Uji event | — | S2 | R0 | Usulan | S2 F |
| NFR-AUD-04 | Perubahan peran hanya oleh admin dan tercatat sebagai `role.changed` dengan nilai sebelum/sesudah | Uji perubahan peran | — | S2 | R0 | Usulan | guide/02 (NFR-AUD-04); S2 AK-03 |
| NFR-AUD-05 | Fakta hard-stale yang tidak disajikan dicatat sebagai `stale_data` (bekal verifikasi lapangan) | Uji klaim stale | — | S5, S4 | R0 | Usulan | audit AUD-03 (perbaikan) |

### 2.8 I18N — Internasionalisasi (4)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-I18N-01 | Bahasa resmi R0: Indonesia dan Inggris | Set uji dwibahasa | — | S5, S4 | R0 | Dasar Final (decision log bahasa) | S5 A-03 |
| NFR-I18N-02 | Bahasa lain: best effort dengan label, tidak menyesatkan (koreksi atas penafsiran lama "R1+"; mengikuti keputusan Final A-03) | Set uji lintas bahasa (EN → data ID) | — | S5 | R0 | Usulan | S5 KS5-6; Q-53; D5 |
| NFR-I18N-03 | Angka, jam, dan harga dirender dari template i18n oleh server, bukan diterjemahkan LLM | Tes renderer (format "Rp25.000", "25k", "25,000 rupiah") | — | S5 | R0 | Usulan | S5 FR08 (NFR-I18N-03); audit AUD-11 |
| NFR-I18N-04 | Terjemahan otomatis diberi label "terjemahan otomatis" dan di-cache di database | Uji label + cache | — | S5, S4 | R0 | Usulan | dok. §10.8; NFR-PERF-03 |

### 2.9 DATA — Integritas dan kesegaran data (8)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-DATA-01 | **Kesegaran data (klausul D4).** Ambang soft/hard per kelompok fakta; semua nilai konfigurasi. Soft-stale: tampil dengan peringatan. Hard-stale: dianggap tidak ada data, dicatat `stale_data`, **kecuali** saklar `show_hard_stale` aktif. **`show_hard_stale` default false** (D4; fail-closed; lihat NFR-L-AI-05). **Bila `show_hard_stale = true`**: nilai lama tampil hanya di blok terpisah "Data tercatat" **berlabel "DATA LAMA" + tanggal**, dengan arahan menghubungi tempat lebih dulu, tidak pernah menjadi dasar rekomendasi, dan dibatasi umur tampil 2× hard TTL (Q-57). TTL awal: jam/harga 30/90 hari; kenyamanan fisik dan halal 180/365 hari; halal diperlakukan cepat berubah; alamat/koordinat tidak kedaluwarsa otomatis | Uji: kedua nilai saklar; penghitungan kesegaran; label DATA LAMA; uji pemahaman label ke 5–10 narasumber sebelum demo ([Data-internal] setelah n dan tanggal; banyak salah paham [ambang Belum ditetapkan] → saklar dimatikan) | TTL 30/90/180/365 hari [Asumsi; NFR-DATA-01]; batas umur tampil 2× hard TTL [Asumsi; validasi rekap ketidakcocokan OB-3; pemilik Hisyam]; konfigurasi, tidak hardcode | S5, S4 | R0 | Usulan (mengikuti D4, menimpa perilaku AUD-03 murni; konflik KS5-12 tercatat) | D4 decision log 2026-12-05; S5 rev 0.3 FR05/FR08/FR24–25; audit AUD-03; dok. §10.2 |
| NFR-DATA-02 | Sumber dan tanggal verifikasi per fakta ditampilkan di jawaban AI; LLM tidak menulisnya (server merender dari DB) | Tes renderer + validator | — | S5 | R0 | Usulan | audit AUD-01/AUD-02; S5 FR06/FR07 |
| NFR-DATA-03 | Data uji tidak pernah muncul di produksi: lingkungan terpisah, seeder uji diblokir, boot-check gagal keras bila ada `is_dummy=true` di produksi | Uji boot-check + gerbang publikasi (I-1) | — | semua | R0 | Usulan | S5 §9 (NFR-DATA-03); audit AUD-10 |
| NFR-DATA-04 | Setiap fakta punya protokol ukur tertulis agar tiga pencatat konsisten; tidak ada boolean `elderly_friendly` (predikat objektif) | Review protokol per fakta | — | S4 | R0 | Usulan | audit AUD-08; OB-2 |
| NFR-DATA-05 | Koreksi pemilik lewat tautan sekali pakai → `change_requests` berstatus pending; tidak pernah menulis langsung ke fakta; kurator menyetujui | Uji alur koreksi | — | S4, S6 | R0 | Usulan | audit AUD-09; Q-41 |
| NFR-DATA-06 | Cache terjemahan tervalidasi `source_hash` per (listing, field, locale); hash beda = basi, tidak disajikan | Uji invalidasi | — | S4, S5 | R0 | Usulan | audit AUD-11 |
| NFR-DATA-07 | Info darurat memakai placeholder `[ISI: kontak darurat resmi]` sampai diverifikasi manusia; tidak mengarang nomor | Uji tampilan darurat | — | S5 | R0 | Usulan | dok. §10.3; Q-11; A-15 |
| NFR-DATA-08 | Entri data lapangan: formulir mobile-first dengan draft otomatis, kompresi foto di server, EXIF dibuang | Uji unggah (metadata EXIF = 0) | — | S4 | R0 | Usulan | audit AUD-15 [isi asli NFR-DATA-08 tidak diketahui; direkonstruksi dari AUD-15] |

### 2.10 AI — AI Guide (13)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-AI-01 | Grounding: jawaban AI hanya dari data direktori terverifikasi; sumber dan tanggal tampil; fallback bila tidak ada data | Set uji emas | 0 klaim tanpa sumber di set uji emas | S5 | R0 | Usulan | dok. §10.1; S5 A-01 |
| NFR-AI-02 | Seluruh kasus prompt injection ditolak (teks bebas pemilik tidak memengaruhi netralitas) | Set uji injeksi bertahap (A-12) | 100% injeksi ditolak | S5 | R0 | Usulan | S5 A-01 (NFR-AI-02); audit AUD-06 |
| NFR-AI-03 | Validator per klaim: `fact_id` valid, angka/jam/harga cocok; klaim gagal dibuang (bukan seluruh jawaban), dicatat `validator_fail` | Tes validator + mutation testing (alat belum diverifikasi) | — | S5 | R0 | Usulan | S5 FR07 (NFR-AI-03); audit AUD-02 |
| NFR-AI-04 | Netralitas: jawaban organik tidak diurutkan berdasarkan status bayar tenant; 0 atribut komersial di jalur pipeline | Tes arsitektur (NFR-L-AI-04) | 0 atribut komersial | S5 | R0 | Usulan (prinsip) | dok. §10.10; A-09; Q-17 |
| NFR-AI-05 | Tingkat penolakan validator karena format dilaporkan dari baseline uji | Pengukuran berkala | Baseline [Belum ditetapkan; dari uji] | S5 | R0 | Usulan | S5 §9 (NFR-AI-05) |
| NFR-AI-06 | Set uji emas sebagai fixture repo dengan LLM di-mock; kategori jawab/tidak tahu/stale/injeksi/lintas bahasa | Eksekusi suite | Minimal 30 kasus [Usulan; angka tanpa dasar data; AUD-12] | S5 | R0 | Usulan | audit AUD-12; A-20 |
| NFR-AI-07 | Cache jawaban demo dikunci `corpus_version` (jawaban basi tidak disajikan) | Uji ganti korpus | — | S5 | R0 | Usulan | A-25; audit AUD-11 |
| NFR-AI-08 | Klaim "pemandu resmi/berlisensi" dilarang di semua teks produk | Sweep teks UI/copy | 0 kemunculan | S5 | R0 | Usulan | dok. §10.4; S5 (NFR-AI-08) |
| NFR-AI-09 | Multi-giliran stateless di server: N = 3 pasangan konteks {teks, listing_id} dibawa klien; tidak ada baris chat tanpa retensi aktif | Tes I-8, KV-12 | N = 3 [Asumsi; D1] | S5 | R0 | Usulan | D1 decision log 2026-12-05; S5 A-02 |
| NFR-AI-10 | Hanya teks LLM yang tervalidasi ditampilkan; angka/jam/harga tidak diterjemahkan LLM (lihat NFR-I18N-03) | Uji renderer + validator | — | S5 | R0 | Usulan | S5 §11 Jangan; guide/05 |
| NFR-AI-11 | Fallback "tidak tahu" (berbahasa penanya, arahan bertanya langsung) hanya bila tidak ada satu pun nilai tercatat; pengetahuan umum LLM tidak masuk | Set uji emas | — | S5 | R0 | Usulan | S5 FR09; US-45; A-14 |
| NFR-AI-12 | Nol pelanggaran aturan grounded pada set uji multi-giliran (rujukan, drift, injeksi bertahap, konteks > 3) | Set uji multi-giliran | 0 pelanggaran | S5 | R0 | Usulan | S5 A-02 (NFR-AI-12) |
| NFR-AI-13 | **Akses AI Guide (D2 FINAL 2026-12-05; Keputusan pemilik via sesi 2026-12-05).** AI Guide HANYA dapat digunakan oleh pengguna yang **SUDAH LOGIN** (akun `user_ref`, Google login dulu — S2/P-08c; email OTP kedua). **Tidak ada akses anonim/tamu ke AI Guide.** Kunci kuota = `user_ref` per akun; `429` + `Retry-After` saat terlampaui (KV-04); tanpa sesi = 401 `auth_required` (NFR-L-AI-01 berlaku penuh). `ip_hash` hanya rate-limit penyalahgunaan (abuse protection), bukan lapisan kuota. Resolusi D2 versi anonim sesi sebelumnya DITOLAK pemilik | Uji kuota per-akun (429); uji 401 tanpa sesi; uji rate-limit IP terpisah dari kuota | Angka kuota [Belum ditetapkan; Q-29a, Q-32; config, bukan hardcode] | S5, S2 | R0 | Usulan | D2 FINAL decision log 2026-12-05; 00-konvensi rev 0.3 §3/§4; audit AUD-04 + Catatan D2; S5 Catatan D2; NFR-L-AI-01 |

**NFR-lokal AI (⚑, didefinisikan S5 rev 0.3, diakui di sini):** NFR-L-AI-01 (login wajib, 401 — **berlaku penuh sejak D2 FINAL 2026-12-05**, penanda "ditimpa D2" dihapus; lihat NFR-AI-13), NFR-L-AI-02 (allowlist host tautan peta), NFR-L-AI-03 (fail-closed bila konfigurasi kuota kosong atau penyimpanan gagal), NFR-L-AI-04 (tes arsitektur menolak atribut komersial di jalur AI), NFR-L-AI-05 (bila `show_hard_stale` tidak terkonfigurasi, nilainya false — fail-closed, selaras NFR-L-AI-03).

### 2.11 COST — Biaya dan kuota (5)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-COST-01 | Kuota dasar AI per identitas per hari (Asia/Jakarta), disimpan atomik | Tes kuota + konkurensi | Default 20/hari [Asumsi; guide/02; config `malang.ai.daily_quota`] | S5 | R0 | Usulan | guide/02 AK-09; A-06a |
| NFR-COST-02 | Budget harian global (circuit breaker): saat terlampaui, mode degradasi ke pencarian direktori tanpa AI, `outcome = degraded_quota` | Uji pelampauan budget | 200/hari [Usulan; Q-42 default, dicatat D5] | S5 | R0 | Usulan | S5 A-06a; 00-konvensi §4 |
| NFR-COST-03 | Biaya per percakapan diukur sebelum demo | Log API uji coba (Q-04) | [Tidak diketahui] sampai log tersedia | S5 | R0 | Usulan | S5 A-06a; Q-04 |
| NFR-COST-04 | Harga per token dan parameter penyedia di konfigurasi, bukan di kode | Inspeksi konfigurasi | — | S5 | R0 | Usulan | S5 (NFR-COST-04); Q-04 |
| NFR-COST-05 | Tidak ada panggilan LLM setelah batas kuota/budget terlampaui; `quota_remaining` dikembalikan di setiap respons | Uji batas | 0 panggilan LLM pasca-batas | S5 | R0 | Usulan | S5 A-06a; US-33 |

### 2.12 COMP — Kepatuhan (5)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-COMP-01 | Pendaftaran PSE sebelum peluncuran publik penuh | Cek daftar PSE | — | semua | R0+ | Usulan | katalog §A11; dok. §14 |
| NFR-COMP-02 | Kepatuhan UU PDP 27/2022 dan PP 33/2026 (berlaku 16 Jan 2027) | Tinjauan ahli hukum | Pasal spesifik [belum diverifikasi; verifikasi ke sumber resmi] | semua | R0+ | Usulan | dok. §14 [Fakta-sekunder] |
| NFR-COMP-03 | Kepatuhan UU ITE pada konten dan moderasi (saat modul pelaporan diaktifkan) | Tinjauan ahli hukum | — | S7+ (dibekukan) | R1+ | Usulan | katalog §A11; K-9 |
| NFR-COMP-04 | Kontrak, rekening, pembayaran, badan usaha, PSE membutuhkan pendamping dewasa (anggota tim ada yang di bawah 18 tahun; Q-02) | Cek dokumen kontrak | — | S6 | R1+ | Usulan | KATALOG_STANDAR §2; Q-02 |
| NFR-COMP-05 | Data kesehatan/diagnosis tidak dikumpulkan; pemberitahuan privasi tampil di UI chat | Uji masukan kesehatan di chat | 0 data diagnosis tersimpan | S5 | R0 | Usulan | audit AUD-07; E-2; US-35 |

### 2.13 DEV — Pengembangan (4)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-DEV-01 | Set uji emas dan regresi sebagai fixture di repo (testability AI) | CI menjalankan suite | — | S5 | R0 | Usulan | audit AUD-12; A-20 |
| NFR-DEV-02 | CI menjalankan tes otomatis (unit/integrasi/e2e) setiap perubahan; regresi terdeteksi | Pipeline CI | Cakupan [Belum ditetapkan] | semua | R0 | Usulan | prompt S1 (CI); S5 §9 |
| NFR-DEV-03 | Semua key konfigurasi proyek ditaruh di `config/malang.php` (satu pintu), nilai rahasia di env | Inspeksi konfigurasi | — | semua | R0 | Usulan | guide/02 (NFR-DEV-03) |
| NFR-DEV-04 | SEO teknis dasar pada halaman publik direktori (meta, robots, sitemap) | Audit SEO teknis | — | S4 | R0 | Usulan | prompt S1 (SEO teknis) |

### 2.14 RESIL — Ketangguhan (2)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-RESIL-01 | Degradasi: bila LLM/k_quota gagal atau budget habis, AI Guide turun ke pencarian direktori (bukan halaman error) | Uji matikan LLM / habiskan budget | — | S5 | R0 | Usulan | S5 A-24 (NFR-RESIL-01); AUD-04 |
| NFR-RESIL-02 | Fail-closed pada kuota: konfigurasi kuota kosong atau penyimpanan penghitung gagal → permintaan AI ditolak, bukan dilayani tanpa batas | Uji konfigurasi kosong | — | S5 | R0 | Usulan | NFR-L-AI-03 (S5 rev 0.3) |

### 2.15 INT — Integrasi eksternal (3)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-INT-01 | Arah/navigasi memakai tautan Google Maps URLs dari koordinat listing (bukan langkah rute LLM); host tautan peta di-allowlist (NFR-L-AI-02) | Uji buka tautan di Android, iOS, desktop sebelum demo | — | S5, S4 | R0 | Usulan | D3 decision log; Q-58; Q-48 ditutup |
| NFR-INT-02 | Peta memakai OpenStreetMap (Leaflet) sesuai prinsip hybrid | Uji render peta | — | S4 | R0 | Dasar Final (prinsip) | dok. §11 |
| NFR-INT-03 | LLM API via fasilitas Biru Kreatif; batas kuota dan kejelasan IP wajib dikonfirmasi | Cek perjanjian/Q-29 | Batas kuota [Tidak diketahui; Q-29] | S5 | R0 | Usulan | dok. §11 [Klaim-pihak]; Q-29 |

### 2.16 MNT — Pemeliharaan (2)

| ID | Persyaratan | Metode verifikasi | Ambang (berlabel) | Modul | R0/R1+ | Status | Bukti |
|---|---|---|---|---|---|---|---|
| NFR-MNT-01 | Daftar periksa prasyarat versi (Laravel/PHP, engine DB, driver cache/queue, penyedia/model LLM, akses migrasi) diisi sebelum migrasi ke demo/produksi | Review daftar periksa | Semua versi [Tidak diketahui; AUD-14; cek `composer.json`] | semua | R0 | Usulan | audit AUD-14; A.8 |
| NFR-MNT-02 | Konvensi ID lintas dokumen dijaga: ID tidak dipakai ulang, ID baru lanjut nomor tertinggi (Q-59, US-55, A-27, AK-05, NFR-L-AI-05) | Sweep ID saat S99 | — | semua | R0 | Usulan | PANDUAN rev 0.2; KATALOG_STANDAR §2 |

## 3. Matriks NFR × modul (ringkas)

| Modul | NFR utama R0 |
|---|---|
| S2 Akun | SEC-01..05, 07, 08; PRIV-01, 02, 03, 07, 08, 10, 11; AUD-03, 04; A11Y-01; DEV-03 |
| S3 Admin | SEC-08; AUD-01; AVAIL-02, 03; OBS-01; MNT-01 |
| S4 Direktori | A11Y-01, 02; DATA-02, 04, 05, 06, 08; AUD-01, 05; I18N-01, 04; INT-02; DEV-04 |
| S5 AI Guide | AI-01..13 (+L-AI-02..05); DATA-01..03, 06, 07; PRIV-04..07, 09..11; COST-01..05; RESIL-01, 02; PERF-02, 03; OBS-01..03; A11Y-02, 03; I18N-01..04; INT-01 |
| S6 Tenant | DATA-05; COMP-04 (R1+) |
| S10 Notifikasi | — (dibekukan pasca-demo; K-9) |
| Semua | A11Y-01; PRIV-04; SEC-02; DEV-02, 03; COMP-01, 02; OBS-01; MNT-01, 02 |

## 4. Glosarium lintas modul

- **`user_ref`**: pseudonim kuota akun = hex(HMAC-SHA256(kunci env, ID akun)); rotasi [Q-63, open].
- **`ip_hash`**: hash IP tanpa PII; **hanya rate-limit penyalahgunaan (abuse protection), bukan kunci kuota** (D2 FINAL 2026-12-05, AUD-04). Kunci kuota satu-satunya = `user_ref`.
- **`show_hard_stale`**: saklar konfigurasi tampilnya data hard-stale; default false (D4).
- **Soft-stale / hard-stale**: tampil berperingatan / dianggap tidak ada data (AUD-03, NFR-DATA-01).
- **`corpus_version`**: versi korpus fakta; kunci cache jawaban (A-25).
- **`ai_visible`**: flag fakta yang boleh masuk konteks LLM (AUD-06).
- **Budget global**: circuit breaker harian panggilan LLM (AUD-04, NFR-COST-02).
- **Set uji emas**: fixture regresi RAG dengan LLM di-mock (AUD-12, NFR-AI-06).

## 5. Lint mandiri (hasil)

1. ID unik: **lolos** (82 ID, tidak ada duplikat; penomoran asli tidak diketahui — risiko bentrok ditandai untuk S99). 2. Setiap Must+R0 punya T2 atau Ditahan: **N/A** (bukan katalog fitur; T2 dipegang katalog modul). 3. 5 kategori AC: **N/A** (AC milik katalog modul; NFR memakai kolom metode verifikasi). 4. Setiap angka berlabel: **lolos** (spot-check: TTL [Asumsi], 20/hari [Asumsi], 200/hari [Usulan Q-42], 30 kasus [Usulan], 2× hard TTL [Asumsi], 32 byte [Usulan], ≥5 byte—tidak ada; angka wisatawan tidak dipakai). 5. Tidak ada Usulan tertulis Final: **lolos** (Final hanya dikutip: I18N-01, INT-02, AVAIL-03 rujukan). 6. Semua lensa terisi: **lolos** (16 kategori; L1..L9 tercakup lewat kategori dan matriks). 7. Dependensi tidak siklik dan tidak menunjuk rilis lebih akhir: **lolos** (NFR-COMP-03/04, PRIV-09 ditandai R1+/R0+ sesuai pembekuan dan Q-29). 8. PII ditandai: **lolos** (PRIV-02, PRIV-11, OBS-01, S5 §7 rujukan). 9. Nama berkas sesuai tabel alias §1 KATALOG_STANDAR: **lolos**. 10. Konflik antar berkas dilaporkan: **lolos** (lihat §6).

## 6. Konflik dan hutang spesifikasi

- **D2 FINAL vs resolusi D2 sesi sebelumnya:** resolusi D2 pertama sesi 2026-12-05 (anonim + `ip_hash`) DITOLAK pemilik; D2 FINAL (login-only) menguatkan arah asli catalog\S2-akun.md rev 0.1 dan NFR-L-AI-01 ("login wajib") — keduanya kini koheren dengan NFR-AI-13 (SUDAH LOGIN, tanpa anonim). KS5-11 kembali "mengikuti D2 akun wajib"; anotasi "Catatan D2 2026-12-05" ditempel di docs\product (US-19/US-40/US-48, AK-01).
- **D4 vs AUD-03:** D4 membuka pengecualian tampil hard-stale bila saklar aktif; konflik KS5-12 tercatat, perilaku default tetap AUD-03.
- **NFR-I18N-04 lama:** penafsiran asli "bahasa lain R1+" (S5 KS5-6) ditimpa keputusan Final A-03 (best effort berlabel; D5/Q-53); direkonstruksi sebagai NFR-I18N-02.
- **Isi asli NFR-DATA-08 tidak diketahui**; direkonstruksi dari AUD-15 dengan penanda.
- **Bentrok nomor dengan berkas asli S1 tidak bisa diperiksa** (berkas hilang); S99 wajib sweep.
- Ambang yang belum ditetapkan (latensi, kuota, TTL sesi, cakupan, target ketersediaan) menunggu: uji beban (Q-29a), Q-32, Q-04, Q-30.
- Pemicu patch berikutnya: ratifikasi Hisyam atas D1–D5; hasil uji K2/K3/K5; log API uji coba (Q-04).

## 7. Pemblokir (DoR global)

| Pemblokir | Klasifikasi | Default kerja | Pemicu tinjau ulang |
|---|---|---|---|
| Retensi data percakapan (Q-30) | Sulit dibalik | Fail-closed: pencatatan chat mati sampai kebijakan ada (I-8) | Keputusan ahli hukum |
| Tingkat OWASP ASVS | Dapat dibalik | ASVS tidak diklaim; OWASP Top 10 + Top 10 for LLM sebagai daftar periksa (belum diverifikasi) | Penetapan level |
| Angka kuota dan biaya | Dapat dibalik | Semua [Belum ditetapkan], di konfigurasi (NFR-COST-04) | Log API uji coba (Q-04) |
| Perangkat/jaringan pengguna | — | [Tidak diketahui] | Uji prototipe K2/K3 |

## 8. DoD global S1

Dokumen ini dianggap selesai bila: (1) setiap katalog modul (S2..S11) merujuk ID di sini, bukan NFR-lokal baru; (2) tidak ada angka ambang tanpa label; (3) konflik D2/D4 sudah tercatat di decision log (sudah, 2026-12-05); (4) S99 sweep bentrok ID.

## 9. Changelog

| Rev | Tanggal | Pemicu | Perubahan |
|---|---|---|---|
| 0.1-rekon.1 | 2026-12-05 | FEAT-101: Revisi D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05) | NFR-AI-13 login-only (SUDAH LOGIN, tanpa anonim, kuota `user_ref` saja); NFR-PRIV-03 (`ip_hash` = abuse protection, bukan kunci kuota); NFR-PRIV-10 cakupan dipindah ke modul pelaporan US-07; NFR-L-AI-01 berlaku penuh; glosarium `ip_hash`; §6 butir D2 ditulis ulang. Menunggu ratifikasi Hisyam |
| 0.1-rekon | 2026-12-05 | FEAT-004 (berkas asli hilang; PANDUAN §9 catatan #2) | Rekonstruksi penuh dari rujukan silang: 82 NFR, 16 kategori; klausul D4 pada NFR-DATA-01; D2 kanonik pada NFR-AI-13/PRIV-03/PRIV-10; koreksi NFR-I18N (KS5-6); konflik tercatat. Menunggu ratifikasi Hisyam |

## 10. Checkpoint

Selesai: rekonstruksi S1-nfr (82 NFR, 16 kategori) mengikuti D2/D4 kanonik. Berikutnya: S99 sweep bentrok ID NFR; patch S2 mengikuti D2. Keputusan menunggu: ratifikasi Hisyam atas D1–D5 dan pembekuan.
