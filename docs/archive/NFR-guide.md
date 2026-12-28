## 9. Pelacak progres (diperbarui tiap akhir sesi)

Status: Belum / Berjalan / Sebagian / Selesai / Ditunda / Terblokir

| # | Tugas | Masukan | Keluaran | Status | Catatan |
|---|---|---|---|---|---|
| 0 | Tambal KATALOG_STANDAR → v0.2 | KATALOG v0.1, prompt S2/S5/S7/S10 | KATALOG v0.2 (Mode PATCH, P-01..P-14) | Selesai (menunggu ditempel dan diterima pengguna) | P-08 dan P-10 Bersyarat |
| 1 | Konvensi API global | audit v0.2 §B.5 | `guide/00-konvensi-api.md` (KV-01..12) | Selesai (Bersyarat: Q-34, Q-07, Q-42, Q-43) | |
| 2 | S1 NFR (profil R0) | prompt S1 | `catalog/S1-nfr.md` (16 kategori, ±75 NFR) | Selesai (Bersyarat: Q-44..Q-47, semua dapat dibalik) | KN-1..KN-9 dilaporkan; baris ⚑ boleh dipangkas |
| 3 | S5 AI Guide → kartu (PILOT template) | prompt S5 (v0.2), S1, audit v0.2, 00-konvensi-api | `catalog/S5-ai-guide.md`, `guide/05-ai-guide.md` | **BERIKUTNYA** | Prompt S5 menulis prasyarat S1–S4 (KN-9). Bila pilot dijalankan sekarang, rujukan S2/S3/S4 memakai NFR-lokal ⚑ |
| 4 | S2 Akun (R0: login admin, peran, sesi anonim) → kartu | prompt S2 (v0.2), S1 | `catalog/S2-akun.md`, `guide/02-akun.md` | Belum | AK-02 dan akun wisatawan = R1, T1 saja. Q-37/Q-38 diklasifikasi dapat dibalik (menunggu Hisyam) |
| 5 | S3 Admin → kartu | prompt S3, S1, S2 | `catalog/S3-admin.md`, `guide/03-admin.md` | Belum | RBAC dimiliki AK-03 (S2) |
| 6 | S4 Direktori → kartu | prompt S4 (v0.2), S1–S3 | `catalog/S4-direktori.md`, `guide/04-direktori.md` | Belum | 7 T2: 2–3 respons |
| 7 | S6 Tenant (T-01 saja) → kartu | prompt S6, S2–S5 | `catalog/S6-tenant.md`, `guide/06-tenant.md` | Belum | T-04/T-09 Spec ditahan. Kartu change-requests Bersyarat Q-43 |
| 8 | S99 indeks endpoint + cek bentrok/akses/cakupan | semua kartu | `guide/ENDPOINTS.md`, `catalog/REGISTRY.md` | Belum | Termasuk penyatuan registri dan daftar `type` error (UT-5) |
| 9 | Invarian modul pasca-demo (ringkas S7–S11) | prompt S7 (v0.2), S8–S11 | `catalog/S13-invarian.md` | Belum | Tanpa endpoint |
| 10 | (Opsional) openapi.yaml | ENDPOINTS.md | `openapi/openapi.yaml` | Ditunda | Bila Q-34 = contract-first |

Catatan urutan: pilot S5 (#3) sekarang membutuhkan #1–#2 saja (selesai). Bila ingin urutan prasyarat murni (S1→S2→S3→S4→S5→S6), tukar nomor 3 ke setelah 6 dan catat di sini.

**Keputusan menunggu (pemilik: Hisyam):**
- Q-34 gaya API (default usulan: REST tipis untuk `/guide`, admin monolit)
- Q-07 stack frontend (Blade/Livewire vs Inertia)
- Q-32 / Q-38 kunci kuota anonim (default usulan: token sesi bertanda tangan)
- Q-37 metode login admin (wajib MFA)
- Q-30 retensi log chat (butuh ahli hukum; pencatatan chat mati sampai ada keputusan, I-8)
- Pembekuan pelaporan (S7): Bagian 4 Final "dibangun paralel" vs Usulan v1.3 "dibekukan" (K-9)
- Setujui atau tolak klasifikasi Q-37/Q-38 sebagai "dapat dibalik"
- Q-39 dan Q-40: isi atau kosong? (dicadangkan)
- Q-41 (usulan): kanal pengiriman tautan koreksi pemilik (AUD-09)
- Q-42 (usulan): kode HTTP saat budget global habis (default `200` + `degraded_quota`)
- Q-43 (usulan): bentuk tautan sekali pakai `change-requests` (default fragmen URL)
- Q-44 (usulan): tingkat ASVS target R0 (default L1 + L2 terpilih)
- Q-45 (usulan): perangkat dan jaringan pengguna sasaran (ukur lewat OB-1 dan prototipe)
- Q-46 (usulan): retensi `audit_logs` dan log operasional (ahli hukum)
- Q-47 (usulan): WCAG AA vs "dasar" (default AA halaman kunci R0)
- Urutan #3: pilot S5 sekarang (default PANDUAN) atau urutan prasyarat murni (KN-9)

**Hutang spesifikasi:**
- Ganti nama `KATALOG-STANDART.md` → `KATALOG_STANDAR.md`; tempel patch #0 ke dalamnya.
- `MalangCity-Definition.md` di project masih v1.0 (usang); ganti dengan v1.3 atau hapus.
- Dokumen proyek §18: catat Q-29a, Q-30..Q-38, Q-41..Q-47 (Usulan). Katalog A11: koreksi "WCAG dasar". Dokumen §10 aturan 6 dan §11: selaraskan dengan audit (KN-3, KN-4).
- User stories: tambahkan US-50 dan US-51 (Usulan).
- Prompt S1, S3, S6, S8, S9, S11 belum dipatch; tabel alias §1 KATALOG v0.2 cukup untuk nama berkas lama.
- Ambang NFR [Belum ditetapkan] (PERF, COST, SEC, MEDIA, AVAIL) diisi dari baseline prototipe sebelum DoR S5.
- Verifikasi ke sumber resmi: nomor RFC problem-details, versi OWASP API Security/ASVS/Top 10 for LLM, WCAG 2.2, perilaku fragmen URL, PP 33/2026, PSE, aturan pramuwisata.