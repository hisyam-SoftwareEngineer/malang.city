---
doc: docs/features/02-ai-guide/data-schema.md
rev: 0.1
tanggal: 2026-12-09
status: Usulan
baca-bila: Skema DB AI Guide; menulis migrasi; memahami relasi percakapan dan kuota
sumber: docs/tech/audit-teknis-schema.md §A.4.3; catalog/S5-ai-guide.md §7
---

# AI Guide — Skema Data

> **Sumber kebenaran:** `docs/tech/audit-teknis-schema.md` §A.4.3.
> File ini adalah ringkasan — konflik → audit-teknis-schema.md menang.

---

## Tabel AI Guide (5 tabel)

### `ai_conversations`
Satu baris per sesi percakapan pengguna.

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | ULID | — |
| `user_id` | FK NOT NULL → `users` | **D2 FINAL: wajib ada** (tidak boleh NULL — gap G-04 sudah dipatch) |
| `locale` | TEXT | Bahasa sesi |
| `ui_mode` | TEXT nullable | `default` / `simple`; hanya konteks sesi, **tidak disimpan permanen** (NFR-A11Y-03) |
| `origin_country` | TEXT nullable | Kasar (dari IP/Accept-Language); sumber [Tidak diketahui] |
| `referral_source_id` | FK nullable → `referral_sources` | Untuk Digital Concierge T-10 |
| `consent_version` | TEXT | Versi kebijakan privasi saat sesi dibuat |
| `purge_after` | TIMESTAMPTZ NOT NULL | **I-8: wajib ada**; fail-closed bila retensi belum dikonfigurasi |

### `ai_messages`
Satu baris per pesan (pertanyaan pengguna atau jawaban AI).

| Kolom | Tipe | Catatan |
|---|---|---|
| `session_id` | FK → `ai_conversations` | — |
| `role` | TEXT | `user` / `assistant` |
| `content` | TEXT (terenkripsi) | Isi pesan; terenkripsi di DB |
| `outcome` | TEXT | Enum stabil (lihat features.md) |
| `model_id` | TEXT | Model LLM yang dipakai |
| `prompt_version` | TEXT | Versi template prompt |
| `corpus_version` | TEXT | Hash deterministik himpunan fakta aktif saat jawaban dibuat |
| `tokens_in` / `tokens_out` | INT | Untuk tracking biaya |
| `latency_ms` | INT | — |
| `validator_result` | JSON | Hasil per klaim: `{fact_id, passed: bool}` |
| `purge_after` | TIMESTAMPTZ NOT NULL | I-8 |

### `ai_message_sources`
Sumber yang dikutip dalam satu jawaban.

| Kolom | Tipe | Catatan |
|---|---|---|
| `message_id` | FK → `ai_messages` | — |
| `fact_id` | FK → `listing_facts` | Fakta spesifik yang dikutip |
| `freshness_at_answer` | TEXT | Status freshness saat jawaban dibuat (bukan saat dibaca) |

### `unanswered_queries`
Pertanyaan yang tidak bisa dijawab — bekal verifikasi data berikutnya.

| Kolom | Tipe | Catatan |
|---|---|---|
| `normalized_hash` | TEXT | Hash pertanyaan yang dinormalisasi |
| `normalized_text` | TEXT | Teks ternormalisasi dan teredaksi (bukan teks mentah — risiko PII) |
| `reason` | TEXT | `no_data` / `stale_data` / `out_of_scope` / `policy_block` / `validator_fail` |
| `occurrences` | INT | Berapa kali ditanyakan |
| `locale` | TEXT | — |
| `status` | TEXT | `open` / `resolved` |

**Unique:** `(normalized_hash, locale, reason)`.
Redaksi heuristik tidak menjamin bebas PII → diperlakukan sebagai data berisiko.

### `referral_sources`
Kode perantara untuk Digital Concierge (T-10).

| Kolom | Tipe | Catatan |
|---|---|---|
| `code` | TEXT UNIQUE | Kode QR/tautan |
| `label` | TEXT | Nama perantara |
| `type` | TEXT | `hotel` / `homestay` / `agent` / `campus` / `community` / `event` / `other` |
| `active` | BOOLEAN | — |

**Tanpa PII** — hanya kode dan tipe.

---

## Kuota (Bukan Tabel DB — Disimpan di DB atau Cache)

```
ai_quota_usage:
  userRef    VARCHAR(64)   -- hex(HMAC-SHA256(key, users.id)); BUKAN users.id mentah
  periodDate DATE          -- Tanggal di Asia/Jakarta
  count      INT           -- Jumlah pertanyaan hari ini
  PK: (userRef, periodDate)
  Increment: atomik (upsert)
```

Ini adalah **tabel DB** (bukan Redis) untuk portabilitas Laravel. Redis adalah optimisasi R1.

---

## Yang Tidak Ada di DB (By Design)

- **Konteks percakapan N=3**: dikirim klien tiap request (D1 stateless) — tidak disimpan di server
- **IP mentah**: hanya `ip_hash` di `ai_conversations` atau sessions (abuse audit)
- **Teks pertanyaan mentah**: hanya `normalized_hash` di `unanswered_queries`
- **`guestKey` / sesi anonim**: dihapus (gap G-04 sudah dipatch — D2 FINAL)
- **`corpus_version`** bukan tabel: hash deterministik atas himpunan fakta aktif yang published, dihitung saat dibutuhkan
