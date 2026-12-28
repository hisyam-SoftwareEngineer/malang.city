# CHANGELOG

**CHANGELOG.md adalah tempat pencatatan TUNGGAL setiap perubahan dokumentasi berikutnya.** Setiap sesi yang mengubah berkas dokumentasi proyek wajib menambahkan entri di berkas ini (format Keep a Changelog; Bahasa Indonesia). Semua keputusan berstatus [Usulan] sampai diratifikasi Hisyam, kecuali yang dicatat sebagai Keputusan pemilik via sesi 2026-12-05.

## [docs] v1.4 - 2026-12-05 (reorg-2026-12-05 + reorg-cont-2026-12-05)

### a. Restrukturisasi folder + tabel mapping lama → baru

Struktur baru: `docs\{product,tech,research,archive}`, `prompts\`, `catalog\`, `guide\`, `patches\`; dokumen induk, KATALOG_STANDAR, PANDUAN, PROJECT_STATE, dan CHANGELOG tetap di root. 12 berkas usang + isi `old\` diarsipkan ke `docs\archive\` (tanpa hard-delete).

Pemindahan (tabel dari plan reorg-2026-12-05 Item 1–2):

| Dari (lama) | Ke (baru) |
|---|---|
| `katalog_fitur_lengkap_malang_city_v1_1.md` | `docs\product\katalog-fitur.md` |
| `user_stories_malang_city_v1_1.md` | `docs\product\user-stories.md` |
| `audit_teknis_ekonomi_dan_schema_malang_city_v0_2.md` | `docs\tech\audit-teknis-schema.md` |
| `panduan_wawancara_dan_observasi_malang_city_v1_1.md` | `docs\research\panduan-wawancara.md` |
| `panduan_wawancara_observasi_malang_city_v1.md` | `docs\research\skrip-wawancara-v1.md` |
| `lembar_catat_wawancara_malang_city_v1.md` | `docs\research\lembar-catat.md` |
| `deepseek_markdown_20261123_cea55a.md` | `docs\templat-sesi-lintas-ai.md` |
| `NFR.md` | `prompts\S1-nfr.prompt.md` |
| `AI_Guide.md` | `prompts\S5-ai-guide.prompt.md` |
| `prompt-S2-akun.md` | `prompts\S2-akun.prompt.md` |
| `Admin__Kepatuhan__Moderasi.md` | `prompts\S3-admin.prompt.md` |
| `Direktori_dan_Wisata.md` | `prompts\S4-direktori.prompt.md` |
| `Tenant_dan_Monetisasi.md` | `prompts\S6-tenant.prompt.md` |
| `Pelaporan_Warga.md` | `prompts\S7-pelaporan.prompt.md` |
| `Ruang_laporan.md` | `prompts\S8-ruang-laporan.prompt.md` |
| `Event_dan_Ticket.md` | `prompts\S9-event-tiket.prompt.md` |
| `Notifikasi.md` | `prompts\S10-notifikasi.prompt.md` |
| `Komunikasi_dan_Transparansi_Data.md` | `prompts\S11-komunitas-data.prompt.md` |
| `Rekonlisiasi.md` | `prompts\S99-rekonsiliasi.prompt.md` |
| `S2-akun.md` | `catalog\S2-akun.md` |
| `S5-ai-guide.md` | `catalog\S5-ai-guide.md` |
| `API-guide.md` | `guide\00-konvensi-api.md` |
| `05-ai-guide (1).md` | `guide\05-ai-guide.md` |
| `02-akun.md` | `guide\02-akun.md` |
| `KATALOG_STANDAR-patch.md` | `patches\KATALOG_STANDAR-v0.2.md` (ditempel; kini `docs\archive\patch\`) |
| `S5-ai-guide-rev0.3-patch.md` | `patches\S5-ai-guide-rev0.3.md` (ditempel; kini `docs\archive\patch\`) |
| `KATALOG-STANDART.md` (typo) | `KATALOG_STANDAR.md` (root; patch v0.2 ditempel) |

Pengarsipan ke `docs\archive\` (dengan README penjelas; jangan dirujuk sebagai sumber kebenaran):

| Dari (lama) | Ke (arsip) |
|---|---|
| `MalangCity-Definition.md` (v1.0) | `docs\archive\MalangCity-Definition-v1.0.md` |
| `05-ai-guide.md` (rev 0.1) | `docs\archive\05-ai-guide-r0.1.md` |
| `AI-guide.md` (S5 rev 0.1) | `docs\archive\AI-guide-r0.1.md` |
| `PANDUAN_GUIDE_DEVELOPER.md` (rev 0.1 lama) | `docs\archive\PANDUAN_GUIDE_DEVELOPER-r0.1.md` |
| `Akun_dan_Identitas.md` (prompt S2 lama pra-D2) | `docs\archive\Akun_dan_Identitas.md` |
| `NFR-guide.md` (fragmen pelacak lama) | `docs\archive\NFR-guide.md` |
| `audit_teknis_dan_schema_db_malang_city_v0_1.md` | `docs\archive\audit_teknis_dan_schema_db_v0_1.md` |
| `keputusan_ekonomi_pemerintah_dan_teknis_malang_city_v0_1.md` | `docs\archive\keputusan_ekonomi_v0_1.md` |
| `old\dokumentasi_proyek_malang_city_v1_1.md` | `docs\archive\dokumentasi_proyek_malang_city_v1_1.md` |
| `old\dokumentasi_proyek_malang_city_v1_2.md` | `docs\archive\dokumentasi_proyek_malang_city_v1_2.md` |
| `old\fitur-catalog.md` | `docs\archive\fitur-catalog.md` |
| `old\USER_STORIES.md` | `docs\archive\USER_STORIES.md` |

`PANDUAN_GUIDE_DEVELOPER (1).md` di-rename menjadi `PANDUAN_GUIDE_DEVELOPER.md` (kanonik); `MalangCity-Definition.md` root diganti stub kanonik yang merujuk `dokumentasi_proyek_malang_city_v1_3.md`.

### b. Patch ditempel

- `KATALOG_STANDAR.md`: patch v0.2 (P-01..P-14) ditempel 2026-12-05 (judul v0.2, blok sumber §1, "Nomor tertinggi per kode", K-9..K-11, prompt S2/S4/S7/S10, §11 patch log termasuk 0.2.1).
- `catalog\S5-ai-guide.md`: patch rev 0.3 (S5P-01..12) ditempel 2026-12-05 (tabel D1–D5 + kolom "Status catat", FR03 N=3, FR05/FR08 `show_hard_stale`, FR24–25, AC-A01-15..18, uji D3/D4, NFR-L-AI-05, Q-56/57/59, P-08c, hutang 8–11, I.3 baris D1–D4, changelog rev 0.3).
- Patch terkonsumsi disalin ke `docs\archive\patch\` (KATALOG_STANDAR-v0.2.md, S5-ai-guide-rev0.3.md); `patches\` kini hanya README.

### c. Keputusan D1–D5, pembekuan, Q-39/Q-40 (decision log Bagian 4)

Dicatat dengan atribusi "Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam", status [Usulan]: D1 (konteks multi-giliran stateless, N=3), D3 (navigasi via Google Maps URLs dari koordinat), D4 (`show_hard_stale` default false; bila true data lama tampil berlabel "DATA LAMA" + tanggal, tidak pernah dasar rekomendasi), D5 (Q-42/50/52/53/54 default G), pembekuan modul pelaporan S7/S8/S10 sampai pasca-demo Januari 2027 (menimpa baris Final lama "dibangun paralel", baris lama dipertahankan sebagai jejak), Q-39/Q-40 reserved-empty (Q baru mulai Q-41).

### d. D2 FINAL (login-only) — teks kanonik verbatim + riwayat

D2 dicatat dua kali di sesi 2026-12-05: pertama (FEAT-003) dengan arah "anonim + `ip_hash` longgar, akun `user_ref` kuota lebih tinggi", lalu DIREVISI di sesi yang sama setelah pemilik menolak arah anonim. Baris pertama diberi anotasi ⚠ SUPERSEDED dan dipertahankan sebagai jejak; resolusi anonim DITOLAK. Teks kanonik final (verbatim):

> **D2 FINAL (revisi 2026-12-05; menimpa resolusi D2 sesi sebelumnya):** AI Guide HANYA dapat digunakan oleh pengguna yang SUDAH LOGIN. Tidak ada akses anonim/tamu ke AI Guide. Kunci kuota = `user_ref` per akun (Google login dulu — S2/P-08c; email OTP kedua). IP rate-limit (`ip_hash`, hash tanpa PII) boleh dipertahankan HANYA sebagai proteksi penyalahgunaan (abuse protection), BUKAN lapisan kuota; tidak ada kuota berbasis `ip_hash`. Direktori `listings` tetap dapat dibaca tanpa login. Konsekuensi tercatat: US-19/US-40/AK-01 (asumsi akses langsung wisatawan) dan kanal QR Digital Concierge (T-10/K5/US-48) kini mengharuskan tamu login setelah memindai QR; friksi bagi lansia/tamu hotel menjadi risiko terukur berprioritas **KRITIS** (Q-59, uji K2/K3/K5). Revisi ini MENIMPA resolusi D2 sesi 2026-12-05 sebelumnya ("anonim + `ip_hash` longgar, akun `user_ref` kuota lebih tinggi") yang kini DITOLAK. Atribusi: **Keputusan pemilik via sesi 2026-12-05** (pemilik mengonfirmasi langsung; ratifikasi formal Hisyam menyusul).

D2 FINAL diterapkan di: `dokumentasi_proyek_malang_city_v1_3.md` Bagian 4 + "Perubahan v1.4" butir 8, `catalog\S5-ai-guide.md` (blok Catatan D2; menegaskan P-08c; KS5-11 kembali "mengikuti D2 akun wajib"), `guide\00-konvensi-api.md` (rev 0.3), `docs\tech\audit-teknis-schema.md` (2 blok Catatan D2), `prompts\S2-akun.prompt.md`, `KATALOG_STANDAR.md` §11.1 (patch log 0.2.2), `catalog\S1-nfr.md` (NFR-AI-13, NFR-PRIV-03/10, NFR-L-AI-01, glosarium, §6). Berkas yang sejak awal sudah login-only (`catalog\S2-akun.md`, `guide\02-akun.md`, PANDUAN §3, baris D2 utama S5 P-08c) tidak dibalik, hanya ditegaskan. Tidak ada klaim tanda tangan personal Hisyam.

### e. D4 — `show_hard_stale`

Default **false** (perilaku AUD-03/NFR-DATA-01); bila diaktifkan, data lama tampil berlabel "DATA LAMA" + tanggal, tidak pernah dasar rekomendasi. Tercatat di decision log, `catalog\S1-nfr.md` (NFR-DATA-01), `docs\tech\audit-teknis-schema.md` (blok Catatan D4).

### f. S1-nfr direkonstruksi, lalu direvisi D2

`catalog\S1-nfr.md` dibuat ulang dari rujukan silang (berkas asli hilang — PANDUAN §9 catatan #2): rev 0.1-rekon, 82 NFR, 16 kategori (A11Y, SEC, PRIV, PERF, AVAIL, OBS, AUD, I18N, DATA, AI, COST, COMP, DEV, RESIL, INT, MNT), label bukti pada tiap ambang; kemudian entri terdampak D2 direvisi (rev 0.1-rekon.1).

### g. 02-akun bagian 2 (TODO-stub)

`guide\02-akun.md` bagian "Bagian 2 dari 2 (TODO-stub 2026-12-05)": kerangka kartu AK-01c, AK-01d, AK-06, AK-07, AK-08, AK-10 — menunggu spec `catalog\S2-akun.md` revisi lanjutan saat S2 dijalankan ulang; tanpa endpoint fiktif.

### h. PROJECT_STATE.md

Snapshot hidup dibuat di root: fase pra-MVP (demo Januari 2027), keputusan terbaru (D1–D5, D2 FINAL login-only, pembekuan, Q-39/40), risiko aktif (Q-59 KRITIS, ratifikasi pending), open question aktif, tugas berikutnya (S2 Akun). Diperbarui tiap akhir sesi.

### i. Rekonstruksi prompt + 00-konvensi-api rev 0.2 → 0.3

7 prompt terserang kerusakan karakter sistematis (substitusi d→o, f→i) direkonstruksi 2026-12-05: `S1-nfr`, `S3-admin`, `S6-tenant`, `S8-ruang-laporan`, `S9-event-tiket`, `S11-komunitas-data`, `S99-rekonsiliasi` (masing-masing memuat blok "Rekonstruksi 2026-12-05": metode dekode, sumber, bagian yang dibangun ulang). `guide\00-konvensi-api.md` juga direkonstruksi dari korupsi lalu dipatch D2 FINAL (rev 0.2 → 0.3): `guide/messages` wajib login, `ip_hash` hanya rate-limit (bukan kuota), `listings` tetap publik.

### j. Perbaikan typo nama

`KATALOG-STANDART` → `KATALOG_STANDAR`; `Rekonlisiasi` → `prompts\S99-rekonsiliasi.prompt.md`.

### k. Lintas-referensi diperbarui

Semua rujukan ke path lama diganti ke path baru (katalog, prompts, guide, audit, research, PANDUAN §2/§2a/§10, dokumen induk §19); termasuk perbaikan sesi ini: front-matter `catalog\S2-akun.md` (aatalog → catalog, rev S1-nfr), rev `guide/00-konvensi-api` dan `catalog/S1-nfr` di sumber-dibaca `catalog\S5-ai-guide.md`, rujukan `lembar_catat_wawancara_malang_city_v1.md` di dua berkas research, dan catatan bertanggal pada butir inkonsistensi A.2.1 audit.

### l. Anotasi D2 di dokumen produk

"Catatan D2 2026-12-05" ditempel (teks asli tidak diubah): `docs\product\katalog-fitur.md` AK-01, `docs\product\user-stories.md` US-19/US-40/US-48 (tamu QR diminta login; friksi lansia Q-59 KRITIS), `catalog\S2-akun.md` §A/§I (konflik AK-01 dicatat terpasang).


## [docs] ideation v0.1 - 2026-12-14

### a. Section ideation baru (mindmap berkas)

Dibuat folder `docs\ideation\` berisi 11 berkas flat (akar + 10 cabang), satu cabang = satu berkas bernomor agar mudah disortir dan dipindahkan utuh; tautan antar-berkas hanya relatif. Semua isi berstatus [Usulan]/[Ideasi] dengan pelabelan sumber (Asumsi/Hipotesis/Tidak diketahui) sesuai KATALOG_STANDAR §2; decision log tetap sumber kebenaran. Berkas: `00-root.md` (akar: diagram mindmap mermaid, indeks, aturan perluasan/transfer), `01-visi-misi.md`, `02-pasar-dan-pengguna.md`, `03-model-bisnis.md` (aliran pendapatan M1..M4 + kerangka ekonomi unit tanpa angka karangan), `04-moat-dan-keunggulan.md`, `05-produk-dan-pengalaman.md` (loop produk), `06-teknologi-dan-arsitektur.md` (ringkasan; sumber teknis tetap docs\tech), `07-go-to-market.md`, `08-risiko-dan-asumsi.md` (asumsi bisnis A-B1..A-B4 + kill criteria [Ideasi]), `09-roadmap-dan-milestone.md`, `10-ekspansi-dan-opsi.md` (opsi E1..E5).

### b. Berkas lain terdampak

- `docs\PROJECT-MAP.md` rev 0.1 → 0.2 (2026-12-14): tambah section "5a. Ideation (Peta Pikiran)" berisi indeks 11 berkas di atas.
- Tidak ada perubahan pada catalog/guide/prompts/dokumen induk.


## [docs] ideation-simple v0.1 - 2026-12-14

### a. Section ideation versi ringkas baru (mindmap berkas)

Dibuat folder `docs\ideation-simple\` — versi simpel dari ideation untuk anggota tim baru, investor, atasan, dan pembaca umum: 8 berkas flat (akar + 7 cabang), bahasa sehari-hari tanpa jargon spec/ID/tabel, tiap berkas ±2–3 menit baca; pola satu-cabang-satu-berkas dan tautan balik ke akar sama seperti `docs\ideation\`. Berkas: `00-root.md` (peta + aturan versi ringkas), `01-apa-ini.md` (masalah/solusi/kalimat satu baris), `02-untuk-siapa.md` (profil pengguna), `03-kenapa-dipercaya.md` (pembeda vs AI umum), `04-cara-pakai.md` (perjalanan pengguna + QR tamu hotel), `05-uang-dari-mana.md` (sumber pendapatan sederhana; angka tetap tidak dikarang), `06-rencana-berikutnya.md` (demo Jan 2027 + urutan pasca-demo), `07-risiko-jujur.md` (risiko utama bahasa awam + kriteria putus arah).

### b. Berkas lain terdampak

- `docs\ideation\00-root.md` rev 0.1 → 0.2: tambah §6 rujukan versi ringkas; bab transfer dinomori ulang jadi §7.
- `docs\PROJECT-MAP.md` rev 0.2 (masih tanggal 2026-12-14): section 5a ditambah blok "Ideation versi ringkas" berisi indeks 8 berkas di atas.
- Tidak ada perubahan pada catalog/guide/prompts/dokumen induk.


## [docs] ideation cabang fitur v0.1 - 2026-12-14

### a. Cabang "fitur" ditambahkan di kedua versi ideation

- `docs\ideation\11-fitur.md` (baru, rev 0.1): ringkasan semua fitur lintas modul — direktori (W-01..W-14), AI Guide (A-01..A-09 + AD-02/AD-03), akun (AK-01..AK-10), tenant (T-01..T-10 + yang ditunda tanpa batas), admin (RBAC/A-16/AD-01..04 + panel kurasi) — dikelompokkan R0 (demo Jan 2027) vs R1+ vs dibekukan/belum dijadwalkan, plus peta modul dengan status spec (S2/S5 selesai; S3/S4/S6 belum). Sumber resmi tetap `docs\features\0*\features.md` dan `catalog\Sx-*.md`; ID tidak didefinisikan ulang di sini.
- `docs\ideation-simple\08-fitur-apa-aja.md` (baru, rev 0.1): versi awam — fitur dikelompokkan per jenis pengguna (wisatawan, pemilik usaha, hotel/agen, tim pengelola), tiap butir berlabel [sekarang] (masuk demo) atau [nanti] (pasca-demo), plus daftar yang sengaja belum ada.

### b. Berkas lain terdampak

- `docs\ideation\00-root.md` rev 0.2 → 0.3: node dan baris indeks `11-fitur.md` ditambahkan pada diagram mindmap dan tabel indeks.
- `docs\ideation-simple\00-root.md` rev 0.1 → 0.2: idem untuk `08-fitur-apa-aja.md`; petunjuk baca berurutan diperbarui 01–08.
- `docs\PROJECT-MAP.md`: dua baris baru (satu per versi ideation) pada section 5a.
- Tidak ada perubahan pada catalog/guide/prompts/dokumen induk/berkas features.


## [docs] S2 akun rev 0.3 + guide 02 rev 0.4 - 2026-12-18 (keputusan best-practice auth)

### a. Keputusan utama sesi 2026-12-18 (semua [Usulan; menunggu ratifikasi Hisyam])

- **Q-65 terjawab default:** auth = sesi server-side custom — token acak ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hanya hash SHA-256 di tabel `sessions`; tanpa library auth framework (`next-auth`/`iron-session` tidak dipakai); JWT stateless ditolak karena FR-AK06-04 (revoke-all sesi). OAuth Google via `openid-client`; hash password/OTP/backup code via `argon2` (fallback `bcrypt` bila build native gagal — verifikasi paket fallback dulu); TOTP via `otplib`; QR via `qrcode`; email via `nodemailer`; test runner `vitest`. Seluruh paket diverifikasi ADA di registry npm pada 2026-12-18 (versi dipin dan dicek kompatibilitasnya saat install).
- **Q-64 diberi default mock:** antarmuka `EmailSender` + implementasi mock (dev/test, outbox tanpa PII) + implementasi SMTP `nodemailer` untuk produksi — AK-01c/AK-01d/AK-11 dapat dibangun tanpa menunggu keputusan penyedia email.
- **Kartu baru AK-11 — Lupa Password Staf (reset via email), Must R0:** sebelumnya lupa password sama sekali tidak terspec (hanya staf yang punya password; pengguna Google-only di luar scope). Alur standar industri: respons forgot selalu generik anti-enumeration (body + timing di-balance), token sekali pakai ≥32 byte hanya sebagai hash SHA-256 (`password_reset_tokens`), TTL 60 menit [Asumsi], password baru minimal 12 karakter [Asumsi] di-hash argon2, dan SEMUA sesi akun dicabut setelah reset. Admin-triggered reset dicatat sebagai hutang spec S3 Admin. User story baru **US-63**.
- **Keputusan UI sign-up:** tidak ada halaman registrasi terpisah (sesuai PRD); layar `/[locale]/login` ber-copy "Masuk / Daftar" — akun pengguna lahir dari login Google/OTP pertama; akun staf dibuat admin.
- **Default G-09:** format error `{ ok, error: { code, message } }` dipertahankan sebagai konvensi proyek untuk R0; migrasi ke problem-details ditinjau saat API publik pertama.
- **Hutang spec terlunasi:** tabel endpoint kartu AK-01a (`POST /api/v1/auth/login` + error codes `invalid_credentials`/`email_unverified`/`account_unavailable`/`login_rate_limited`) dan AK-01b (`GET /api/v1/auth/google/start|callback` + error codes `oauth_state_invalid`/`google_email_unverified`) ditambahkan ke guide/02 bagian 1.

### b. Berkas terubah

| Berkas | Perubahan |
|---|---|
| `catalog\S2-akun.md` | rev 0.2 → 0.3: kartu spec penuh §E.7 AK-11 (13 bagian, AC Gherkin 6 lensa, tabel data `password_reset_tokens`, fixture `password-reset-cases.json`); §C registry +AK-11; §D +US-63; §B/§G Q-64 default + Q-65 terjawab; §H risiko argon2-native/token-di-query-string; §J G-07 memuat `password_reset_tokens`; §K +padanan Laravel `password-reset.ts`; §L lint; changelog 0.3 |
| `guide\02-akun.md` | rev 0.3 → 0.4: konvensi umum memuat resolusi Q-65/Q-64/G-09 + keputusan UI sign-up; tabel endpoint + error codes di kartu AK-01a dan AK-01b; kartu baru AK-11 di bagian 2 (endpoint `/api/v1/auth/password/forgot|reset`, halaman `/[locale]/forgot-password` + `/reset-password`, revocasi sesi, status siap); changelog 0.4 |
| `docs\features\03-akun\overview.md` | rev 0.2: tabel keputusan +3 baris (sign-up, sesi custom, AK-11); diagram jalur login +alur lupa password; tabel status implementasi +AK-11 +blok keputusan build 2026-12-18; catatan gap memuat `PasswordResetToken` |
| `docs\features\03-akun\features.md` | rev 0.2: tabel R0 Must +AK-11; tabel open questions diperbarui (Q-65 terjawab default; Q-64 default mock) |
| `docs\features\03-akun\data-schema.md` | rev 0.2: section baru `password_reset_tokens`; catatan pembersihan tabel saat AK-10; header memuat tambahan 2026-12-18 |
| `docs\features\03-akun\user-stories.md` | rev 0.2: +US-63 +catatan keterlacakan (anti-enumeration wajib) |
| `MalangCity\prisma\schema\core.prisma` | model baru `PasswordResetToken` (userId FK Cascade, tokenHash unique SHA-256, expiresAt, usedAt) + relasi `passwordResets` pada `User`; komentar menautkan spec §E.7 — migrasi DB tetap belum dijalankan |
| `docs\PROJECT-MAP.md` | rev 0.3: baris catalog/S2 (rev 0.3, AK-01..11) dan guide/02 (rev 0.4, +AK-11 +tabel endpoint) diperbarui; baris features 03-akun disesuaikan |
| `PROJECT_STATE.md` | snapshot 2026-12-18: keputusan Q-65/Q-64/AK-11/UI sign-up/G-09; risiko diperbarui (argon2 native; fondasi auth belum ada di kode); open questions Q-64/Q-65 keluar dari daftar aktif; tugas berikutnya = batch implementasi auth 15 langkah + catatan Next 16 (AGENTS.md) |
| `PANDUAN_GUIDE_DEVELOPER.md` | rev 0.4: §3 nomor tertinggi (US-63, AK-11); §9 baris #4 ditutup dengan tambahan sesi 2026-12-18; daftar "keputusan menunggu" +blok ratifikasi default 2026-12-18; hutang Q-65 dicoret, G-09 diberi default, tambahan daftar tugas batch auth; changelog 0.4 |

### c. Tidak berubah

Dokumen induk (decision log Bagian 4 tidak disentuh — keputusan sesi ini berstatus Usulan), `catalog\S1-nfr.md`, `guide\00-konvensi-api.md`, `guide\05-ai-guide.md`, seluruh `docs\ideation*`, `docs\tech`, dan `docs\product`. Migrasi Prisma dan penulisan kode auth belum dijalankan — dicatat sebagai tugas batch implementasi auth di PROJECT_STATE.


## [code] Batch 1 auth email v0.1 - 2026-12-18 (login, signup, lupa password)

### a. Keputusan pemilik via sesi 2026-12-18 (ratifikasi formal Hisyam menyusul)

1. **Sign-up via email diaktifkan** untuk peran `pengguna` (mengganti keputusan sesi sebelumnya "tanpa halaman sign-up"). Kartu spec formal dicatat sebagai **AK-12** (tabel features.md diperbarui; kartu 13-bagian menyusul pada rev S2 berikutnya — hutang spec).
2. **Pengecekan email ketat**: (i) kosong/format tidak valid ditolak di lapisan servis (400 `email_required`/`email_invalid`) — juga di client dengan label required; (ii) cek MX domain opsional `EMAIL_REQUIRE_MX`; (iii) bukti kepemilikan mailbox = klik tautan verifikasi — login ditolak 403 `email_unverified` sebelum `email_verified_at` terisi. Respons signup selalu generik (anti-enumeration), duplicate email hanya dibedakan lewat isi email.
3. Keamanan tetap prioritas: rate limit pre-check, hash dummy timing-pad, token sekali pakai hash-only, revoke semua sesi setelah reset password, cookie `HttpOnly/Secure/SameSite=Lax`, audit `auth.*` tanpa PII, `no-console` di modul/app ditegakkan ESLint.

### b. Berkas kode baru/ubah di `MalangCity/`

- **Rel mutu (Step 0 parsial)**: `package.json` (+deps `argon2` ^0.45.3, `nodemailer` ^10.6.7; +dev `vitest` ^5.1.2; script `test`), `vitest.config.ts` (alias `@`), `eslint.config.mjs` (larangan import framework/ORM di `domain/**`, larangan Prisma di luar repositories/services, `no-eval`, `no-console` di modules/app).
- **Shared**: `env.ts` (+`MALANG_SESSION_*`, `MALANG_EMAIL_VERIFY_TTL_HOURS`, `MALANG_PASSWORD_RESET_TTL_MINUTES`, `MALANG_PASSWORD_MIN_LENGTH`, `MALANG_LOGIN_*`, `EMAIL_REQUIRE_MX`, `EMAIL_OUTBOX_DIR`, `MAIL_*`, `DEV_ADMIN_*`, `GOOGLE_*` — semua default berlabel [Asumsi]); `api-response.ts` (errorResponse menerima header `Retry-After`); `scripts/verify-env.ts` (+seksi config runtime auth & email); `.env.example` (+blok baru).
- **Modul `src/modules/auth/`** (baru, mengikuti ARCHITECTURE + runbook):
  - `domain/` murni: `email-address.ts` (validasi email ketat non-kosong), `token.ts` (token ≥32 byte, SHA-256, timing-safe), `password-policy.ts`, `user-ref.ts` (AK-09), `session.ts` (AK-06 idle/absolut/rolling), `rate-limit.ts` (AK-08), `password-reset.ts` (AK-11), `email-verification.ts` (AK-01d), `account-deletion.ts` (AK-10 rencana 9 langkah).
  - `infra/`: `password-hasher.ts` (argon2id berparameter + dummyVerify), `email-sender/` (interface + `MockEmailSender` outbox JSONL tanpa console + `NodemailerEmailSender` dynamic import + pabrik by env), `email-templates.ts` (id/en), `request-context.ts` (ip/UA hash-only), `mx-verifier.ts`.
  - `schemas/auth-input.schema.ts`; `repositories/` (user, session, email-verification, password-reset, login-attempt upsert compound-unique, audit-log append-only tanpa PII); `services/` (`errors.ts`, `session.service.ts`, `rate-limit.service.ts`, `auth.service.ts` — signup/verify/login/forgot/reset dengan aturan keamanan di atas); barrel `index.ts`.
  - `components/auth-forms.tsx` (client forms + LogoutButton; label + aria-live WCAG; Idempotency-Key di semua POST).
- **Endpoint** (`src/app/api/v1/auth/`): `POST signup|login|logout|password/forgot|password/reset`, `GET verify-email` (redirect `/[locale]/login?verified=1|error=<kode>`); handler tipis parse→service→envelope; penegakan kehadiran `Idempotency-Key` (KV-05).
- **Halaman** (`src/app/[locale]/`): `login`, `signup`, `forgot-password`, `reset-password` (token dari query), `privacy` (stub NFR-PRIV-01), `guide` (guard sesi — D2 FINAL/NFR-AI-13), `admin` (guard sesi + peran staf — AK-03); `dictionary.ts` + seksi `auth`/`pages` id/en.
- **Prisma**: `prisma/schema/core.prisma` model `PasswordResetToken` (rev doc 2026-12-18); `prisma/seed.ts` + bootstrap admin dev-only dari `DEV_ADMIN_PASSWORD` (hash argon2; password tidak dicetak; guard produksi US-36 tetap).
- **Fixture + test**: `fixtures/auth/` (email-validation, password-policy, session, rate-limit, password-reset, verify-email, user-ref, token) + test vitest domain & infra (`src/modules/auth/**/*.test.ts`).

### c. Belum tereksekusi sesi ini (jujur dilaporkan)

`npm install`, `prisma validate/generate/migrate dev`, `db:seed`, `vitest run`, `eslint`, `tsc`, dan dev-server: shell sesi agen mengembalikan exit -1 untuk semua proses Node (`node -v`/`npm -v` pun gagal). Daftar perintah untuk developer tercatat di PROJECT_STATE §Tugas berikutnya. Folder `node_modules/next/dist/docs` (rujukan AGENTS.md) tidak ada di instalasi ini; konvensi Next 16 diikuti dari pola kode repo yang sudah berjalan (`api/directory/route.ts`, layout `[locale]`). Batch 2: middleware.ts, Google OIDC AK-01b, OTP AK-01c, kuota AK-09, MFA AK-07, hapus akun AK-10, CI + pre-commit, kartu spec AK-12 + tabel endpoint signup di guide/02.
