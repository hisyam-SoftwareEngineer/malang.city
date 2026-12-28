---
doc: docs/PROJECT-MAP.md
rev: 0.3
tanggal: 2026-12-18
status: Usulan
fungsi: >
  Peta semua berkas dokumentasi proyek malang.city.
  AI coding agent: baca berkas ini dulu untuk memutuskan bagian mana yang perlu dibaca.
  Manusia: gunakan sebagai titik masuk saat bingung dokumen mana yang relevan.
---

# PROJECT MAP — malang.city

> **Cara baca.** Tiap baris = satu berkas. Kolom "Baca bila" membantu AI memutuskan
> apakah berkas itu relevan untuk tugas tertentu tanpa harus membuka semuanya.

---

## 1. Status Proyek dan Keputusan

| Berkas | Isi singkat | Baca bila |
|---|---|---|
| `PROJECT_STATE.md` | Status terkini, tugas aktif, risiko, open question | Awal setiap sesi; mau tahu tugas berikutnya |
| `PANDUAN_GUIDE_DEVELOPER.md` | Instruksi sesi AI + pelacak progres §9 | Mau tahu baris tugas aktif; akhir sesi (update §9) |
| `CHANGELOG.md` | Riwayat perubahan lintas berkas | Ada konflik versi; mau tahu kapan sesuatu berubah |
| `dokumentasi_proyek_malang_city_v1_3.md` | **Dokumen induk.** Visi, segmen, decision log (Bagian 4 = satu-satunya sumber Final), model bisnis, semua fitur mentah | Butuh keputusan Final; pertanyaan bisnis/strategi |
| `MalangCity-Definition.md` | Stub penunjuk ke dokumen induk (bukan isi) | Hanya untuk navigasi; jangan pakai sebagai sumber |

---

## 2. Standar dan Konvensi

| Berkas | Isi singkat | Baca bila |
|---|---|---|
| `KATALOG_STANDAR.md` | Aturan ID, format spec, prosedur tahap A–I | Menulis spec baru; mau tahu nomor ID tertinggi |
| `guide/00-konvensi-api.md` | KV-01..12: format error, kuota, idempotensi, paginasi | Menulis atau mengubah endpoint API |
| `docs/tech/KEAMANAN-PROSEDUR.md` | Panduan keamanan lengkap: kunci, rotasi, insiden, DB | Menyentuh auth, kunci, DB, deploy |
| `MalangCity/docs/SECURITY-RUNBOOK.md` | Ceklis keamanan cepat untuk developer di codebase | Setup pertama; PR auth; darurat kunci bocor |
| `MalangCity/docs/ARCHITECTURE.md` | Arsitektur modular monolith, golden rules per modul | Menambah modul baru; cek konvensi folder |
| `MalangCity/docs/CODING-STANDARD.md` | Standar mutu kode: adaptasi Power-of-10 Holzmann + aturan proyek (ESLint/tsconfig gates) | Menulis/mereview kode di `src/modules/**` atau `src/app/**` |

---

## 3. Spesifikasi Fitur (Catalog)

> Format: `catalog/Sx-<modul>.md` = spec analis lengkap dengan AC Gherkin.
> Dibuat dari prompt di `prompts/`.

| Berkas | Modul | Rev | Status | Baca bila |
|---|---|---|---|---|
| `catalog/S1-nfr.md` | NFR lintas modul (82 NFR, 16 kategori) | 0.1-rekon.1 | Selesai | Butuh NFR spesifik; menulis spec modul baru |
| `catalog/S2-akun.md` | Akun & Identitas (AK-01..11) | 0.3 | Selesai | Implementasi auth; AK-01c/d/06/07/08/10/11 (AK-11 = lupa password staf, baru 2026-12-18) |
| `catalog/S5-ai-guide.md` | AI Guide (RAG, grounding, kuota) | 0.3 | Selesai | Implementasi AI Guide; pipeline RAG |
| `catalog/S3-admin.md` | Admin & Moderasi | — | Belum ada | — |
| `catalog/S4-direktori.md` | Direktori listing | — | Belum ada | — |
| `catalog/S6-tenant.md` | Tenant & Monetisasi | — | Belum ada | — |

---

## 4. Kartu Developer (Guide)

> Format: `guide/0x-<modul>.md` = endpoint, aturan wajib, DoD per fitur.
> Proyeksi dari catalog.

| Berkas | Modul | Rev | Status | Baca bila |
|---|---|---|---|---|
| `guide/00-konvensi-api.md` | Konvensi API global | 0.3 | Selesai | Sebelum menulis endpoint apa pun |
| `guide/02-akun.md` | Akun: AK-01a/b (bagian 1, +tabel endpoint) + AK-01c/d/06/07/08/10/11 (bagian 2) | 0.4 | Selesai | Implementasi auth; kartu AK-11 baru 2026-12-18 |
| `guide/05-ai-guide.md` | AI Guide: endpoint + guardrail + data | 0.2 | Selesai | Implementasi AI Guide |
| `guide/03-admin.md` | Admin | — | Belum ada | — |
| `guide/04-direktori.md` | Direktori | — | Belum ada | — |

---

## 5. Brief per Fitur (Design + Context, dibagi per section)

> Dibuat 2026-12-09. Tiap modul dipecah menjadi section-section terpisah.
> AI: baca hanya section yang relevan dengan tugas — tidak perlu baca semua.

| Berkas | Isi | Baca bila |
|---|---|---|
| `docs/features/00-overview.md` | Visi, segmen pengguna, keputusan utama, status MVP | Orientasi proyek; pertanyaan "ini untuk siapa?" |
| `docs/features/01-direktori/overview.md` | Problem + JTBD direktori | Mulai mengerjakan S4 |
| `docs/features/01-direktori/features.md` | Daftar fitur W-01..W-14 + prioritas | Cek fitur apa saja yang ada di direktori |
| `docs/features/01-direktori/data-schema.md` | Entitas listing, fakta, jam buka, media + invarian | Skema DB direktori; migrasi |
| `docs/features/01-direktori/user-stories.md` | US terkait direktori | Verifikasi AC sesuai user need |
| `docs/features/02-ai-guide/overview.md` | Problem + JTBD AI Guide + keputusan D1-D5 | Mulai atau tinjau AI Guide |
| `docs/features/02-ai-guide/features.md` | Daftar fitur A-01..A-09 + prioritas | Cek fitur AI Guide |
| `docs/features/02-ai-guide/guardrails.md` | Invarian I-1..I-8, grounding, anti-injeksi, kuota | **Wajib baca** sebelum menyentuh pipeline AI |
| `docs/features/02-ai-guide/data-schema.md` | Tabel ai_conversations, ai_messages, kuota, dll. | Skema DB AI Guide |
| `docs/features/02-ai-guide/user-stories.md` | US-14..US-22 + US-32..US-35 | Verifikasi AC AI Guide |
| `docs/features/03-akun/overview.md` | Problem + JTBD akun + D2 FINAL + keputusan sesi 2026-12-18 (Q-65, AK-11, sign-up) | Mulai atau tinjau modul auth |
| `docs/features/03-akun/features.md` | Daftar fitur AK-01..AK-11 + prioritas + status | Cek fitur auth mana yang sudah/belum ada |
| `docs/features/03-akun/data-schema.md` | Tabel users, sessions, OTP, MFA, reset token, kuota + gap skema | Skema DB auth; migrasi |
| `docs/features/03-akun/user-stories.md` | US-56..US-63 + US-19 | Verifikasi AC auth |
| `docs/features/04-tenant/overview.md` | Problem + JTBD tenant + status R0 vs R1 | Mulai atau tinjau S6 |
| `docs/features/04-tenant/features.md` | Daftar fitur T-01..T-10 + prioritas | Cek fitur tenant |
| `docs/features/05-admin/overview.md` | Problem + JTBD admin + RBAC | Mulai atau tinjau S3 |
| `docs/features/05-admin/features.md` | Daftar fitur admin + kill switch | Cek fitur admin |
| `docs/features/06-frozen/status.md` | Status modul dibekukan: pelaporan, ruang, notifikasi | Mau tahu kenapa S7/S8/S10 tidak ada endpoint |

---

## 5a. Ideation (Peta Pikiran)

> Dibuat 2026-12-14. Struktur mindmap: akar + cabang, semua berkas flat di `docs/ideation/`
> (satu cabang = satu berkas bernomor) agar mudah disortir dan dipindahkan utuh.
> Semua isi berstatus [Usulan]/[Ideasi]; decision log tetap sumber kebenaran.
> Mulai dari `docs/ideation/00-root.md` (indeks + diagram + aturan perluasan).

| Berkas | Isi | Baca bila |
|---|---|---|
| `docs/ideation/00-root.md` | Akar: diagram mindmap, indeks cabang, aturan section, cara transfer | Titik masuk ideation |
| `docs/ideation/01-visi-misi.md` | Visi, lapisan ambisi, misi kandidat, north-star kandidat | Orientasi; pitch |
| `docs/ideation/02-pasar-dan-pengguna.md` | Segmen K1..K5, JTBD, beachhead Klojen, celah data pasar | Validasi segmen |
| `docs/ideation/03-model-bisnis.md` | Aliran pendapatan M1..M4, kerangka ekonomi unit, prinsip monetisasi | Keputusan monetisasi (S6) |
| `docs/ideation/04-moat-dan-keunggulan.md` | Tesis moat data terkurasi, non-moat, ancaman | Posisi kompetitif |
| `docs/ideation/05-produk-dan-pengalaman.md` | Produk inti, loop produk, prinsip UX, pembekuan s.d. demo | Prioritas fitur |
| `docs/ideation/06-teknologi-dan-arsitektur.md` | Ringkasan stack + alasan bisnisnya + risiko teknis terbuka | Kelayakan teknis |
| `docs/ideation/07-go-to-market.md` | Urutan masuk pasar, gerbang riset, pesan posisi | Akuisisi awal |
| `docs/ideation/08-risiko-dan-asumsi.md` | Risiko terbuka, asumsi A-B1..A-B4, kriteria kill [Ideasi] | Sebelum keputusan besar |
| `docs/ideation/09-roadmap-dan-milestone.md` | Milestone demo Jan 2027 + urutan pasca-demo + titik tinjau | Perencanaan rilis |
| `docs/ideation/10-ekspansi-dan-opsi.md` | Opsi E1..E5 jangka panjang (replikasi kota, B2B data, dll.) | Brainstorm; pitch jangka panjang |
| `docs/ideation/11-fitur.md` | Ringkasan semua fitur lintas modul (W/A/AK/T/admin) + status spec dan rilis R0/R1+ | Menjawab "fitur apa saja yang ada" |

### Ideation versi ringkas (pembaca umum) — `docs/ideation-simple/`

> Versi non-jargon dari ideation untuk anggota tim baru, investor, atasan, pembaca umum:
> akar + 7 cabang singkat; tiap berkas ±2–3 menit baca. Rincian tetap di ideation lengkap.

| Berkas | Isi | Baca bila |
|---|---|---|
| `docs/ideation-simple/00-root.md` | Akar: peta berkas + aturan versi ringkas | Titik masuk versi ringkas |
| `docs/ideation-simple/01-apa-ini.md` | Masalah + solusi + kalimat satu baris | Baru kenal proyek |
| `docs/ideation-simple/02-untuk-siapa.md` | Empat profil pengguna + urutan prioritas | Menjelaskan ke pihak luar |
| `docs/ideation-simple/03-kenapa-dipercaya.md` | Jawaban "bedanya dengan Google/AI lain?" | Pertanyaan pembeda |
| `docs/ideation-simple/04-cara-pakai.md` | Perjalanan wisatawan + tamu hotel memakai QR | Demo; cerita ke pengguna |
| `docs/ideation-simple/05-uang-dari-mana.md` | Empat sumber pendapatan sederhana + kejujuran angka | Bicara investor/atasan |
| `docs/ideation-simple/06-rencana-berikutnya.md` | Target demo Jan 2027 + urutan pasca-demo | Rapat kemajuan |
| `docs/ideation-simple/07-risiko-jujur.md` | Enam risiko utama dalam bahasa awam | Evaluasi sebelum komit |
| `docs/ideation-simple/08-fitur-apa-aja.md` | Daftar fitur per jenis pengguna (wisatawan/UMKM/hotel/tim) berlabel [sekarang]/[nanti] | Menjawab "fiturnya apa saja" untuk pembaca umum |



## 6. Teknis

| Berkas | Isi singkat | Baca bila |
|---|---|---|
| `docs/tech/audit-teknis-schema.md` | Skema kanonis 21 tabel, invarian I-1..I-8, prinsip API §B.5, tingkat risiko §B.6 | **Sumber kebenaran skema DB**; sebelum migrasi |
| `docs/tech/KEAMANAN-PROSEDUR.md` | Prosedur keamanan operasional | Rotasi kunci; insiden; deploy |
| `MalangCity/prisma/schema/` | Schema Prisma multi-file (implementasi MVP) | Mau lihat/edit skema konkret |
| `MalangCity/src/shared/lib/env.ts` | Semua variabel env + validasi Zod | Cek env yang diperlukan fitur |
| `MalangCity/scripts/verify-env.ts` | Skrip verifikasi env | Troubleshoot env tidak lengkap |

---

## 7. Riset dan Produk

| Berkas | Isi singkat | Baca bila |
|---|---|---|
| `docs/research/panduan-wawancara.md` | Hipotesis H-01..H-12; segmen K1..K5 | Butuh definisi segmen pengguna; mau desain uji |
| `docs/research/skrip-wawancara-v1.md` | Skrip wawancara K1-S1..K5 | Menyiapkan sesi wawancara lapangan |
| `docs/research/lembar-catat.md` | Template pencatatan observasi lapangan | Mencatat data lapangan |
| `docs/product/katalog-fitur.md` | Registry semua fitur per kategori (A1..A11) + prioritas | Inventaris fitur; cek ID yang sudah ada |
| `docs/product/user-stories.md` | US-01..US-55 (US-56..62 di catalog/S2) | Keterlacakan fitur ke kebutuhan pengguna |

---

## 8. Prompt Tahap (untuk menjalankan sesi spec baru)

> Berkas di `prompts/` adalah instruksi untuk sesi AI menghasilkan `catalog/Sx-*.md`.
> Jangan edit langsung — tulis patch di `patches/` lalu tempel.

| Berkas | Tahap | Status |
|---|---|---|
| `prompts/S1-nfr.prompt.md` | NFR | Selesai (hasil: catalog/S1-nfr.md) |
| `prompts/S2-akun.prompt.md` | Akun | Selesai v0.3 + P-08c + D2 FINAL |
| `prompts/S3-admin.prompt.md` | Admin | Direkonstruksi 2026-12-05; belum dijalankan |
| `prompts/S4-direktori.prompt.md` | Direktori | Direkonstruksi 2026-12-05; belum dijalankan |
| `prompts/S5-ai-guide.prompt.md` | AI Guide | Selesai (hasil: catalog/S5-ai-guide.md rev 0.3) |
| `prompts/S6-tenant.prompt.md` | Tenant | Direkonstruksi; belum dijalankan |
| `prompts/S7-pelaporan.prompt.md` | Pelaporan | DIBEKUKAN s/d pasca-demo |
| `prompts/S8-ruang-laporan.prompt.md` | Ruang Laporan | DIBEKUKAN s/d pasca-demo |
| `prompts/S9-event-tiket.prompt.md` | Event & Tiket | Belum dijalankan |
| `prompts/S10-notifikasi.prompt.md` | Notifikasi | DIBEKUKAN (kecuali email OTP) |
| `prompts/S11-komunitas-data.prompt.md` | Komunitas & Data | Belum dijalankan |
| `prompts/S99-rekonsiliasi.prompt.md` | Rekonsiliasi S99 | Belum dijalankan |

---

## 9. Arsip

> Berkas di `docs/archive/` adalah versi lama yang sudah digantikan. Jangan pakai sebagai referensi.
> Baca hanya bila butuh konteks historis (mis. "kenapa keputusan X diambil").

---

*Rev 0.3 — 2026-12-18. Perbarui tiap kali berkas baru ditambah atau status berubah.*
