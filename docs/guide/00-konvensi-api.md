---
doc: guide/00-konvensi-api
modul: Konvensi API global (dirujuk semua kartu fitur)
rev: 0.3
tanggal: 2026-12-05
status: Usulan (belum diperiksa Hisyam); direkonstruksi + dipatch D2 FINAL (login-only) oleh sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam
sumber-dibaca: PANDUAN_GUIDE_DEVELOPER §3, §5, §6; docs\tech\audit-teknis-schema.md v0.2 (§A.4.1 invarian, §A.4.3 kolom, §A.5 alur AI Guide, §B.5 API, §B.6 tingkat risiko, AUD-02, 04, 06, 09, 11); dokumentasi_proyek_malang_city_v1_3.md (§9, §10, §11); decision log D2 FINAL 2026-12-05 (login-only; Keputusan pemilik via sesi 2026-12-05; menunggu ratifikasi Hisyam)
kesiapan: Bersyarat (Q-34, Q-07; lihat §9)
---

> **Catatan rekonstruksi (2026-12-05).** Berkas ini (rev 0.1, dulu `API-guide.md`) terserang kerusakan karakter sistematis (substitusi huruf, pola yang sama dengan prompts\S1/S3/S6/S8/S9/S11/S99 dan S4 sebelum direkonstruksi; lihat findings FEAT-002). Direkonstruksi penuh secara deterministik lalu dipatch D2 pada sesi 2026-12-05. Konten asli tidak ditulis ulang secara sembarangan: setiap bagian didekode dari teks korup, lalu §3/§4 diperbarui sesuai D2. Pembaca dianjurkan memverifikasi bagian kritis. — Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam.

# 1. Ruang lingkup dan status

- Dokumen ini hanya merangkum prinsip API dari audit v0.2 §B.5 dan PANDUAN §5 menjadi aturan yang bisa diuji. Tidak ada persyaratan baru di §2 sampai §7. Hukum baru hanya di §8 sebagai "Usulan tambahan".
- Seluruh isi berstatus **Usulan**. Gaya API (REST contract-first atau monolit tanpa API publik) ada di Q-34 [Open question], dan stack frontend ada di Q-07. Bila Q-34 = monolit tanpa API publik, dokumen ini hanya berlaku untuk `/guide` (pemicu tinjau ada di audit §B.5).
- Permukaan API yang diasumsikan, dari audit §B.5: `listings`, `guide/messages`, `change-requests`, `health`, sekitar 8 sampai 10 endpoint [Asumsi: alasan ukuran kecil untuk 25–30 listing; validasi: dihitung saat ENDPOINTS.md (#8) selesai; pemilik: Hisyam]. Dokumen ini **tidak mendefinisikan endpoint**. Path dan metode rinci ditulis di kartu modul.
- Nomor RFC, OWASP, dan standar yang dirujuk di bawah **belum diverifikasi** ketersediaan dan versinya.

# 2. Konvensi (tiap butir bisa dirujuk kartu sebagai KV-xx)

| ID | Aturan | Dasar | Cara uji |
|---|---|---|---|
| KV-01 | Semua path di bawah `/v1`. Perubahan hanya aditif (field baru, enum baru yang diperlakukan klien sebagai "tidak dikenal"). Perubahan yang merusak = `/v2`. | PANDUAN §5; audit §B.5 | Contract test; diff schema di CI |
| KV-02 | API publik = REST tipis. Admin = rute web monolit, bukan bagian `/v1`. | PANDUAN §5 [bergantung Q-34] | Daftar rute: tidak ada rute admin di `/v1` |
| KV-03 | Error memakai format problem-details. Nomor RFC: **belum diverifikasi** (audit menyebut RFC 9457; verifikasi sebelum dipakai di dokumen kontrak). Isi error tidak memuat data pengguna, teks pertanyaan, atau jejak stack. | audit §B.5 | Tes: schema error dan tidak ada PII di keluaran error |
| KV-04 | Kuota habis memakai `429` dan header `Retry-After`. Lihat §4 untuk batas kuota identitas dan budget global. | audit §B.5, AUD-04 | Tes kuota habis |
| KV-05 | POST yang memotong kuota atau menulis data wajib `Idempotency-Key`. Semantik di §5. | PANDUAN §5 | Tes: dua kirim sama, kuota terpotong sekali |
| KV-06 | Uang = integer rupiah. Waktu di API = ISO 8601 dengan offset. Waktu di DB = UTC. Jam operasional = TIME lokal WIB dengan flag lewat tengah malam. | I-6; audit §B.5 | Tes serialisasi |
| KV-07 | Paginasi kursor. Detail di §6. | PANDUAN §5 | Tes kursor |
| KV-08 | Tidak ada PII atau token otorisasi di URL (path maupun query). Otorisasi dicek per objek. | PANDUAN §5; audit §B.5 | Tes otorisasi per objek (ID milik orang lain → ditolak); penunjuk log akses |
| KV-09 | Tanpa streaming di P0. Validator (I-2) butuh jawaban utuh sebelum klaim tampil. Duplikat dibalik. | PANDUAN §5; audit §B.5 | Tes: respons guide tidak berbentuk stream |
| KV-10 | Setiap respons guide memuat `sources[]` (dirender server dari DB, I-2), `freshness`, `outcome` (enum stabil), dan `quota_remaining`. | audit §B.5, I-2, US-33 | Contract test |
| KV-11 | Konten teks dari pemilik usaha tidak pernah masuk `ai_visible` tanpa persetujuan kurator. API tidak boleh menyebar tulisan langsung ke fakta atau ke klien publik. | I-7, AUD-06, AUD-09 | Tes: `change-requests` hanya memuat baris `pending` |
| KV-12 | Pencatatan chat mati (fail-closed) bila retensi belum dikonfigurasi, dan API tetap berfungsi. | I-8 [Q-30] | Tes: konfigurasi retensi kosong → tidak ada baris `ai_messages` |

# 3. Kredensial dan otorisasi per kelompok endpoint

| Kelompok | Kredensial | Catatan |
|---|---|---|
| `listings` (baca) | Tanpa login [Usulan; sesuai akses tanpa login, AK-01] | Hanya listing `published` yang lolos set minimum (I-1). Data uji (`is_dummy`) tidak pernah muncul di produksi (AUD-10). |
| `guide/messages` | **D2 FINAL (2026-12-05): WAJIB LOGIN.** AI Guide HANYA dapat digunakan oleh pengguna yang **SUDAH LOGIN** — kredensial `user_ref` (Google login dulu, S2); **tanpa jalur anonim** (akses anonim ditolak dengan 401 `auth_required`) | Identitas (dan kunci kuota) = `user_ref` dari sesi login (AUD-04 + Catatan D2 di §4). `ip_hash` hanya rate-limit penyalahgunaan, bukan kuota (NFR-PRIV). |
| `change-requests` | Token sekali pakai per usulan (`token_hash`) | Konflik dengan KV-08: lihat §7 butir 1. |
| `health` | Tanpa kredensial | Tanpa PII, tanpa versi library, tanpa rincian infrastruktur [Usulan tambahan, §8]. |

# 4. Kuota dan degradasi

Tiga lapis (audit AUD-04, diperbarui D2 2026-12-05) [Usulan; angka semuanya **[Belum ditetapkan]**, config, bukan hardcode; bergantung Q-04, Q-29a, Q-32]:

| Lapis | Kunci | Saat terlampaui |
|---|---|---|
| Kuota identitas — akun | `user_ref` | `429` + `Retry-After` (KV-04); respons memuat `quota_remaining = 0` |
| Rate-limit IP (abuse protection) | `ip_hash` | `429` + penolakan laju, BUKAN kuota; hanya pembatas banjir/penyalahgunaan, longgar terhadap NAT hotel (AUD-04); tidak pernah dipakai sebagai lapisan kuota |
| Budget harian global (circuit breaker) | global | Mode degradasi ke pencarian direktori tanpa AI; `outcome = degraded_quota` |

- `quota_remaining` dikembalikan di setiap respons guide (US-33: pengguna tidak kehabisan tanpa peringatan).
- **Ambiguitas:** audit menyebut kuota habis = `429`, dan budget habis = mode degradasi, tetapi tidak menyebut kode HTTP mode degradasi. Lihat §7 butir 2.

**Catatan D2 (2026-12-05; D2 FINAL).** **D2 FINAL (revisi 2026-12-05; menimpa resolusi D2 sesi sebelumnya):** AI Guide HANYA dapat digunakan oleh pengguna yang **SUDAH LOGIN**. Tidak ada akses anonim/tamu ke AI Guide. Kunci kuota = `user_ref` per akun (Google login dulu, S2/P-08c; email OTP kedua). IP rate-limit (`ip_hash`, hash tanpa PII) boleh dipertahankan HANYA sebagai proteksi penyalahgunaan (abuse protection), BUKAN lapisan kuota; tidak ada kuota berbasis `ip_hash`. Direktori `listings` tetap dapat dibaca tanpa login. Konsekuensi: US-19/US-40/AK-01 dan kanal QR Digital Concierge (T-10/K5/US-48) kini mengharuskan tamu login setelah memindai QR; friksi lansia/tamu = risiko terukur KRITIS (Q-59, uji K2/K3/K5). Sejarah singkat: resolusi D2 pertama sesi 2026-12-05 sempat mencatat lapis anonim berkuota `ip_hash` (menimpa P-08c) — **DITOLAK pemilik** dan diganti D2 FINAL ini. Lapis lama "kuota sesi dengan kunci token sesi bertanda tangan" dari AUD-04 rev 0.2 tetap tidak dipakai; `session_token_hash` pada audit §A.4.3 menjadi konteks historis. Angka kuota per-akun **[Belum ditetapkan]**. Atribusi: **Keputusan pemilik via sesi 2026-12-05** (pemilik mengonfirmasi langsung; ratifikasi formal Hisyam menyusul).

# 5. Idempotensi (`Idempotency-Key`)

Perilaku di bawah ini adalah penafsiran satu baris sumber di PANDUAN §5 [Usulan; detail Asumsi]:

- Kunci dikirim klien. Keunikan: (identitas kuota, kunci). Kirim ulang dengan kunci sama dan isi sama mengembalikan respons tersimpan dan **tidak memotong kuota lagi**.
- Kunci sama dengan isi berbeda ditolak (kode error spesifik, bukan eksekusi ulang). Kode yang dipakai ditetapkan di kartu A-01 [Belum ditetapkan].
- Masa berlaku kunci: **[Belum ditetapkan]**. [Asumsi: cukup panjang untuk percobaan ulang di jaringan lemah, cukup pendek agar penyimpanan tidak membengkak; validasi: ukur pola percobaan ulang saat uji prototipe; pemilik: Hisyam].
- Kirim ulang yang mengembalikan respons tersimpan tidak boleh membuat baris `ai_messages` lagi.

# 6. Paginasi

- Kursor buram (opaque), parameter `cursor` dan `limit`. Respons memuat kursor berikutnya, atau tidak ada bila halaman habis.
- Urutan harus deterministik dan stabil (tidak bergantung urutan insert). Kursor kedaluwarsa atau tidak valid ditolak dengan error spesifik, tidak otomatis mulai dari awal.
- `limit` bawaan dan maksimum: **[Belum ditetapkan]**.

# 7. Konflik dan ambiguitas antarberkas (dilaporkan, tidak diselesaikan diam-diam)

1. **Token di URL vs tautan sekali pakai.** PANDUAN §5 dan KV-08 melarang token otorisasi di URL. AUD-09 menyebut pemilik usaha memakai "tautan sekali pakai" ke `change_requests`, dan tautan lazimnya memuat token. *Opsi:* (a) token di fragmen URL (`#...`, tidak dikirim ke server) dibaca halaman lalu dikirim lewat header atau body; (b) token di path atau query, melanggar KV-08; (c) kode pendek yang dimasukkan manual, lebih umum tetapi lebih berat bagi pemilik usaha. *Usulan default:* (a), **belum diverifikasi** terhadap perilaku peramban dan alat analitik/log, dan perlu diperiksa keamanannya (kategori OWASP API: verifikasi versi). Klasifikasi: dapat dibalik selama belum ada tautan yang siap dibagikan ke pemilik. Kartu `change-requests` tetap Bersyarat sampai ini diputuskan.
2. **Kuota habis = `429`, budget global = mode degradasi.** Kode HTTP mode degradasi tidak ditentukan. *Opsi:* (a) `200` dengan `outcome = degraded_quota` dan hasil pencarian direktori; (b) `429` untuk semuanya dengan tautan ke pencarian direktori. *Usulan default:* (a) untuk budget global (kegagalan bukan kesalahan pengguna), `429` untuk kuota identitas. Alasan: menjaga pengalaman tamu hotel (K5/T-10) dan demo. Klasifikasi: dapat dibalik. Dikutip sebagai Q-42 (§9).
3. **Gaya API bergantung Q-34 dan Q-07.** Bila Inertia dipilih dan tidak ada klien eksternal sebelum demo, audit §B.5 menyarankan OpenAPI hanya untuk `/guide`. Seluruh KV tetap berlaku untuk `/guide`; KV untuk `listings` dan `change-requests` bisa tertunda.
4. **Rilis R0 dan kanal perantara.** Digital Concierge (T-10, US-48) berstatus Usulan P1 di dokumen v1.3, tetapi panduan wawancara K5-08 menguji tautan/QR sebelum demo. Konvensi tidak membuat endpoint khusus; kartu A-01 menunggu usul rujukan lewat `referral_sources` (audit §A.4.3). Bila rujukan masuk lewat parameter URL, parameter itu hanya kode, tanpa PII (KV-08).

# 8. Usulan tambahan (di luar sumber; boleh ditolak tanpa merusak §2 sampai §7)

| ID | Usulan | Alasan | Bergantung |
|---|---|---|---|
| UT-1 | Setiap respons memuat `request_id`, dan nilainya sama dengan yang dicatat di `audit_logs.request_id`. | Penelusuran tanpa PII; audit sudah punya kolom itu. | Q-34 |
| UT-2 | `Accept-Language` atau parameter `locale` ∈ {id, en}; konten tanpa terjemahan jatuh ke Indonesia dengan penanda "terjemahan otomatis" bila mesin (W-09; `listing_translations.origin`). | Selaras `ai_conversations.locale` dan label wajib terjemahan mesin. | W-09 |
| UT-3 | Kebijakan CORS dan header keamanan standar ditulis di kartu infrastruktur, bukan per endpoint. Daftar header spesifik: **belum diverifikasi** terhadap panduan OWASP. | Menghindari konfigurasi ad hoc di tiap modul. | S1 (SEC) |
| UT-4 | `health` hanya mengembalikan status dan waktu server; tidak menyertakan versi PHP/Laravel atau nama engine DB. | Mengurangi permukaan serangan. | Q-34 |
| UT-5 | Daftar `type` error khusus fitur dikumpulkan di `ENDPOINTS.md` (#8) agar tidak bentrok. | Mencegah kode error ganda antar kartu. | #8 |

# 9. Open question dan hutang

- **Q-42 (usulan):** kode HTTP dan bentuk respons saat budget harian global habis (mode degradasi). Default: `200` + `outcome = degraded_quota`. Dapat dibalik.
- **Q-43 (usulan):** bentuk tautan sekali pakai untuk `change-requests` (fragmen URL, kode pendek, atau lainnya; lihat §7 butir 1). Beririsan dengan Q-41 (kanal pengiriman tautan). Dapat dibalik sebelum tautan pertama dibagikan.
- **D2 FINAL (2026-12-05):** angka kuota **hanya per-akun** (`user_ref`; Google login dulu); tidak ada jalur anonim dan tidak ada kuota berbasis identitas anonim (DITOLAK pemilik). `ip_hash` hanya rate-limit penyalahgunaan. Nilai pasti per-akun **[Belum ditetapkan]**; ditetapkan lewat config; Q-32 masih terbuka untuk nilai pastinya.
- Nilai kuota, masa berlaku `Idempotency-Key`, `limit` paginasi: **[Belum ditetapkan]**; ditetapkan dari config dan baseline uji.
- Nomor RFC problem-details dan versi OWASP API Security: **belum diverifikasi**.

# 10. Cara kartu modul memakai dokumen ini

Kartu cukup menulis "Ikuti `00-konvensi-api` KV-01..KV-12" lalu hanya mencantumkan yang menyimpang atau spesifik. Kartu tidak menyalin ulang aturan. Kolom "Error" di kartu hanya memuat kode spesifik fitur (PANDUAN §6). Tingkat risiko dokumen ini: **1** untuk KV-04, KV-05, KV-08, KV-11 (wajib ditegakkan manusia), **2** untuk sisanya.

# 11. Lint mandiri

| Butir | Hasil |
|---|---|
| ID unik, tidak ada pemakaian ulang (KV-01..12, UT-1..5; Q-42, Q-43 di atas Q-41) | Lolos |
| Tidak ada Usulan tertulis Final | Lolos |
| Setiap angka atau ambang berlabel | Lolos: semua nilai kuota, masa berlaku, dan `limit` ditandai [Belum ditetapkan]; "sekitar 8–10 endpoint" ditandai Asumsi |
| Tidak ada endpoint di luar audit §B.5 | Lolos: hanya nama kelompok, tanpa path |
| Persyaratan baru tidak masuk §2–§7 | **Sebagian**: §5 (semantik idempotensi) dan §6 (aturan urutan kursor) adalah penafsiran satu baris sumber; ditandai Usulan, boleh dipungkas |
| Rujukan RFC dan OWASP | Ditandai belum diverifikasi |
| Konflik antarberkas dilaporkan | Lolos: §7 butir 1–4 |

# 12. Changelog
| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.3 | 2026-12-05 | **Revisi D2 FINAL (login-only; Keputusan pemilik via sesi 2026-12-05):** AI Guide hanya untuk pengguna SUDAH LOGIN, kuota ketat per akun `user_ref`; tanpa akses anonim. §3 `guide/messages` kredensial = WAJIB LOGIN; §4 baris "Kuota identitas — anonim (`ip_hash`)" diganti "Rate-limit IP (abuse protection)" — 429 penolakan laju, BUKAN kuota; blok Catatan D2 ditulis ulang (sejarah: lapis anonim pernah dicatat lalu DITOLAK pemilik); §9 kuota hanya per-akun. Listings tetap publik (tanpa login). Menunggu ratifikasi Hisyam |
| 0.2 | 2026-12-05 | Rekonstruksi penuh dari berkas korup (substitusi karakter sistematis; lihat Catatan rekonstruksi) + patch D2: kuota identitas `user_ref` (akun) + `ip_hash` (anonim) menggantikan lapis token sesi anonim (§3, §4, Catatan D2); referensi diperbarui ke path hasil restrukturisasi. Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam |
| 0.1 | 2026-11-26 | Awal: KV-01..12, kuota, idempotensi, paginasi, konflik, usulan tambahan |
