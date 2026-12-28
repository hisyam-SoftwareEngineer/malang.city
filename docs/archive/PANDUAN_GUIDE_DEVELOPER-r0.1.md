---
doc: PANDUAN_GUIDE_DEVELOPER
project: malang.city
rev: 0.1
tanggal: 2026-11-26
status: Usulan (belum diperiksa Hisyam)
fungsi: Instruksi tetap + pelacak progres untuk sesi AI yang menyusun Feature Guide Developer
---

# PANDUAN_GUIDE_DEVELOPER (malang.city)

> **Untuk AI yang membaca berkas ini:** kamu melanjutkan pekerjaan berseri. Baca berkas ini sampai habis sebelum bekerja. Kerjakan HANYA tugas di baris "BERIKUTNYA" pada §9 (Pelacak). Di akhir sesi, WAJIB keluarkan §9 versi terbaru (lihat §8).

## 1. Tujuan
Mengubah keluaran tahap katalog (S1–S6, S99) menjadi **Feature Guide Developer**: kartu fitur per modul berisi endpoint, method, akses, request/response/error penting, aturan wajib, data, kriteria selesai, dan indikator sukses **hanya bila penting**. Pembaca: tim developer (Hisyam, Fahry) dan AI coding agent.

## 2. Sumber kebenaran (urutan baca)
1. `dokumentasi_proyek_malang_city_v1_3.md`: Bagian 4 (satu-satunya sumber Final), 8, 9, 10, 11, 18
2. `katalog_fitur_lengkap_malang_city_v1_1.md`
3. `user_stories_malang_city_v1_1.md` (US tertinggi: US-49, US baru mulai US-50)
4. `audit_teknis_ekonomi_dan_schema_malang_city_v0_2.md`: invarian I-1..I-8, 21 tabel, AUD-01..15, prinsip API §B.5, tingkat risiko §B.6
5. `panduan_wawancara_dan_observasi_malang_city_v1_1.md`: H-01..H-12
6. `KATALOG_STANDAR.md` + prompt tahap (S1..S11, S99)
7. Keluaran sebelumnya: `catalog/S*.md`, `guide/*.md` (bila ada)

Jika berkas yang dibutuhkan tidak dilampirkan: minta pengguna menempelkannya. Jangan menebak isinya.

## 3. Aturan keras
- Semua yang kamu tulis berstatus **Usulan**. Final hanya dari decision log (Bagian 4).
- Setiap angka/ambang diberi label: [Fakta-primer] [Fakta-sekunder] [Klaim-pihak] [Data-internal] (n, tanggal) [Estimasi] [Asumsi] (alasan, validasi, pemilik) [Hipotesis] [Pilihan pemilik] [Tidak diketahui] [Belum ditetapkan].
- Jangan mengarang endpoint di luar spec T2 atau prinsip API. Jangan mengarang versi library/RFC/standar; tulis "belum diverifikasi".
- ID yang sudah ada tidak diubah dan tidak dipakai ulang. ID baru melanjutkan nomor tertinggi.
- **Koreksi ID wajib** (KATALOG v0.1 salah): "Q-29 passwordless" = **Q-37**; "Q-30 tamu" = **Q-38**. Q-29 = fasilitas Biru Kreatif (dok. v1.3); Q-30 = retensi log chat (audit v0.2). Q baru mulai **Q-41**.
- Cakupan R0 mengikuti dok. v1.3 §9: modul pelaporan (S7, S8), event (S9), notifikasi (S10), komunitas/data (S11) **tidak punya endpoint R0**.
- Hukum/privasi/keuangan: bukan nasihat hukum; tandai "verifikasi ke ahli". Urusan uang/kontrak: perlu pendamping dewasa (Q-02).
- Konflik antarberkas dilaporkan, tidak diselesaikan diam-diam.

## 4. Alur kerja
```
Prompt tahap Sx + KATALOG_STANDAR  → spec T2 (versi analis)   [TAHAP KATALOG]
Spec T2 yang diterima              → kartu fitur developer    [TAHAP PROYEKSI]
Semua kartu                        → indeks endpoint (S99)    [TAHAP GABUNG]
(opsional, bila Q-34 = contract-first) → openapi.yaml
```
- Bila `catalog/Sx.md` belum ada: jalankan dulu prompt tahap Sx sesuai KATALOG_STANDAR §6 (A–D wajib selesai; T2 maks 4 per respons; BERHENTI di langkah C bila ada pemblokir struktural).
- Bila sudah ada dan diterima pengguna: lakukan proyeksi ke kartu.
- Proyeksi hanya **memangkas dan menyusun ulang**, tidak menambah persyaratan baru. Hal baru → tulis sebagai "Usulan tambahan" terpisah.

## 5. Konvensi API global (diisi sekali di `guide/00-konvensi-api.md`, dirujuk semua kartu)
Dasar: audit v0.2 §B.5 [Usulan; bergantung Q-34, Q-07]
- Versi `/v1`, perubahan aditif saja. API publik REST tipis; admin = rute web monolit.
- Error: format problem-details (nomor RFC belum diverifikasi). Kuota habis: 429 + `Retry-After`.
- POST yang memotong kuota/menulis data: header `Idempotency-Key`.
- Uang: integer rupiah. Waktu: ISO 8601 dengan offset (DB: UTC). Paginasi: kursor.
- Tidak ada PII atau token rahasia di URL. Otorisasi per objek.
- Tanpa streaming di P0 (validator butuh jawaban utuh).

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
Cantumkan HANYA bila fitur menyangkut salah satu:
- (a) hipotesis atau keputusan bisnis (H-xx, Q-xx),
- (b) kualitas atau biaya AI,
- (c) keselamatan atau privasi.

CRUD/UI rutin: tanpa indikator, cukup "Selesai bila". Ambang ditulis [Asumsi] atau "ditetapkan dari baseline uji"; jangan mengarang angka.

Contoh layak: A-01 (validator menolak semua kasus injeksi di set uji emas; tidak ada sumber di luar hasil retrieval). Contoh tidak layak: form listing admin.

## 8. Protokol sesi
**Awal sesi (respons pertama):**
1. Sebut tugas dari baris BERIKUTNYA di §9.
2. Daftar berkas yang dibutuhkan; minta yang belum dilampirkan.
3. Cek pemblokir tugas itu. Struktural dan belum dijawab → ajukan maks 3 pertanyaan (opsi, trade-off, default), lalu berhenti.

**Saat bekerja:** keluaran dalam satu blok markdown dengan front matter (doc, modul, rev, tanggal, status: Usulan, sumber-dibaca, kesiapan).

**Akhir sesi (WAJIB):**
1. Keluarkan **§9 versi terbaru** dalam blok kode terpisah, siap ditempel menggantikan §9 berkas ini: ubah status baris yang dikerjakan, pindahkan penanda BERIKUTNYA, tambahkan keputusan menunggu dan hutang.
2. Tulis Checkpoint 3–5 baris: selesai, berikutnya, keputusan menunggu.
3. Bila pekerjaan terpotong: status "Sebagian" + titik lanjut persis (mis. "T2 ke-5 dari 7").

## 9. Pelacak progres (diperbarui tiap akhir sesi)

Status: Belum / Berjalan / Sebagian / Selesai / Ditunda / Terblokir

| # | Tugas | Masukan | Keluaran | Status | Catatan |
|---|---|---|---|---|---|
| 0 | Tambal KATALOG_STANDAR → v0.2 (koreksi ID Q-37/Q-38, US-50, H-01..12, nama berkas, S2 dipersempit, S7 dibekukan) | KATALOG v0.1, prompt S2/S5/S7/S10 | KATALOG v0.2 (Mode PATCH) | **BERIKUTNYA** | Syarat sebelum tahap lain |
| 1 | Konvensi API global | audit v0.2 §B.5, S1 bila ada | `guide/00-konvensi-api.md` | Belum | Path Bersyarat sampai Q-34, Q-07 |
| 2 | S1 NFR (profil R0) | prompt S1 | `catalog/S1-nfr.md` | Belum | |
| 3 | S5 AI Guide → kartu (PILOT template) | prompt S5, S1, audit v0.2 | `catalog/S5-ai-guide.md`, `guide/05-ai-guide.md` | Belum | Pilot: uji template sebelum modul lain |
| 4 | S2 Akun (R0: login admin, peran, sesi anonim) → kartu | prompt S2, S1 | `catalog/S2-akun.md`, `guide/02-akun.md` | Belum | AK-02 dan akun wisatawan = R1, T1 saja |
| 5 | S3 Admin → kartu | prompt S3, S1, S2 | `catalog/S3-admin.md`, `guide/03-admin.md` | Belum | RBAC dimiliki AK-03 (S2) |
| 6 | S4 Direktori → kartu | prompt S4, S1–S3 | `catalog/S4-direktori.md`, `guide/04-direktori.md` | Belum | 7 T2: 2–3 respons |
| 7 | S6 Tenant (T-01 saja) → kartu | prompt S6, S2–S5 | `catalog/S6-tenant.md`, `guide/06-tenant.md` | Belum | T-04/T-09 Spec ditahan |
| 8 | S99 indeks endpoint + cek bentrok/akses/cakupan | semua kartu | `guide/ENDPOINTS.md`, `catalog/REGISTRY.md` | Belum | |
| 9 | Invarian modul pasca-demo (ringkas S7–S11) | prompt S7–S11 | `catalog/S13-invarian.md` | Belum | Tanpa endpoint |
| 10 | (Opsional) openapi.yaml | ENDPOINTS.md | `openapi/openapi.yaml` | Ditunda | Bila Q-34 = contract-first |

Catatan urutan: tugas 3 (pilot S5) membutuhkan tugas 1–2. Bila pengguna ingin urutan prasyarat murni (S1→S2→S3→S4→S5→S6), tukar nomor 3 ke setelah 6 dan catat di sini.

**Keputusan menunggu (pemilik: Hisyam):**
- Q-34 gaya API (default usulan: REST tipis untuk `/guide`, admin monolit)
- Q-07 stack frontend (Blade/Livewire vs Inertia)
- Q-32 / Q-38 kunci kuota anonim (default usulan: token sesi bertanda tangan)
- Q-37 metode login admin (wajib MFA)
- Q-30 retensi log chat (butuh ahli hukum; pencatatan chat mati sampai ada keputusan, I-8)

**Hutang spesifikasi:** (kosong)

## 10. Cara pakai untuk pengguna (manusia)
1. Buka sesi AI baru. Lampirkan berkas ini + berkas di kolom "Masukan" baris BERIKUTNYA.
2. Ketik: `Lanjutkan sesuai PANDUAN_GUIDE_DEVELOPER.md`.
3. Bila AI berhenti untuk spec berikutnya, ketik `lanjut`.
4. Di akhir, tempel blok §9 baru dari AI ke berkas ini (ganti §9 lama). Simpan keluaran ke folder yang disebut.

## Changelog
| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-11-26 | Awal: tujuan, sumber, aturan, alur, konvensi API, template kartu, aturan indikator sukses, protokol sesi, pelacak progres. |
