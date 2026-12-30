---
doc: PROJECT_STATE
project: malang.city
tanggal: 2026-12-31
status: Usulan (keputusan kerja; ratifikasi formal Hisyam menyusul)
fungsi: Potret status proyek per akhir sesi. Perbarui berkas ini TIAP AKHIR SESI.
---

# PROJECT_STATE — malang.city

## Fase
Pra-MVP (spesifikasi + scaffold kode). Target: **demo Januari 2027** — 25–30 listing terverifikasi
Klojen + AI Guide (RAG), tim inti 3 orang.

**K-baru-01 RESOLVED (2026-12-23):** Codebase `MalangCity/` diterima sebagai MVP sah — Next.js
16.4.6 + Prisma 7.10.1 + PostgreSQL/Supabase. `npm install --legacy-peer-deps` dan
`npx prisma validate --config prisma7.config.ts` keduanya exit 0. ADR formal:
`docs/decisions/ADR-001-codebase-malangcity.md`.

**FINAL VERIFICATION (2026-12-24):** Semua 10 problem root-cause selesai. Test suite: 15 file, 111 tests pass. Lint: 0 errors. Typecheck: 0 errors. Prisma validate: valid.

## Verifikasi Akhir (2026-12-24)

| Check | Hasil | Catatan |
|---|---|---|
| `npx prisma validate --config prisma7.config.ts` | ✅ valid | Schemas at prisma\schema are valid |
| `npm run lint` | ✅ 0 errors | 3 warnings (pre-existing max-lines-per-function) |
| `npm run typecheck` | ✅ 0 errors | tsc --noEmit clean |
| `npm run test` | ✅ 111/111 pass | 15 test files |

## Verifikasi FEAT-001 Directory Backend (2026-12-30)
| Check | Hasil |
|---|---|
| `npx prisma validate --config prisma7.config.ts` | valid |
| `npm run lint` | 0 error (2 warning max-lines pre-existing) |
| `npm run typecheck` | 0 error |
| `npm run test` | 190/190 pass, 22 file uji |
| `npm run build` | sukses (prisma generate + next build) |

## Verifikasi Business Directory Flows FEAT-002..004 (2026-12-31)
Rute baru sesi ini: publik `/[locale]/places` + `/[locale]/places/[slug]` (root `/` kini redirect ke `/id/places`); admin `/[locale]/admin` (dasbor status verifikasi), `/[locale]/admin/places`, `/admin/places/new`, `/admin/places/[id]`; API web-monolith `/api/admin/places` (GET/POST), `/api/admin/places/[id]` (PATCH), `/api/admin/places/[id]/verification` (POST). Dev seed (`prisma/seed.ts`) kini menabuh 12 listing Klojen (9 VERIFIED, 1 UNVERIFIED, 1 PENDING, 1 EXPIRED) + profil aksesibilitas + VerificationVisit + AuditLog STATUS_CHANGED, plus bootstrap staf admin/kurator/editor (DEV_ADMIN_*/DEV_KURATOR_*/DEV_EDITOR_*; kunci baru terdokumentasi di `.env.example` saja).

| Check | Hasil |
|---|---|
| `npm run db:seed` (dev DB remote) | exit 0; aman dijalankan ulang (upsert + insert-or-skip); bootstrap staf dilewati karena DEV_*_PASSWORD belum diset di `.env` lokal |
| `npx prisma validate --config prisma7.config.ts` | valid (`prisma/schema` + `prisma/migrations` tak tersentuh) |
| `npm run lint` | 0 error, 6 warning max-lines pre-existing |
| `npm run typecheck` | 0 error |
| `npm run test` | 200/200 pass, 23 file uji (termasuk admin-routes + deployment-regression + routes-resilience) |
| `npm run build` | sukses (prisma generate + next build; probe statis `/api/directory` masih mencetak 2 baris status=500 karena DB tak tersedia di build env — tanpa efek runtime) |
| `git status --porcelain .env` | kosong (`.env` tetap untracked) |

## Keputusan terbaru (decision log)
- **D2 FINAL (login-only):** AI Guide HANYA untuk pengguna yang SUDAH LOGIN; kuota ketat per akun (`user_ref`); tanpa akses anonim; `ip_hash` hanya rate-limit penyalahgunaan. Menunggu ratifikasi formal Hisyam.
- **D2a ADDRESSED:** Sesi anonim diizinkan HANYA dari QR referral — satu kuota AI gratis per sesi. Berstatus Usulan, menunggu ratifikasi Hisyam.
- **Q-65 RESOLVED (2026-12-23):** auth = sesi server-side custom — token opaque ≥32 byte di cookie `HttpOnly; Secure; SameSite=Lax`, hash SHA-256 di tabel `sessions`.
- **Q-64 default mock:** antarmuka `EmailSender` + implementasi mock untuk dev/test; `nodemailer` SMTP untuk produksi.
- **G-09:** format error `{ ok, error: { code, message } }` dipertahankan sebagai konvensi proyek.
- Pembekuan S7, S8, S10 s/d pasca-demo [Usulan, K-9].

- **D4 enforce backend (2026-12-30):** `placeQuerySchema.verifiedOnly` default TRUE; repository memakai `publicVerificationFilter` sehingga EXPIRED tidak pernah muncul di jalur baca publik (`findPlaces`, `findPublicPlaceBySlug`); admin CRUD + verifikasi (VerificationVisit + AuditLog append-only action STATUS_CHANGED) tersedia via layanan `admin*` modul direktori; predikat peran admin|kurator|editor (verifikasi hanya admin|kurator).
- **D4 default publik diterapkan di UI (2026-12-31, sumber docs/features/00-overview.md):** listing publik `/[locale]/places` hanya merender VERIFIED; detail `/[locale]/places/[slug]` memanggil `notFound()` untuk non-VERIFIED; EXPIRED tidak pernah tampil di permukaan publik; UNVERIFIED/PENDING hanya terlihat di area admin.
- **Matriks peran staf diimplementasikan (2026-12-31, sumber docs/features/05-admin/overview.md §tabel peran):** admin = kelola semua; kurator = verifikasi listing + ubah fakta lapangan; editor = buat/ubah draf listing saja, TIDAK bisa mengubah status verifikasi. Dijalankan oleh predikat `canCreatePlace`/`canUpdatePlace` (admin|kurator|editor) dan `canChangeVerification` (admin|kurator), gate layout admin (`/[locale]/admin/*`, redirect login session_required|forbidden) dan gate API `/api/admin/places*` (401 unauthenticated / 403 forbidden) + header `idempotency-key` pada semua tulis.

## Flag ratifikasi pemilik (open — menunggu keputusan Hisyam)
- **Matriks peran admin/kurator/editor** — implementasi mengikuti tabel docs/features/05-admin/overview.md; menunggu konfirmasi formal (kurator boleh verifikasi; editor draf saja).
- **Persetujuan change_request pemilik usaha** — belum diimplementasikan; ditunda karena S6 crowdsourcing dibekukan s/d pasca-demo (model pending changes menunggu trust level).
- **Saklar `show_hard_stale`** — TIDAK ditambahkan ke permukaan publik; konfigurasi sistem admin-only belum dibangun, default D4 verified-only dipakai. Butuh keputusan pemilik bila ingin toggle publik.
- **Seed dev memakai `isDummySeed: false`** — 12 listing Klojen hasil seed hanya dilindungi guard NODE_ENV=production di `prisma/seed.ts` (US-36), bukan oleh flag kolom; keputusan kepemilikan/penandaan data dev di DB produksi menunggu ratifikasi.
- **Batch 2 middleware/proxy locale-redirect** — masih open; solusi saat ini root-page redirect `/` → `/id/places` + cek sesi per-halaman (Next 16 mengganti nama middleware → proxy; file middleware/proxy sengaja tidak ditambahkan).
## Risiko aktif
- **Q-59 — friksi login (lansia/tamu hotel setelah scan QR) = KRITIS** (konsekuensi D2 FINAL; uji K2/K3/K5 belum dieksekusi).
- `argon2` = modul native: verifikasi build di Windows saat install (fallback `bcrypt`).
- Demo Januari 2027 (tim 3 orang).
- Ratifikasi formal Hisyam atas D2 FINAL, D2a, pembekuan, dan default Q-65/Q-64/G-09 masih pending.

## Open question aktif
~~Q-29a ADDRESSED (2026-12-23): LLM provider abstraction selesai.~~
~~Q-59 ADDRESSED (2026-12-23): D2a progressive disclosure diimplementasikan + rencana uji usabilitas siap. Keputusan D2a berstatus Usulan.~~
~~Q-30 ADDRESSED (2026-12-23): schema patched, PII scrubber, unanswered-query hash; legal brief siap.~~
~~Q-55 ADDRESSED: schema patched, consent domain logic, consent page, endpoint; legal opinion pending.~~
~~Q-65 RESOLVED 2026-12-23~~. ~~K-baru-01 RESOLVED 2026-12-23~~.
Q-37, Q-56, Q-57, Q-63 — reserved/open.

---

## RINGKASAN 10 PROBLEM ROOT-CAUSE

### P1 — Baseline Auth Validation
**Status: SELESAI (commit 3c5877b, 2026-12-23)** — 65 tests pass, lint 0 errors, typecheck 0 errors.

### P2 — Q-65: Session Architecture
**Status: SELESAI** — custom server-side session, token opaque, hash SHA-256. Commit: 3c5877b.

### P3 — Batch 1 Auth Implementation
**Status: SELESAI (commit 3c5877b)** — login, signup, forgot/reset password, sesi custom, rate limit, admin seed, 65 tests.

### P4 — Q-29a: LLM Provider Abstraction
**Status: SELESAI (commit 2f5bd81)** — `LlmClient` interface, `MockLlmClient`, `OpenAiCompatibleLlmClient`, factory; env checklist; 69 tests.

### P5 — Q-59 + D2a: Progressive Disclosure Auth
**Status: SELESAI (commit 2f5bd81)** — `anon-session.ts`, `AiChatSession` schema nullable userId + anonSessionHash; 82 tests.

### P6 — Q-30: Chat Log Retention (Privacy by Design)
**Status: SELESAI (commit cf7a72a)**

Deliverables:
- Schema: `purgeAfter DateTime?`, `userRef String? @db.VarChar(64)` di `AiChatMessage`; comment Q-30 pada kolom `content`
- `MalangCity/src/modules/ai-guide/domain/pii-scrubber.ts` — `scrubPii()` pure function: strip nomor HP Indonesia, email, NIK 16 digit
- `MalangCity/src/modules/ai-guide/domain/unanswered-query.ts` — `computeNormalisedHash()`: scrubPii → lowercase → SHA-256
- 10 test PII scrubber + 8 test unanswered-query
- `docs/legal/consent-versions.md` — tabel versi persetujuan
- `docs/legal/q30-q55-legal-brief.md` — brief hukum profesional untuk konsultan privasi Indonesia

Deferred: prisma migrate (memerlukan DB lokal), pendapat hukum eksternal, job purge otomatis.

### P7 — Q-55: Age Gate + Layered Consent
**Status: SELESAI (commit cf7a72a)**

Deliverables:
- Schema: `consentVersion String?`, `ageConfirmedAt DateTime?` di model `User` (`core.prisma`)
- Env: `CONSENT_POLICY_VERSION` (default "v1") di `env.ts` dan `.env.example`
- `MalangCity/src/modules/auth/domain/consent.ts` — `recordConsent`, `checkConsentStatus`, `buildConsentRenewalTrigger` (pure functions)
- 11 test consent domain
- `MalangCity/src/app/[locale]/consent/page.tsx` — halaman consent (privacy summary, age declaration, accept/decline)
- `MalangCity/src/app/api/v1/auth/consent/route.ts` — POST endpoint: validate session → recordConsent → write ConsentLog → update user
- `MalangCity/src/modules/core/i18n/dictionary.ts` — `consent.*` keys (id + en)
- `docs/legal/q30-q55-legal-brief.md` — brief hukum Q-30 dan Q-55

Deferred: prisma migrate, pendapat hukum eksternal.

### P8 — Crowdsourcing Foundation (Curator Capacity)
**Status: SELESAI (commit 5bba203)**

Deliverables:
- Schema: `trustLevel Int @default(0)` di model `User` (`core.prisma`); model `VerificationVisit` dengan `effortMinutesJson Json?` di `directory.prisma`; back-relation `Place.verificationVisits` dan `User.verificationVisits`
- `docs/research/curator-throughput-template.md` — template pengukuran throughput kurator (tabel, instruksi, analisis p50/p90)
- `docs/features/04-tenant/S6-spec-draft.md` — draft spesifikasi S6: Wikipedia Pending Changes model, payload schema, batch review UI, trust-level escalation rules, go/no-go trigger

Deferred: prisma migrate, ratifikasi S6 Hisyam, implementasi penuh S6 (R1 pasca-demo).

### P9 — A-B2 UMKM Price Interviews + A-B3 Hotel MVC Test
**Status: INSTRUMEN SELESAI — riset lapangan belum dijalankan (commit 656edd9)**

Deliverables:
- `docs/research/skrip-wawancara-v1.md` — Modul K4-P (Gabor-Granger, 5 pertanyaan JTBD, tangga harga Rp 50k → 300k/bulan, ambang go/no-go, kolom rekam)
- `docs/research/k5-channel-validation.md` — skrip wawancara hotel bilingual, instruksi uji MVC, go/no-go T-10 (≥2 dari 5 hotel)
- `docs/research/lembar-catat.md` — kolom Sinyal Komitmen UMKM (K4), seksi K5 MVC
- `docs/research/market-size.md` — template riset sekunder ukuran pasar

Riset lapangan: **belum dijalankan.** Semua instrumen berstatus Usulan. Tidak ada `[Data-internal]` sampai sesi wawancara K4/K5 dieksekusi.

### P10 — Narasi Pitch Investor (Honest)
**Status: SELESAI (commit 7974feb, outer repo)**

Deliverables:
- `docs/ideation/11b-pitch-narrative.md` — narasi pitch investor satu halaman, semua klaim berlabel (`[Fakta-sekunder]`, `[Hipotesis]`, `[Akan diukur saat demo]`, `[Tidak diketahui]`, `[Ideasi]`). Mencakup: masalah, solusi + diferensiasi, beachhead Klojen demo Jan 2027, pasar, 4 aliran pendapatan M1–M4 dengan evidence level + go/no-go trigger, roadmap ekspansi, risiko jujur, kebutuhan saat ini.

---

## Yang masih memerlukan aksi eksternal

### Keputusan Hisyam yang pending
- **Q-29a checklist** — environment checklist di `docs/tech/environment-checklist.md` siap; Hisyam perlu meratifikasi keputusan provider LLM (OpenAI vs self-hosted)
- **D2a ratifikasi** — progressive disclosure QR referral saat ini berstatus Usulan; Hisyam perlu meratifikasi secara formal
- **D2 FINAL ratifikasi** — login-wajib untuk AI Guide; berstatus Usulan

### Legal (menunggu pihak eksternal)
- `docs/legal/q30-q55-legal-brief.md` sudah siap — pendapat hukum dari konsultan privasi Indonesia belum diterima
- Brief mencakup: dasar hukum retensi chat (Q-30), layered consent dan age gate (Q-55), UU PDP No. 27/2022, PP PSTE

### Riset lapangan (belum dijalankan)
- **A-B2** — instrumen Gabor-Granger UMKM siap di `docs/research/skrip-wawancara-v1.md` Modul K4-P; wawancara n ≥ 20 UMKM Klojen belum dilakukan
- **A-B3** — instrumen MVC hotel siap di `docs/research/k5-channel-validation.md`; deployment QR + observasi 2 minggu belum dilakukan
- **K2/K3/K5 usability test** — rencana siap di `docs/research/q59-usability-test-plan.md`; eksekusi belum

### DB migration (memerlukan DB lokal)
Semua skema Prisma sudah diperbarui di `MalangCity/prisma/schema/`. Migration belum dijalankan karena memerlukan koneksi database lokal. Developer wajib menjalankan:
```bash
npx prisma migrate dev --config prisma7.config.ts
```
Skema yang belum dimigrasikan: `purgeAfter`/`userRef` (Q-30), `consentVersion`/`ageConfirmedAt` (Q-55), `trustLevel`/`VerificationVisit` (P8), `anonSessionHash`/`anonExpiresAt` (D2a).

---

## Tugas berikutnya (Batch 2+)
### Business Directory Flows (workflow 2026-12-30 — SELESAI)
- ~~**FEAT-002** UI publik direktori~~ SELESAI (commit dac2441) — search/filter JS-free via form GET, detail slug VERIFIED-only, teks bilingual via dictionary.
- ~~**FEAT-003** UI + route admin/kurator/editor~~ SELESAI (commit 22b6463) — route web-monolith `/api/admin/places*`, gate sesi + predikat peran, header idempotency-key pada POST/PATCH.
- ~~**FEAT-004** seed dev + dokumentasi sesi~~ SELESAI (commit FEAT-004) — listing Klojen + staf kurator/editor di `prisma/seed.ts`, kunci DEV_KURATOR_*/DEV_EDITOR_* di `.env.example`, refresh PROJECT_STATE.


### Auth Batch 2
- **Google OIDC AK-01b** — `openid-client` sudah ada di deps; env `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` sudah di `.env.example`
- **OTP email AK-01c** — `nodemailer` + `otplib` sudah ada; design: 6-digit, TTL 10 menit, max 3 attempt
- **Kuota `user_ref` AK-09** — rate limit per user per hari untuk AI Guide
- **MFA TOTP AK-07** — `otplib` + `qrcode` sudah ada di deps

### Middleware
- `middleware.ts` — locale redirect (default → `id`) + guard `/admin/*` (session check + role admin)

### DB Migration
```bash
npx prisma migrate dev --config prisma7.config.ts
```
Jalankan di environment lokal dengan `DATABASE_URL` yang valid sebelum setiap sesi dev.

### Riset lapangan
1. Jalankan wawancara A-B2 UMKM (Modul K4-P, `docs/research/skrip-wawancara-v1.md`)
2. Jalankan MVC hotel A-B3 (`docs/research/k5-channel-validation.md`), amati 2 minggu
3. Isi `docs/research/lembar-catat.md` dengan data hasil wawancara
4. Isi `docs/research/market-size.md` dengan data sekunder aktual

### Legal
- Kirimkan `docs/legal/q30-q55-legal-brief.md` ke konsultan privasi eksternal
- Tunggu pendapat hukum sebelum mengaktifkan penyimpanan `content` di `AiChatMessage`

### Pasca-demo (R1)
- Implementasi penuh S6 crowdsourcing (batch review UI, trust escalation, endpoint)
- Pengukuran throughput kurator (`docs/research/curator-throughput-template.md`) H-7 sebelum demo
- Keputusan go/no-go S6
- Ekspansi Klojen → Kota Malang (E1)

---

## Git log (MalangCity repo — 2026-12-31)
```
<HEAD> chore(seed): FEAT-004 dev seed Klojen + staf kurator/editor, env docs, PROJECT_STATE refresh
22b6463 feat(admin): staff-gated admin area with places CRUD API and verification workflow (FEAT-003)
dac2441 feat(directory): public places browser UI (FEAT-002)
337a823 feat(directory): backend directory module - D4 visibility, role permissions, admin CRUD + verification (FEAT-001)
c6f51df (origin/main, origin/HEAD)  api error
f21ee77  prisma migration
b7d87e3 Perbaiki validasi form login
21c3222 fix(deps,a11y-shell): resolve vitest peer conflict and Cache Components prerender failures
```

## Git log (outer repo d:\Project\Malang.city — 2026-12-24)
```
7974feb (HEAD -> master) docs(ideation): honest investor pitch narrative (11b-pitch-narrative.md)
656edd9 docs(research): A-B2 UMKM price interviews, A-B3 hotel MVC test, market-size template
159d640 docs(S6): curator-throughput template, S6 spec draft, PROJECT_STATE P8
70b3e92 docs: add complete relational database schema for malang.city
a9f341f docs: add complete relational database schema (schema.sql, schema-design.md, schema.prisma)
23a2d4e feat(ai-guide): Q-29a addressed — env checklist + PROJECT_STATE update
3f8cc06 docs: update PROJECT_STATE — batch-1 auth validation passed (Problem 3)
a78554f docs: ADR-001 codebase acceptance (K-baru-01) + Q-65 auth library ratification
```

## Instruksi
Perbarui berkas ini di TIAP AKHIR SESI: fase, keputusan, risiko, open question, tugas berikutnya, tanggal.
