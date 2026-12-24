# Security Runbook — MalangCity Codebase

> **Quick reference untuk developer yang kerja di repo ini.**
> Panduan lengkap dengan alasan dan konteks: `docs/tech/KEAMANAN-PROSEDUR.md` di root workspace.
> Dokumen ini: ceklis dan perintah yang bisa langsung dijalankan.

---

## ⚡ Setup Pertama Kali (clone fresh)

```bash
# 1. Copy template env
cp .env.example .env

# 2. Isi kunci wajib (generate nilai baru — jangan pakai nilai dari contoh)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# Paste hasil ke MALANG_USER_REF_KEY di .env
# Jalankan lagi untuk MALANG_MFA_KEY

# 3. Isi DATABASE_URL, NEXT_PUBLIC_SUPABASE_URL, dll. dari koordinasi tim

# 4. Verifikasi env
npx tsx scripts/verify-env.ts

# 5. Generate Prisma client
npx prisma generate --config prisma7.config.ts

# 6. Jalankan migrasi lokal
npx prisma migrate dev --config prisma7.config.ts
```

---

## 🔑 Variabel Env — Status Wajib

| Variabel | Wajib | Keterangan |
|---|---|---|
| `DATABASE_URL` | ✅ | Koneksi Postgres/Supabase |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | URL Supabase publik |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Kunci publik Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Kunci service role (bypass RLS) — **jaga ketat** |
| `MALANG_USER_REF_KEY` | ✅ | HMAC key untuk `user_ref` kuota AI — min 32 byte |
| `MALANG_MFA_KEY` | ⚠️ Sebelum build AK-07 | Kunci enkripsi `mfa_secret` — min 32 byte |
| `AI_DAILY_QUOTA` | Default: 20 | Kuota AI per akun per hari |
| `AI_PROVIDER_API_KEY` | Sebelum AI Guide aktif | Kunci LLM provider |
| `AI_DAILY_COST_CAP_IDR` | Default: 100000 | Budget harian LLM (Rp) |

---

## 🔍 Verifikasi Kunci Auth (jalankan setelah clone atau rotasi)

```bash
# Dari direktori MalangCity/
node -e "
const fs = require('fs');
const lines = fs.readFileSync('.env', 'utf8').split('\n');
const get = (k) => { const l = lines.find(x => x.startsWith(k+'=')); return l ? l.split('=')[1].replace(/\"/g,'') : ''; };
const checks = [
  ['MALANG_USER_REF_KEY', get('MALANG_USER_REF_KEY'), 32, true],
  ['MALANG_MFA_KEY',      get('MALANG_MFA_KEY'),      32, false],
];
let ok = true;
checks.forEach(([name, val, min, required]) => {
  const pass = val.length >= min;
  const icon = pass ? '✓' : (required ? '✗ FAIL' : '⚠ KOSONG');
  console.log(icon, name, val.length ? val.length+' chars' : '(tidak di-set)');
  if (!pass && required) ok = false;
});
process.exit(ok ? 0 : 1);
"
```

---

## 🚫 Hal yang TIDAK Boleh Dilakukan

### Di kode (akan ditolak PR review):
```typescript
// ❌ Menyimpan ID asli sebagai kunci kuota
await db.aiQuotaUsage.upsert({ where: { userRef: session.userId } }) // SALAH

// ✅ Pakai user_ref HMAC
import { computeUserRef } from '@/modules/auth/domain/user-ref'
const userRef = computeUserRef(env.MALANG_USER_REF_KEY, session.userId)
await db.aiQuotaUsage.upsert({ where: { userRef } }) // BENAR

// ❌ Log PII
console.log('User login:', user.email) // SALAH

// ✅ Log tanpa PII
console.log('User login: role=%s', user.role) // BENAR

// ❌ Simpan IP mentah
await db.session.create({ data: { ip: request.headers.get('x-forwarded-for') } }) // SALAH

// ✅ Hash IP
const ipHash = sha256(request.headers.get('x-forwarded-for') ?? '')
await db.session.create({ data: { ipHash } }) // BENAR

// ❌ Akses AI Guide tanpa cek sesi
export async function POST(req: Request) {
  const body = await req.json()
  return callLLM(body) // SALAH — tidak ada auth check
}

// ✅ Cek sesi di servis, bukan hanya middleware
export async function POST(req: Request) {
  const session = await getSession(req) // throws 401 jika tidak ada
  return aiGuideService.answer(session.userId, body) // BENAR
}
```

### Di database:
```sql
-- ❌ Jangan UPDATE atau DELETE di tabel ini
DELETE FROM audit_logs WHERE ...      -- DILARANG (I-4)
UPDATE listing_facts SET ...          -- DILARANG (I-3) — tambah baris baru + null-kan current_marker

-- ✅ Cara hapus data percakapan (hanya via proses AK-10)
-- Jalankan lewat service layer, bukan query langsung di produksi
```

---

## 🗄️ Prisma — Perintah Aman

```bash
# Generate client setelah edit schema
npx prisma generate --config prisma7.config.ts

# Migrasi lokal (development only)
npx prisma migrate dev --name "nama-migrasi" --config prisma7.config.ts

# Migrasi production/staging (JANGAN dev)
npx prisma migrate deploy --config prisma7.config.ts

# Validasi schema tanpa koneksi DB
npx prisma validate --config prisma7.config.ts

# Lihat status migrasi
npx prisma migrate status --config prisma7.config.ts

# ❌ JANGAN jalankan ini di produksi:
# npx prisma migrate reset   ← menghapus semua data
# npx prisma db push         ← bypass migration history
```

---

## 🏗️ Struktur Modul — Aturan Domain Murni

```
src/modules/auth/
├── domain/          ← TypeScript murni, TANPA import Next/Prisma/React
│   ├── user-ref.ts         (computeUserRef)
│   ├── otp.ts              (generateOtp, verifyOtp)
│   ├── session.ts          (isSessionValid, rotateToken)
│   ├── mfa.ts              (generateSecret, verifyTotp)
│   ├── rate-limit.ts       (shouldRateLimit)
│   └── account-deletion.ts (buildDeletionPlan)
├── repositories/    ← Prisma konkret (boleh import @prisma/client)
│   ├── user.repository.ts
│   ├── session.repository.ts
│   └── otp.repository.ts
├── services/        ← Orkestrasi domain + repo; boleh import env
│   └── auth.service.ts
└── index.ts         ← Public API barrel
```

**Tes domain:** gunakan fixture JSON di `fixtures/auth/` — portabel ke PHP tanpa perubahan.

---

## 📋 PR Checklist — Fitur Auth

Sebelum buka PR yang menyentuh autentikasi:

- [ ] Tidak ada token/secret/OTP di log atau response error
- [ ] Cookie sesi: `HttpOnly`, `Secure`, `SameSite=Lax`
- [ ] Semua endpoint login punya rate limit
- [ ] Tes anti-enumeration: pesan error sama untuk email dikenal/tidak dikenal
- [ ] Tes cabut sesi: cookie lama ditolak setelah logout
- [ ] `users.id` tidak tersimpan di tabel kuota (hanya `userRef`)
- [ ] Tidak ada `guestKey` atau sesi anonim untuk AI Guide
- [ ] Modul domain bersih dari import Next/Prisma
- [ ] Fixture JSON ada di `fixtures/auth/` untuk logika domain baru

---

## 🆘 Darurat — Kunci Bocor

```bash
# LANGKAH 1: Generate kunci baru SEKARANG
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# LANGKAH 2: Update .env di SEMUA environment (lokal + staging + produksi)

# LANGKAH 3: Restart server

# LANGKAH 4: Jika bocor ke git history — hapus dari history
# (koordinasi dengan seluruh tim dulu — ini menulis ulang history)
npx git-filter-repo --path .env --invert-paths
# ATAU gunakan BFG Repo Cleaner

# LANGKAH 5: Force push (hati-hati — koordinasi tim)
git push --force-with-lease origin main

# LANGKAH 6: Catat insiden di CHANGELOG.md
```

> Panduan lengkap rotasi kunci (termasuk dampak ke user_ref dan mfa_secret):
> `docs/tech/KEAMANAN-PROSEDUR.md` §2.4 dan §2.5

---

## 🔗 Referensi Cepat

| Topik | Lokasi |
|---|---|
| Panduan keamanan lengkap | `docs/tech/KEAMANAN-PROSEDUR.md` (root workspace) |
| Spec auth S2 | `catalog/S2-akun.md` rev 0.2 |
| NFR keamanan & privasi | `catalog/S1-nfr.md` §2.2 (SEC), §2.3 (PRIV) |
| Konvensi API (kuota, error) | `guide/00-konvensi-api.md` rev 0.3 |
| Arsitektur modul | `docs/ARCHITECTURE.md` (file ini) |
| Standar mutu kode (Power of 10) | `docs/CODING-STANDARD.md` (file ini) |
| Invarian wajib | `docs/tech/audit-teknis-schema.md` §A.4.1 (I-1..I-8) |
| Status proyek | `PROJECT_STATE.md` (root workspace) |

---

*Rev 0.1 — 2026-12-09. Perbarui dokumen ini saat ada perubahan prosedur atau kunci baru ditambah.*
