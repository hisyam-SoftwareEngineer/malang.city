---
doc: PANDUAN_GUIDE_DEVELOPER
project: malang.city
rev: 0.4
tanggal: 2026-12-18
status: Usulan (belum diperiksa Hisyam)
fungsi: Instruksi tetap + pelacak progres untuk sesi AI yang menyusun Feature Guide Developer
---

# PANDUAN_GUIDE_DEVELOPER (malang.city)

> **Untuk AI yang membaca berkas ini:** kamu melanjutkan pekerjaan berseri. Baca berkas ini sampai habis sebelum bekerja. Kerjakan HANYA tugas pada baris pelacak yang dicetak tebal di §9 (Pelacak). Di akhir sesi, WAJIB keluarkan §9 versi terbaru (lihat §8).

## 1. Tujuan
Mengubah keluaran tahap katalog (S1–S6, S99) menjadi **Feature Guide Developer**: kartu fitur per modul berisi endpoint, method, akses, request/response/error penting, aturan wajib, data, kriteria selesai, dan indikator sukses **hanya bila penting**. Pembaca: tim developer (Hisyam, Fahry) dan AI coding agent.

## 2. Sumber kebenaran (urutan baca)
1. `dokumentasi_proyek_malang_city_v1_3.md`: Bagian 4 (satu-satunya sumber Final), 8, 9, 10, 11, 18
2. `docs\product\katalog-fitur.md`
3. `docs\product\user-stories.md` (US tertinggi di berkas: US-49; US-50..55 dipakai di keluaran katalog, Usulan; US baru mulai **US-56**)
4. `docs\tech\audit-teknis-schema.md`: invarian I-1..I-8 (+ I-9 Usulan dari S5), 21 tabel, AUD-01..15, prinsip API §B.5, tingkat risiko §B.6
5. `docs\research\panduan-wawancara.md`: H-01..H-12
6. `KATALOG_STANDAR.md` (v0.2) + prompt tahap di folder `prompts/`
7. Keluaran sebelumnya: `catalog/*.md`, `guide/*.md`

Jika berkas yang dibutuhkan tidak dilampirkan: minta pengguna menempelkannya. Jangan menebak isinya.

### 2a. Struktur folder dan nama berkas (wajib)
```
PANDUAN_GUIDE_DEVELOPER.md
KATALOG_STANDAR.md
prompts/   S1-nfr.prompt.md, S2-akun.prompt.md, S5-ai-guide.prompt.md, ...
catalog/   S1-nfr.md, S2-akun.md, S5-ai-guide.md, ...
guide/     00-konvensi-api.md, 02-akun.md, 05-ai-guide.md, ...
patches/   (patch yang belum ditempel; hapus setelah ditempel)
```
Aturan: `catalog/Sx-<modul>.md` = spec analis; `guide/0x-<modul>.md` = kartu developer; `prompts/Sx-<modul>.prompt.md` = instruksi tahap. Revisi ditulis di front matter (`rev:`), **bukan** di nama berkas.

## 3. Aturan keras
- Semua yang kamu tulis berstatus **Usulan**. Final hanya dari decision log (Bagian 4).
- Setiap angka/ambang diberi label: [Fakta-primer] [Fakta-sekunder] [Klaim-pihak] [Data-internal] (n, tanggal) [Estimasi] [Asumsi] (alasan, validasi, pemilik) [Hipotesis] [Pilihan pemilik] [Tidak diketahui] [Belum ditetapkan].
- Jangan mengarang endpoint di luar spec T2 atau prinsip API. Jangan mengarang versi library/RFC/standar; tulis "belum diverifikasi".
- ID yang sudah ada tidak diubah dan tidak dipakai ulang. ID baru melanjutkan nomor tertinggi. Nomor tertinggi saat ini: **Q-65** (Q-39, Q-40 dicadangkan; Q-65 terjawab default sesi 2026-12-18 — tanpa Q baru), **US-63**, **A-27**, **AK-11**, **NFR-L-AI-05**.
- **Koreksi ID wajib** (KATALOG v0.1 salah): "Q-29 passwordless" = **Q-37**; "Q-30 tamu" = **Q-38** (kini diganti keputusan D2). Q-29 = fasilitas Biru Kreatif; Q-30 = retensi log chat.
- Cakupan R0 mengikuti dok. v1.3 §9: modul pelaporan (S7, S8), event (S9), notifikasi (S10), komunitas/data (S11) **tidak punya endpoint R0**. Pengecualian: email transaksional S10 bila OTP dikerjakan (P-11).
- **Standar mutu kode (Power-of-10):** semua kode `MalangCity/src/modules/**` dan `src/app/**` wajib mengikuti `MalangCity/docs/CODING-STANDARD.md` — adaptasi "The Power of Ten" (Holzmann, NASA/JPL, 2006): kontrol-flow sederhana tanpa label/with/eval, loop berbatas atas statis, tanpa alokasi dinamis pasca-init (pengecualian terdaftar), fungsi ≤60 baris, kompleksitas <10, asersi keras `invariant()` di jalur kritis auth, strict compile-time dengan peringatan = error, scope data terkecil, indireksi maksimal satu lapis per konsep, lint/audit bersih dari hari pertama. Pengecualian hanya boleh tercatat di berkas standar itu.
- Keputusan sesi S5 (D1–D4, Usulan) berlaku untuk modul lain: **D2 = AI Guide hanya untuk akun; tidak ada sesi anonim AI di R0**; kunci kuota `user_ref`. Jangan memakai lagi "token sesi anonim" dari audit AUD-04 atau `00-konvensi-api` §3 (hutang patch). **D2 FINAL (login-only) dikonfirmasi pemilik 2026-12-05** — AI Guide hanya untuk pengguna SUDAH LOGIN, kuota ketat per akun; `ip_hash` hanya rate-limit penyalahgunaan; keputusan ini menegaskan (bukan membalik) aturan di atas.
- Hukum/privasi/keuangan: bukan nasihat hukum; tandai "verifikasi ke ahli". Urusan uang/kontrak: perlu pendamping dewasa (Q-02).
- Konflik antarberkas dilaporkan, tidak diselesaikan diam-diam.

## 4. Alur kerja
```
prompts/Sx + KATALOG_STANDAR     → catalog/Sx-<modul>.md   [TAHAP KATALOG]
catalog/Sx yang diterima         → guide/0x-<modul>.md     [TAHAP PROYEKSI]
Semua kartu                      → guide/ENDPOINTS.md      [TAHAP GABUNG]
(opsional, bila Q-34 = contract-first) → openapi/openapi.yaml
```
- Bila `catalog/Sx` belum ada: jalankan dulu prompt tahap Sx sesuai KATALOG_STANDAR §6 (A–D wajib selesai; T2 maks 4 per respons; BERHENTI di langkah C bila ada pemblokir struktural).
- Bila sudah ada dan diterima pengguna: lakukan proyeksi ke kartu.
- Proyeksi hanya **memangkas dan menyusun ulang**, tidak menambah persyaratan baru. Hal baru → tulis sebagai "Usulan tambahan" terpisah.
- Perubahan kecil pada berkas yang sudah ada: keluarkan patch di `patches/`, lalu pengguna menempelnya.

## 5. Konvensi API global
Isi lengkap di `guide/00-konvensi-api.md` (KV-01..12). Ringkasan: `/v1` aditif; error problem-details (RFC belum diverifikasi); kuota habis 429 + `Retry-After`; POST pemotong kuota/penulis data pakai `Idempotency-Key`; uang integer rupiah; waktu ISO 8601 (DB UTC); paginasi kursor; tanpa PII/token di URL; tanpa streaming di P0.

## 6. Template kartu fitur
```
### <ID> <Nama fitur>   [Rilis | Prio | Status]
Tujuan: 1 kalimat. US: ... | Q/H terkait: ...

Endpoint
| Method | Path | Akses (peran/token) | Fungsi |

Request : field penting (tipe, wajib/opsional, batas)
Response: field penting + kode sukses
Error   : kode → arti (hanya yang spesifik fitur; sisanya ikut konvensi §5)
Aturan wajib     : I-x, keputusan Final, A-09, dll.
Data             : tabel dibaca/ditulis; field PII (biasa/sensitif); retensi
Selesai bila     : daftar ID AC (Gherkin lengkap tetap di catalog/Sx.md)
Indikator sukses : (hanya bila lolos aturan §7; jika tidak, hapus baris ini)
Tingkat risiko   : 1 (wajib dibaca manusia) / 2 (review AI + CI) / 3 (CI saja)
Jangan           : hal yang tidak boleh diasumsikan
Status siap      : Siap / Bersyarat (asumsi + pemicu) / Terblokir (Q-xx)
```

## 7. Aturan indikator sukses
Cantumkan HANYA bila fitur menyangkut: (a) hipotesis atau keputusan bisnis (H-xx, Q-xx), (b) kualitas atau biaya AI, (c) keselamatan atau privasi. CRUD/UI rutin: tanpa indikator, cukup "Selesai bila". Ambang ditulis [Asumsi] atau "ditetapkan dari baseline uji"; jangan mengarang angka.

## 8. Protokol sesi
**Awal sesi (respons pertama):**
1. Sebut tugas aktif dari pelacak §9 (baris yang dicetak tebal).
2. Daftar berkas yang dibutuhkan (pakai nama di §2a); minta yang belum dilampirkan.
3. Cek pemblokir tugas itu. Struktural dan belum dijawab → ajukan maks 3 pertanyaan (opsi, trade-off, default), lalu berhenti.

**Saat bekerja:** keluaran dalam satu blok markdown dengan front matter (doc, modul, rev, tanggal, status: Usulan, sumber-dibaca, kesiapan).

**Akhir sesi (WAJIB):**
1. Keluarkan **§9 versi terbaru** dalam blok kode terpisah, siap menggantikan §9 berkas ini.
2. Tulis Checkpoint 3–5 baris: selesai, langkah lanjut, keputusan menunggu.
3. Bila pekerjaan terpotong: status "Sebagian" + titik lanjut persis (mis. "T2 ke-5 dari 7").

## 9. Pelacak progres (diperbarui tiap akhir sesi)

Status: Belum / Berjalan / Sebagian / Selesai / Ditunda / Terblokir

| # | Tugas | Masukan | Keluaran | Status | Catatan |
|---|---|---|---|---|---|
| 0 | Tambal KATALOG_STANDAR → v0.2 | KATALOG v0.1 | `patches/KATALOG_STANDAR-v0.2.md` | Selesai ✓ 2026-12-05 | Patch v0.2 (P-01..P-14) ditempel; arsip salinan di `docs\archive\patch\` |
| 1 | Konvensi API global | audit §B.5 | `guide/00-konvensi-api.md` rev 0.3 | Selesai ✓ 2026-12-05 (rev 0.3; D2 FINAL login-only; lihat changelog 00-konvensi) | §3/§4 sudah `user_ref`; `ip_hash` hanya rate-limit abuse |
| 2 | S1 NFR (profil R0) | `prompts/S1-nfr.prompt.md` | `catalog/S1-nfr.md` | Selesai ✓ 2026-12-05 (direkonstruksi + revisi D2) | 82 NFR, 16 kategori; rev 0.1-rekon.1; Q-59 kritis |
| 3 | S5 AI Guide → kartu (pilot) | prompt S5, S1, audit, konvensi | `catalog/S5-ai-guide.md` rev 0.3, `guide/05-ai-guide.md` rev 0.2 | Selesai ✓ 2026-12-05 (rev 0.3 ditempel; kartu 05 terpasang) | D1–D5 + D2 FINAL dicatat; KS5-11 mengikuti D2 akun wajib |
| 4 | S2 Akun → kartu | `prompts/S2-akun.prompt.md` v0.3, S1, S5, konvensi | `catalog/S2-akun.md`, `guide/02-akun.md` | **Selesai ✓ 2026-12-18** | Rev 0.3/0.4: AK-01c/d/06/07/08/10 + **AK-11 baru (lupa password staf; US-63)**; tabel endpoint AK-01a/b dilengkapi; Q-65 terjawab default (sesi custom + paket terverifikasi npm 2026-12-18); Q-64 default mock `EmailSender`; default G-09; keputusan UI tanpa halaman sign-up; model `PasswordResetToken` ditambahkan ke core.prisma (migrasi belum). Batch implementasi auth = tugas aktif berikutnya (lihat PROJECT_STATE) |
| 5 | S3 Admin → kartu | prompt S3, S1, S2 | `catalog/S3-admin.md`, `guide/03-admin.md` | **BERIKUTNYA** | RBAC dimiliki AK-03 (S2); A-16 kill switch milik S3; konfirmasi K-baru-01 dulu |
| 6 | S4 Direktori → kartu | prompt S4, S1–S3 | `catalog/S4-direktori.md`, `guide/04-direktori.md` | Belum | 7 T2: 2–3 respons. W-03 "buka sekarang" hanya dari jam fresh/soft_stale (FR24 S5) |
| 7 | S6 Tenant (T-01 saja) → kartu | prompt S6, S2–S5 | `catalog/S6-tenant.md`, `guide/06-tenant.md` | Belum | T-04/T-09 ditahan. Kartu change-requests Bersyarat Q-43 |
| 8 | S99 indeks endpoint + cek bentrok | semua kartu | `guide/ENDPOINTS.md`, `catalog/REGISTRY.md` | Belum | Termasuk penyatuan registri dan daftar `type` error (UT-5) |
| 9 | Invarian modul pasca-demo (S7–S11) | prompt S7–S11 | `catalog/S13-invarian.md` | Belum | Tanpa endpoint |
| 10 | (Opsional) openapi.yaml | ENDPOINTS.md | `openapi/openapi.yaml` | Ditunda | Bila Q-34 = contract-first |

**Keputusan menunggu (pemilik: Hisyam):**
- Ratifikasi formal Hisyam atas D1–D5 + D2 FINAL (login-only, dikonfirmasi pemilik 2026-12-05) + pembekuan S7/S8/S10 (K-9)
- **Ratifikasi default sesi 2026-12-18**: Q-65 (sesi server-side custom + `openid-client`/`argon2`/`otplib`/`nodemailer`/`vitest`/`qrcode`), Q-64 (mock `EmailSender`), G-09 (envelope `{ok,error}` dipertahankan R0), UI tanpa halaman sign-up terpisah
- **K-baru-01 (2026-12-09)**: konfirmasi codebase MVP `MalangCity/` diterima sebagai sah
- ~~**Q-65 (2026-12-09)**: library auth Next.js MVP (`iron-session`, `next-auth` v5, atau custom); versi diverifikasi ke registry npm sebelum build AK-01a~~ ✓ 2026-12-18 terjawab default: sesi custom + paket terverifikasi npm (menunggu ratifikasi Hisyam)
- Q-34 gaya API; Q-07 stack frontend
- Q-37 metode login admin dan pengguna (default: admin email + Google + MFA; pengguna Google dulu)
- Q-30 retensi log chat (ahli hukum); Q-55 syarat usia dan dasar pemrosesan akun (ahli hukum, sulit dibalik)
- Q-57 tafsir "data nyata paling lama" dan batas umur tampil
- Q-56 login penguji demo; Q-59 ambang friksi login (kini KRITIS)
- Q-63 rotasi kunci HMAC `user_ref`; Q-64 penyedia email OTP
- Q-39, Q-40: isi atau kosong?
- Q-41..Q-47 (usulan; lihat sesi sebelumnya)

**Hutang spesifikasi (dicek ✓ 2026-12-05 bila selesai):**
- ~~Ganti nama berkas sesuai §2a; tempel patch KATALOG v0.2 dan patch S5 rev 0.3~~ ✓ 2026-12-05 (restrukturisasi + penempelan patch dijalankan; `patches\` kini hanya README)
- ~~Cari atau buat ulang `catalog/S1-nfr.md`~~ ✓ 2026-12-05 (direkonstruksi, 82 NFR/16 kategori; NFR-DATA-01, NFR-AI-13, NFR-PRIV-03/10, NFR-L-AI-01 direvisi D2 FINAL)
- ~~`guide/00-konvensi-api.md` §3/§4: token sesi anonim → `user_ref` (D2)~~ ✓ 2026-12-05 (rev 0.3)
- ~~Prompt S1/S3/S6/S8/S9/S11/S99 korup → direkonstruksi~~ ✓ 2026-12-05 (blok "Rekonstruksi 2026-12-05" di tiap berkas; S8/S9/S11 mencatat status beku/tanpa endpoint R0)
- ~~`MalangCity-Definition.md` v1.0 usang: ganti atau hapus~~ ✓ 2026-12-05 (menjadi stub penunjuk ke dokumen induk)
- ~~`guide/02-akun.md` bagian 2 (AK-01c, AK-01d, AK-06, AK-07, AK-08, AK-10)~~ ✓ 2026-12-09 (rev 0.3; spec S2 rev 0.2 §E; bagian 2 diisi penuh)
- ~~`PROJECT_STATE.md` dibuat~~ ✓ 2026-12-05
- ~~Patch skema Prisma: G-04 hapus guestKey; G-01 UserRole→String; G-02 hapus largeTextMode; G-05+G-06 tambah MALANG_USER_REF_KEY+MALANG_MFA_KEY ke env.ts; G-08 rename subjectKey→userRef; tabel baru (Session, MfaBackupCode, OtpRequest, LoginAttempt, EmailVerificationToken)~~ ✓ 2026-12-09
- **Konfirmasi K-baru-01** (Hisyam, menunggu): codebase MVP `MalangCity/` diterima sebagai sah?
- **Q-65** (menunggu): library auth Next.js MVP — wajib verifikasi ke registry npm sebelum build AK-01a
- G-03 (`preferredLocale` di DB): tinjau dengan Hisyam; bila dipertahankan tambah `consent_version`
- G-09 (`api-response.ts` format vs problem-details KV-03): **default dipasang 2026-12-18** — envelope `{ok,error}` dipertahankan untuk R0; tinjau ulang saat API publik pertama
- Model `PasswordResetToken` (AK-11) ditambahkan ke `core.prisma` ✓ 2026-12-18 — migrasi DB belum dijalankan (ikut migrasi pertama bersama tabel rev 0.2)
- Tugas batch implementasi auth (lihat PROJECT_STATE §Tugas berikutnya): vitest + fixture, domain murni, repositori + migrasi + seed admin bootstrap, sesi, rate limit, login staf + middleware + halaman, Google OIDC, `EmailSender` mock/nodemailer, AK-01d, AK-09, AK-11, AK-01c, AK-07, AK-10, wiring akhir
- **Power-of-10 (2026-12-18):** standar `MalangCity/docs/CODING-STANDARD.md` diterapkan pada kode auth batch-1; yang belum ditegakkan mesin = larangan rekursi dan analisis statis batas atas loop — kandidat plugin ESLint WAJIB diverifikasi ke registry npm sebelum dipasang
- MAPPING.md penuh: ditulis saat implementasi AK-01a mulai
- Audit v0.2: `session_token_hash` → `user_ref` (konteks historis); `answered_partial`; I-9; AUD-03/04 — saat audit di-rev
- Dok. proyek §18: catat Q-29a, Q-30..Q-38, Q-41..Q-59 (Usulan) — via S99
- User stories: tambah US-50..55 — via S99 (patch siap tempel)
- Lembar OB-3: kolom pin koordinat. Panduan uji K2/K3/K5: tugas "masuk lalu bertanya satu hal".
- Verifikasi ke sumber resmi: RFC problem-details, OWASP ASVS/API/LLM, WCAG 2.2, PP 33/2026, PSE, aturan pramuwisata, Google Maps Platform.

## 10. Cara pakai untuk pengguna (manusia)
1. Buka sesi AI baru. Lampirkan berkas ini + berkas di kolom "Masukan" baris tugas aktif.
2. Ketik: `Lanjutkan sesuai PANDUAN_GUIDE_DEVELOPER.md`.
3. Bila AI berhenti untuk menunggu spec, ketik `lanjut`.
4. Di akhir, tempel blok §9 baru dari AI ke berkas ini. Simpan keluaran ke folder yang disebut.

**Ganti nama cepat (nama unggahan lama → nama baru). SEMUA pemindahan di bawah SUDAH DIEKSEKUSI pada restrukturisasi 2026-12-05; kolom kiri adalah nama lama (diarsipkan) yang kini usang:**
| Nama lama (diarsipkan) | Path baru (terpasang) | Catatan |
|---|---|---|
| `API-guide.md` (diarsipkan) | `guide/00-konvensi-api.md` | dipindah 2026-12-05 |
| `05-ai-guide.md` (rev 0.1) | `docs\archive\05-ai-guide-r0.1.md` | digantikan `guide/05-ai-guide.md` rev 0.2 |
| `S5-ai-guide.md` | `catalog/S5-ai-guide.md` | dipindah 2026-12-05; patch rev 0.3 ditempel 2026-12-05 |
| `AI-guide.md` (rev 0.1, versi Sebagian) | `docs\archive\AI-guide-r0.1.md` | digantikan rev 0.2 |
| `S5-ai-guide-rev0.3-patch.md` | `patches/S5-ai-guide-rev0.3.md` | sudah ditempel 2026-12-05; `patches\` kini hanya README |
| `KATALOG_STANDAR-patch.md` | `patches/KATALOG_STANDAR-v0.2.md` | sudah ditempel 2026-12-05; `patches\` kini hanya README |
| `KATALOG-STANDART.md` (diarsipkan) | `KATALOG_STANDAR.md` (root) | di-rename 2026-12-05 |
| `prompt-S2-akun.md` | `prompts/S2-akun.prompt.md` | dipindah 2026-12-05 |
| `NFR.md` | `prompts/S1-nfr.prompt.md` | ini prompt S1, bukan hasilnya |
| `AI_Guide.md` | `prompts/S5-ai-guide.prompt.md` | dipindah 2026-12-05 |
| `NFR-guide.md` | `docs\archive\NFR-guide.md` | hanya potongan §9 lama; sudah masuk berkas ini |
| `Rekonlisiasi.md` (diarsipkan) | `prompts/S99-rekonsiliasi.prompt.md` | dipindah 2026-12-05 |

## Changelog
| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.4 | 2026-12-18 | §3 nomor tertinggi diperbarui (US-63, AK-11). §9 baris #4 ditutup dengan tambahan sesi 2026-12-18: kartu AK-11 + US-63, tabel endpoint AK-01a/b, resolusi default Q-65/Q-64/G-09, keputusan UI sign-up, model `PasswordResetToken`. Hutang: Q-65 dicoret (default terpasang), G-09 diberi default, tambahan daftar tugas batch implementasi auth |
| 0.3 | 2026-12-05 | §3 penegasan D2 FINAL (login-only) dikonfirmasi pemilik 2026-12-05; §9 baris #0–#3 ditandai Selesai (patch ditempel, 00-konvensi rev 0.3, S1-nfr rekon+revisi D2, S5 rev 0.3+kartu 05); hutang dicoret (restrukturisasi/arsip, S1 rebuilt, MalangCity-Definition stub, prompt S1/S3/S6/S8/S9/S11/S99 direkonstruksi, 02-akun bagian-2 stub, PROJECT_STATE.md); baris #4 (S2 Akun) tetap tugas aktif tunggal |
| 0.2 | 2026-11-26 | §2a struktur folder dan nama berkas; §3 nomor ID tertinggi dan aturan D2; §9 digabung dari pelacak sesi #0–#3; tabel ganti nama di §10 |
| 0.1 | 2026-11-26 | Awal |
