---
doc: docs/decisions/ADR-001-codebase-malangcity.md
status: Accepted
date: 2026-12-23
deciders: Hisyam (pemilik proyek)
resolves: K-baru-01
---

# ADR-001 — Codebase `MalangCity/` diterima sebagai MVP sah

## Konteks

Per 2026-12-09, direktori `MalangCity/` sudah berisi kode scaffold MVP lengkap: Next.js App Router,
Prisma schema multi-file, modul auth (`src/modules/auth/`), halaman i18n (ID/EN), dan konfigurasi
tooling. Situasi ini bertentangan dengan pernyataan sebelumnya "belum ada kode". Keputusan ini
diformalkan sebagai ADR agar semua label `[Usulan; menunggu ratifikasi Hisyam]` yang terkait
dengan pemilihan kode dapat ditutup.

## Keputusan

**Codebase `MalangCity/` DITERIMA** sebagai basis implementasi MVP malang.city.

Stack yang dikonfirmasi:

| Komponen | Versi |
|---|---|
| Next.js | 16.4.6 |
| Prisma | 7.10.1 |
| Database | PostgreSQL via Supabase |
| Runtime | Node.js 20 |

Tidak ada penggantian atau migrasi ke framework lain di R0. Portabilitas ke Laravel tetap menjadi
target jangka panjang (keputusan domain-first dipertahankan).

## Konsekuensi

- Semua label `[Usulan]` pada keputusan yang menyentuh kode (stack, struktur direktori, konvensi
  error, standar mutu) dinyatakan **resolved** per tanggal ADR ini.
- K-baru-01 ditutup di `PROJECT_STATE.md`.
- 9 gap skema Prisma (G-01..G-09) yang tercatat di `catalog/S2-akun.md §J` sudah dipatch
  sebelum ADR ini; patch dianggap bagian dari penerimaan codebase.
- Perintah developer yang masih harus dijalankan secara manual (migrasi DB, seed) tidak
  terpengaruh oleh ADR ini — lihat `PROJECT_STATE.md` §Tugas berikutnya.

## Validasi

Validasi dijalankan pada 2026-12-23 dari direktori `d:\Project\Malang.city\MalangCity\`.

### `npm install --legacy-peer-deps`

```
npm warn deprecated eslint@9.39.5: This version is no longer supported. Please see https://eslint.org/version-support for other options.

added 25 packages, changed 30 packages, and audited 529 packages in 4m

167 packages are looking for funding
  run `npm fund` for details

6 vulnerabilities (1 low, 4 high, 1 critical)
To address issues that do not require attention, run:
  npm audit fix
To address all issues (including breaking changes), run:
  npm audit fix --force
Run `npm audit` for details.
```

**Exit code: 0** (sukses — `--legacy-peer-deps` diperlukan karena konflik peer dependency antara
`@types/node@^20` yang dideklarasikan proyek dan `vitest@5.1.2` yang membutuhkan
`@types/node@^22||>=24`; ini adalah masalah deklarasi peer-dep, bukan inkompatibilitas runtime).

### `npx prisma validate --config prisma7.config.ts`

```
Loaded Prisma config from prisma7.config.ts.
Prisma schema loaded from prisma\schema.
The schemas at prisma\schema are valid ✓
```

**Exit code: 0** (sukses — semua schema Prisma valid tanpa error).
