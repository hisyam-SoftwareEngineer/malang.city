# MalangCity Coding Standard — Power of 10

> Adaptasi "The Power of Ten: Rules for Developing Safety-Critical Code" (Gerard J. Holzmann,
> NASA/JPL; diterbitkan di Communications of the ACM, Juni 2006) ke stack TypeScript/Next.js/Prisma
> proyek ini. Atritusi aturan aslinya milik Holzmann; padanan di bawah adalah interpretasi tim
> untuk konteks web app, bukan kutipan verbatim. Standar ini berlaku BERSAMA konvensi yang sudah
> ada: `docs/ARCHITECTURE.md` (golden rules modul), `docs/SECURITY-RUNBOOK.md` (aturan keamanan),
> dan ESLint di `eslint.config.mjs` (yang menegakkan butir bertanda [MESIN]).

## Sepuluh aturan dan padanannya di repo

| # | Aturan Holzmann (parafrase) | Padanan TS/Next di repo ini | Penegakan |
|---|---|---|---|
| 1 | Batasi kontrol-flow ke konstruksi paling sederhana; hindari konstruksi rumit | Tanpa label/goto (`LabeledStatement`, `WithStatement` diblokir), tanpa `eval`/`new Function`; loop `for..of` atas koleksi terbatas atau `Promise.all`; satu titik keluar fungsi seperlunya (`noImplicitReturns`) | [MESIN] ESLint: `no-restricted-syntax` (Labeled/With), `no-eval`, `no-new-func`; tsconfig `noImplicitReturns`, `noFallthroughCasesInSwitch` |
| 2 | Semua loop punya batas atas statis; melebihi batas = error | Tidak ada loop tanpa batas di kode prod; iterasi berbasis koleksi wajib di-guard batas atas eksplisit (lihat `src/test-support/fixtures.ts`: `max` default 1000 → gagal keras bila fixture membengkak); iterasi `for(;;)`/`while(true)` tanpa break-budget dilarang | [MESIN] loader fixture berbatas; [REVIEW] loop baru wajib menunjukkan batas atas saat PR |
| 3 | Tanpa alokasi memori dinamis setelah inisialisasi | Tanpa cache/growable structure baru pasca-init di jalur request; satu-satunya memo diizinkan: singleton `prisma` (`shared/lib/prisma.ts`, inisialisasi sekali) dan `dummyHash` argon2 (satu slot) — keduanya tercatat sebagai pengecualian dengan pemilik | [REVIEW] PR yang menambah cache/singleton wajib mencantumkan alasan dan batas ukurannya |
| 4 | Fungsi tidak lebih panjang dari ~60 baris (satu halaman cetak) | Target ≤60 baris per fungsi/komponen; ambang keras review 100 | [MESIN] ESLint `max-lines-per-function`: warn 60; [REVIEW] >60 wajib pembenaran di PR |
| 5 | Kompleksitas siklomatik rata-rata < 10; asersi cukup padat (≥ ~2 per fungsi pada jalur kritis) | Kompleksitas per fungsi dibatasi 10; jalur auth/kuota/token wajib `invariant()`/gagal-keras (lihat `src/modules/auth/domain/invariant.ts`) atau error kode eksplisit — bukan jalur senyap | [MESIN] ESLint `complexity`: error 10; asersi diverifikasi saat review auth (risiko-1) |
| 6 | Utamakan pemeriksaan waktu-kompilasi; peringatan dianggap error | `tsc --noEmit` strict + `noUnusedLocals/Parameters`; ESLint level error untuk aturan batas modul/keamanan; CI menjalankan lint+typecheck+test sebelum merge | [MESIN] tsconfig strict lengkap; script `npm run typecheck`/`lint` |
| 7 | Data pada scope terkecil; tanpa data global berpemilik kabur | `prefer-const`, `no-var`, `no-param-reassign`; tanpa mutable module-scope baru; data lewat parameter/return; satu pemilik per state (repository/service) | [MESIN] ESLint aturan tersebut; [REVIEW] module-scope mutable baru = pengecualian beralasan |
| 8 | Batasi pemakaian preprocessor/makro-meta | Padanan TS: tanpa codegen/meta runtime (`eval`, `new Function`, refleksi); `tsconfig` path alias + Prisma generate = satu-satunya "compile config" yang diizinkan | [MESIN] `no-eval`/`no-new-func`; [REVIEW] dekorator/refleksi baru perlu persetujuan |
| 9 | Batasi indireksi/pointer | Padanan: maksimal satu lapis indireksi per konsep (route → service → repository → Prisma; domain murni tanpa wrapper tambahan); tanpa wrapper-per-wrapper atau refleksi dinamis properti | [REVIEW] arsitektur modul dipatroli saat PR; [MESIN] domain-beban-import ESLint |
| 10 | Kompilasi dengan peringatan setinggi mungkin dari hari pertama; lint bersih; review | `verify-env.ts` fail-fast; `npm audit` level high sebagai gerbang dependensi; review manusia wajib untuk risiko-1 (auth, kuota, hapus akun, MFA) — guide/02 §Konvensi | [MESIN] script `npm run audit`; [PROSES] review Hisyam untuk risiko-1 |

## Aturan proyek yang menyertai (tidak berasal dari Power of Ten)

Tetap berlaku dan tidak digantikan: modul 4-lapis + barrel import (`ARCHITECTURE.md`); domain
murni tanpa import Next/Prisma/React/env; `prisma.<model>` hanya di repositories; tanpa
`console.*` di `src/modules`/`src/app`; PII/token/IP mentah tidak masuk log; env satu pintu
(`env.ts`) fail-fast; fixture JSON portabel `fixtures/auth/`; Idempotency-Key pada POST penulis
data (KV-05); anti-enumeration pada respons login/forgot.

## Cara memakai berkas ini

- Reviewer PR auth (risiko-1) memakai tabel di atas sebagai ceklis wajib.
- Agent/AI yang menulis kode diwajibkan membaca berkas ini sebelum menyentuh `src/modules/**`.
- Pengecualian terhadap butir mana pun dicatat di bagian "Pengecualian terdaftar" di bawah,
  beserta pemilik dan alasan — pengecualian diam-dilarang.

## Pengecualian terdaftar

1. Singleton `prisma` (`src/shared/lib/prisma.ts`) — aturan #3; pemilik: repo-wide; alasan: pola
   standar koneksi tunggal, alokasi terjadi sekali per proses.
2. `Argon2PasswordHasher.dummyHash` (satu promise memo) — aturan #3; alasan: pad timing
   anti-enumeration; kapasitas satu slot.
3. `vitest`/dev scripts memakai `console` (di luar `src/modules`+`src/app`) — aturan keamanan
   proyek; alasan: skrip operasional dev tanpa jalur request pengguna.

*Rev 0.1 — 2026-12-18. Diperbarui saat aturan baru ditambahkan atau pengecualian dicatat.*
