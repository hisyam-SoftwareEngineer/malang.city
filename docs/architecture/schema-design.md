---
doc: docs/architecture/schema-design.md
rev: 1.0
tanggal: 2026-12-23
status: Final (design artifact — not a feature spec)
baca-bila: Memahami keputusan desain skema DB; audit skema; menulis migrasi; review PR skema
sumber: docs/tech/audit-teknis-schema.md §A.4; catalog/S1-nfr.md; catalog/S2-akun.md;
        docs/features/01-direktori/data-schema.md; docs/features/02-ai-guide/data-schema.md;
        MalangCity/prisma/schema/core.prisma; MalangCity/prisma/schema/ai-guide.prisma
---

# malang.city — Schema Design Document

## Overview

The malang.city database is split across six named PostgreSQL schemas. Each schema groups tables by domain and isolation requirement. The intent is explicit: a schema boundary is a data governance boundary, not just a namespace.

```
public      auth/session tables, audit_logs, system_config, visitor_metrics
direktori   listings, facts, verification, media — the core verified data
ai_guide    conversations, messages, quota, unanswered queries
akun        consent_logs (UU PDP compliance)
tenant      business claims, packages
admin       (placeholder schema; no independent tables in R0)
```

The total table count is 27 (21 R0 tables from audit-teknis-schema §A.4.2 plus 6 auth tables added after Q-65 was resolved). All tables follow three rules: UUID primary key, `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`, and at least one index beyond the PK.

---

## Schema separation rationale

**public** holds identity and cross-cutting infrastructure. Every other schema has FK references into `public.users`. Keeping auth tables in `public` avoids circular cross-schema FK dependency graphs.

**direktori** is the highest-value schema: it holds the verified data that is the product's core moat. Its tables are either append-only (listing_facts, listing_opening_hours) or guarded by explicit publish/consent gates (listings, listing_media).

**ai_guide** is isolated because it has the strictest privacy requirements: encrypted content, purge_after NOT NULL on two tables, and a quota table that deliberately avoids storing raw user IDs.

**akun** holds consent logs separately so that future DPA/UU PDP audits can be scoped to this schema without touching the larger direktori tables.

**tenant** is separated because tenant monetisation is R1+ and may eventually run with different database permissions than the read-mostly directori schema.

---

## Per-module sections

### public schema

#### users

The core identity table. One row per registered account.

| Column | Type | Rationale |
|---|---|---|
| id | UUID | PK — gen_random_uuid() for R0, replaceable with uuid_generate_v7() |
| email | TEXT UNIQUE nullable | PII — nullified on soft-delete (AK-10) |
| name | TEXT nullable | PII — nullified on soft-delete |
| role | TEXT CHECK | String not PG enum — MySQL/Laravel portability (G-01) |
| preferred_locale | TEXT | 'id'/'en' — UI language preference (G-03) |
| google_sub | TEXT UNIQUE nullable | OAuth Google sub claim; PII — nullified on delete |
| password_hash | TEXT nullable | Argon2 — only for staff; NULL for Google-only users |
| email_verified_at | TIMESTAMPTZ nullable | NULL = unverified; AK-01d gate |
| mfa_secret | TEXT nullable | AES-encrypted with MALANG_MFA_KEY (NFR-PRIV-07); nullified on delete |
| mfa_enabled_at | TIMESTAMPTZ nullable | AK-07 |
| deleted_at | TIMESTAMPTZ nullable | Soft-delete (AK-10); keeps row for audit reconciliation |
| created_at / updated_at | TIMESTAMPTZ | Standard audit columns |

**Soft-delete design**: on account deletion (AK-10) the nine-step atomic procedure nullifies PII columns (`email`, `name`, `google_sub`, `mfa_secret`) and sets `deleted_at`. The row stays so that `audit_logs` FK references remain intact and `actor` can be replaced with `'[deleted]'`. All partial indexes on `users` filter `WHERE deleted_at IS NULL` to exclude soft-deleted rows from business queries.

#### sessions

Server-side session store (Q-65 resolution). Token plaintext lives only in the `HttpOnly; Secure; SameSite=Lax` cookie. The database stores only `SHA-256(token_plaintext)`. `ip_hash` and `user_agent_hash` are stored as `SHA-256` hashes for abuse audit only — they are never used as quota keys (NFR-PRIV-03).

#### email_verification_tokens / password_reset_tokens

Both follow the same pattern: SHA-256 of the token stored; plaintext sent in an email link; `used_at` prevents replay. `password_reset_tokens` cascades delete via FK so the AK-10 account deletion procedure cleans them automatically.

#### otp_requests

`email_hash = SHA-256(email)`. `code_hash = Argon2(otp)`. No raw email or OTP stored. Rate-limit window is enforced by counting rows in `(email_hash, expires_at)` range.

#### mfa_backup_codes

Argon2 hashes. Single-use: `used_at` set on consumption. The `ON DELETE CASCADE` FK ensures cleanup on account deletion.

#### login_attempts

Rate-limit counters. `UNIQUE(email_hash, ip_hash, window_start)` is the natural composite window key. No raw PII.

#### audit_logs

**Append-only** (I-4). Three indexes cover the three major read patterns: by actor (admin reviewing a user's actions), by subject (listing history page), by action type (monitoring dashboard). The application role must have UPDATE/DELETE revoked at the database level.

#### system_config

Key/value store for admin-tunable runtime configuration: `show_hard_stale`, `ai_kill_switch`, `ai_daily_budget_idr`, TTL overrides. `updated_by` is a denormalised string (not a FK) so the config row survives if the admin account is deleted.

#### visitor_metrics

Aggregated zero-PII metrics. The `UNIQUE(date, locale, origin_country)` constraint enables an atomic UPSERT increment pattern.

---

### akun schema

#### consent_logs

One row per consent grant or revoke per purpose per policy version. The `(user_id, purpose, granted_at DESC)` index serves the common "find latest consent for user+purpose" lookup pattern. Separated into the `akun` schema so UU PDP auditors can scope their review without touching the listings data.

---

### direktori schema

#### districts / categories / tags

Reference tables seeded at deployment. `slug` is UNIQUE in all three for URL routing. `categories` and `tags` are bilingual (name_id, name_en).

#### fact_definitions

Defines every possible `fact_key` slug. The PK is the slug itself (`key TEXT NOT NULL`), making it a natural lookup key without a UUID indirection. Key design decisions:

- `data_type CHECK (data_type IN ('text','int','bool','decimal','json'))` — determines which `value_*` column in `listing_facts` holds the value.
- `soft_ttl_days` / `hard_ttl_days` — per-fact-type TTL. Default values: price/hours 30/90 days, accessibility/halal 180/365 days, coordinates none. All configured, never hardcoded.
- `ai_visible BOOLEAN` — only facts with `ai_visible=true` enter the LLM context (AUD-06, I-7).
- `is_sensitive BOOLEAN DEFAULT false` — facts with `is_sensitive=true` are blocked until legal clearance (I-5). Boot-check: `SELECT COUNT(*) FROM direktori.fact_definitions WHERE is_sensitive = true` = 0 at launch.

#### listings

The central entity. Key design decisions:

- `publish_state TEXT CHECK (...)` not a PG enum — MySQL portability.
- `is_dummy BOOLEAN NOT NULL DEFAULT false` — I-1 boot-check. The partial index `idx_listings_published_real` (`WHERE publish_state='published' AND is_dummy=false`) is the production read index. All application queries for the directory page must use this filter.
- `row_version INT` — optimistic lock for three concurrent curators. App increments on write; rejects if stored version ≠ expected version.
- `search_vector TSVECTOR` — maintained by `listings_search_vector_trigger`. GIN indexed. Weights: `A` for `name`, `B` for `address_text`. Uses `indonesian` text search config; fallback to `simple` for English queries can be added as an additional index.
- `lat/lng DECIMAL(10,7)` — ~1 cm precision. No automatic expiry.

#### listing_facts

**Append-only** (I-3). The append-only + `current_marker` pattern:

```
To correct a fact:
  1. INSERT new row with current_marker = 1 (new value)
  2. UPDATE old row: SET current_marker = NULL
     (this UPDATE is the only permitted write; it archives, it does not change the value)
```

`UNIQUE(listing_id, fact_key, current_marker)` enforces one active row per (listing, fact). It works portably because PostgreSQL treats `NULL ≠ NULL` in unique indexes, so multiple historical rows (all with `current_marker = NULL`) coexist without violating the constraint.

Freshness is calculated at query time, not stored:

```sql
-- soft-stale check
observed_at + (soft_ttl_days * INTERVAL '1 day') < NOW()

-- hard-stale check
observed_at + (hard_ttl_days * INTERVAL '1 day') < NOW()
```

`verification_id NOT NULL` enforces that every fact was produced by an identifiable verification visit (I-1).

#### verification_visits

One row per verification event. `method CHECK (...)` distinguishes data quality tiers: `on_site` > `phone` > `owner_submission`. `effort_minutes_json` is a JSONB map of `{ step: minutes }` for OB-3 cost tracking. `cash_cost_idr INT` stores integer rupiah (I-6).

#### listing_opening_hours

**Append-only** (I-3). Same `current_marker` pattern as `listing_facts`. Multiple rows per day allowed for split hours. `closes_next_day BOOLEAN` handles midnight-crossing schedules. Holidays are not modelled — AI must say "regular hours" and not infer open/closed on holidays.

#### listing_translations

`source_hash = SHA-256(source_text)` enables cache invalidation (AUD-11, NFR-DATA-06): if the source text changes, the hash changes, the cache row is stale. The `UNIQUE(listing_id, field, locale)` index serves as both a lookup and a uniqueness constraint — only one translation per (listing, field, locale) is active.

#### listing_media

`sha256` for deduplication. `is_public = false` by default. It may only be flipped to `true` by the application when both conditions hold: `consent publish_photos` is active AND `privacy_reviewed_at` is set (I-7). EXIF is stripped on upload before storage (AUD-15).

#### listing_consents

Three scope values only: `verify`, `publish_text`, `publish_photos`. Consent is recorded per scope, not as a single boolean. This allows partial consent (e.g., owner consents to verify but not publish photos). `revoked_at` is set without deleting the row, preserving the audit trail.

#### listing_tag

Simple many-to-many join table with a composite PK `(listing_id, tag_id)`. Both FKs cascade delete.

#### change_requests

Owner-submitted correction proposals via a single-use token link. The token is SHA-256 hashed. `payload_json` is the proposed change set. `contact_encrypted` holds the owner's contact info AES-encrypted; it is purged after the request is resolved (AUD-09). The status `needs_visit` triggers a new `verification_visit` creation.

#### online_claim_checks

Cross-reference records against online sources during verification visits (H-01 demo statistic: "Y% of online information does not match ground truth").

---

### ai_guide schema

#### referral_sources

QR/link codes for Digital Concierge (T-10, D2a). No PII. `type` determines whether a referral source enables progressive disclosure for anonymous sessions (D2a). `active BOOLEAN` allows disabling without deleting.

#### ai_conversations

**D2 FINAL**: `user_id NOT NULL`. No anonymous AI access (NFR-AI-13, G-04). `purge_after NOT NULL` enforces fail-closed retention (I-8): if the application cannot determine a retention policy, it must not create the row.

`ui_mode` is stored as session context only — it is never used to infer permanent preferences about disability or age (NFR-A11Y-03, G-02). It is set at session creation from the user's current UI state and forgotten after the session.

`origin_country` is coarse (from `Accept-Language` or CDN header) and nullable. No raw IP is stored (NFR-PRIV-11).

#### ai_messages

**Append-only** (I-3). `content` is encrypted at the application layer (AES-256-GCM) before storage (NFR-PRIV-07). `purge_after NOT NULL` (I-8). The `outcome` enum is frozen — adding values requires a spec change.

`corpus_version` is a deterministic hash of the set of active published facts at the time of the answer. It serves as a cache key for answer caching (A-25, NFR-AI-07): if the corpus changes, the cache key changes.

`validator_result JSONB` stores per-claim validation results: `[{fact_id: "...", passed: true}]`. This enables post-hoc audit of which claims passed or failed the validator (AUD-02).

#### ai_message_sources

The immutable evidence chain: `fact_id` references the specific, immutable row in `listing_facts` that was used in the answer. Because `listing_facts` is append-only, `fact_id` always points to the same value and timestamp. `freshness_at_answer` preserves the freshness status at the time of the answer, not at the time of reading.

#### ai_quota_usage

Composite PK `(user_ref, period_date)`. `user_ref = hex(HMAC-SHA256(MALANG_USER_REF_KEY, users.id))` — never raw `users.id` (NFR-PRIV-03). The design uses a database table (not Redis) for portability to Laravel; Redis is an R1 optimization. Atomic UPSERT increment is the write pattern.

#### unanswered_queries

`UNIQUE(normalized_hash, locale, reason)` deduplicates repeated occurrences into a single row with an incrementing `occurrences` counter. `normalized_text` is heuristically redacted but not guaranteed to be PII-free; it must be treated as sensitive data and never surfaced raw in analytics.

---

### tenant schema

#### business_claims

One claim per (listing, user) in practice, though the schema does not enforce this — a user could re-claim after rejection. `verified_by` is nullable (not all claims need curator review in future automation). Three-state status: `pending → verified | rejected`.

#### tenant_packages

R1+ table, included in the schema to avoid a future breaking migration. Tied to a `business_claim` (not directly to a user or listing), which means a claim must be verified before a package can be activated. `price_idr INT` — I-6 integer rupiah.

---

## Invariants section

| ID | Invariant | Enforcement |
|---|---|---|
| I-1 | `is_dummy=true` never reaches production | Partial index `idx_listings_published_real (WHERE publish_state='published' AND is_dummy=false)`. Boot-check query: `SELECT COUNT(*) FROM direktori.listings WHERE is_dummy=true AND publish_state='published'` must return 0. CI fails if non-zero. |
| I-2 | Sources and dates in AI answers rendered by server, not written by LLM | No schema enforcement; enforced in the AI pipeline. `ai_message_sources.fact_id` stores the reference; server renders from DB. |
| I-3 | `listing_facts`, `listing_opening_hours`, `ai_messages` append-only | REVOKE UPDATE, DELETE on these tables from app_role. `current_marker` enables logical archiving without physical UPDATE of values. |
| I-4 | `audit_logs` append-only | REVOKE UPDATE, DELETE on `audit_logs` from app_role. |
| I-5 | No fact_definitions with `is_sensitive=true` until legal clearance | Boot-check: `SELECT COUNT(*) FROM direktori.fact_definitions WHERE is_sensitive=true` must be 0 at launch. |
| I-6 | Money = INT rupiah; timestamps = TIMESTAMPTZ; hours = TIME (WIB local) | CHECK constraints on money columns not needed (INT type enforces no decimals). `TIMESTAMPTZ` on all datetime columns. `TIME` (not `TIMESTAMPTZ`) on `opens_at`/`closes_at`. |
| I-7 | Owner content not AI-visible without curator consent | `fact_definitions.ai_visible=false` default. `change_requests` payload goes to `listing_facts` only after curator approval. |
| I-8 | `purge_after NOT NULL` on `ai_conversations` and `ai_messages` | `NOT NULL` constraint in DDL. App must reject AI session creation if retention policy is not configured. |

---

## Index Strategy section

Every index is listed below by table, with its name, columns, type, and the query pattern it serves.

### public.users

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_users_email_active | (email) WHERE deleted_at IS NULL | BTREE partial | Login lookup by email, excluding soft-deleted accounts |
| idx_users_role_active | (role) WHERE deleted_at IS NULL | BTREE partial | RBAC role queries; admin list; active staff roster |

### public.sessions

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_sessions_user_id | (user_id) | BTREE | "All sessions for user" — logout, revoke-all (AK-06) |
| idx_sessions_active | (expires_at) WHERE expires_at > NOW() | BTREE partial | Session validation hot path; only non-expired sessions |

### public.email_verification_tokens

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_email_verif_tokens_user_id | (user_id) | BTREE | "Find tokens for user" — admin resend flow |

### public.password_reset_tokens

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_password_reset_tokens_user_id | (user_id) | BTREE | "Find reset tokens for user" — single active token enforcement |

### public.otp_requests

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_otp_requests_email_hash | (email_hash, expires_at) | BTREE composite | Rate-limit window count per email hash |

### public.mfa_backup_codes

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_mfa_backup_codes_user_id | (user_id) | BTREE | "All backup codes for user" — validation, cleanup on MFA disable |

### public.login_attempts

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_login_attempts_lookup | (email_hash, window_start) | BTREE composite | "Count attempts for email in window" — rate-limit check |

### public.audit_logs

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_audit_logs_actor_time | (actor, occurred_at DESC) | BTREE | "All events by actor in time range" — admin audit viewer |
| idx_audit_logs_subject | (subject_type, subject_id, occurred_at DESC) | BTREE | "All events on a subject entity" — listing history page |
| idx_audit_logs_action_time | (action, occurred_at DESC) | BTREE | "Recent events by action type" — monitoring |

### akun.consent_logs

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_consent_logs_user_purpose | (user_id, purpose, granted_at DESC) | BTREE | "Latest consent for user+purpose" — GDPR/UU PDP check at request time |

### direktori.districts / categories / tags

No additional indexes beyond PK and UNIQUE slug constraints. These are small reference tables (5–50 rows); sequential scan is faster than index scan.

### direktori.fact_definitions

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_fact_definitions_filterable | (filterable) WHERE filterable=true | BTREE partial | "All filterable facts" — filter sidebar render |
| idx_fact_definitions_ai_visible | (ai_visible) WHERE ai_visible=true | BTREE partial | "All ai_visible facts" — LLM context build |

### direktori.listings

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listings_search_vector | (search_vector) | GIN | Full-text search over name + address_text (W-03) |
| idx_listings_category_id | (category_id) | BTREE | FK lookup; filter by category |
| idx_listings_district_id | (district_id) | BTREE | FK lookup; filter by district |
| idx_listings_published_real | (district_id, category_id) WHERE publish_state='published' AND is_dummy=false | BTREE partial | I-1: production directory page — the main read hot path |
| idx_listings_pending_curation | (created_at DESC) WHERE publish_state IN ('draft','review') | BTREE partial | Admin curation queue |

### direktori.listing_facts

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_facts_listing_id | (listing_id) | BTREE | "All facts for listing" — full fact set retrieval |
| idx_listing_facts_verification_id | (verification_id) | BTREE | "All facts from a visit" — verification review |
| idx_listing_facts_active | (listing_id, fact_key) WHERE current_marker=1 | BTREE partial | "Current active fact value" — the production read path |
| idx_listing_facts_active_time | (listing_id, observed_at DESC) WHERE current_marker=1 | BTREE partial | "Current facts ordered by observation date" — freshness calculation |

### direktori.verification_visits

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_verification_visits_listing_id | (listing_id) | BTREE | "All visits for listing" — verification history |
| idx_verification_visits_verified_by | (verified_by) | BTREE | "All visits by curator" — curator activity report |
| idx_verification_visits_listing_time | (listing_id, visited_at DESC) | BTREE composite | "Latest visit for listing" — freshness reference |

### direktori.listing_opening_hours

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_hours_listing_id | (listing_id) | BTREE | "All hours for listing" — listing page load |
| idx_listing_hours_active | (listing_id, day_of_week) WHERE current_marker=1 | BTREE partial | W-03 "open now" filter — production hot path |

### direktori.listing_translations

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_translations_listing_id | (listing_id) | BTREE | "All translations for listing" — full listing load |
| idx_listing_translations_lookup | (listing_id, field, locale) UNIQUE | BTREE | "Translation of field X in locale Y" — UI rendering; also enforces uniqueness |

### direktori.listing_media

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_media_listing_id | (listing_id) | BTREE | "All media for listing" — listing page load |
| idx_listing_media_public | (listing_id) WHERE is_public=true | BTREE partial | "Public photos only" — UI media display |

### direktori.listing_consents

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_consents_listing_scope | (listing_id, scope) | BTREE composite | "Is consent active for scope?" — publish gate check |

### direktori.listing_tag

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_listing_tag_tag_id | (tag_id) | BTREE | "All listings for tag" — tag filter page |

### direktori.change_requests

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_change_requests_listing_id | (listing_id) | BTREE | "All requests for listing" — curator review |
| idx_change_requests_pending | (created_at DESC) WHERE status='pending' | BTREE partial | Curator pending queue |

### direktori.online_claim_checks

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_online_claim_checks_verification_id | (verification_id) | BTREE | "All checks for visit" — verification review |

### ai_guide.referral_sources

No additional indexes beyond PK and UNIQUE code constraint. Small table.

### ai_guide.ai_conversations

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_ai_conversations_user_id | (user_id) | BTREE | "All conversations for user" — quota check; account deletion purge |
| idx_ai_conversations_referral_source_id | (referral_source_id) | BTREE | "Conversations by referral source" — Digital Concierge analytics |
| idx_ai_conversations_purge | (purge_after) WHERE purge_after < NOW() | BTREE partial | Purge job: finds expired conversations |

### ai_guide.ai_messages

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_ai_messages_session_id | (session_id, created_at DESC) | BTREE composite | "Messages in conversation" — D1 N=3 context retrieval |
| idx_ai_messages_purge | (purge_after) WHERE purge_after < NOW() | BTREE partial | Purge job: finds expired messages |
| idx_ai_messages_outcome | (outcome, created_at DESC) WHERE outcome IS NOT NULL | BTREE partial | Outcome analytics — "how many refused_no_data this week?" |

### ai_guide.ai_message_sources

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_ai_message_sources_message_id | (message_id) | BTREE | "All sources for message" — answer rendering |

### ai_guide.ai_quota_usage

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_ai_quota_usage_user_ref | (user_ref) | BTREE | "All quota rows for user_ref" — account deletion purge (AK-10 step 3) |

### ai_guide.unanswered_queries

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_unanswered_queries_open_freq | (occurrences DESC, created_at DESC) WHERE status='open' | BTREE partial | "Top unanswered queries by frequency" — verification priority queue |

### tenant.business_claims

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_business_claims_listing_id | (listing_id) | BTREE | "All claims for listing" — curator review |
| idx_business_claims_user_id | (user_id) | BTREE | "All claims by user" — user's claim list |
| idx_business_claims_pending | (claimed_at DESC) WHERE status='pending' | BTREE partial | Curator pending queue |

### tenant.tenant_packages

| Index | Columns | Type | Purpose |
|---|---|---|---|
| idx_tenant_packages_claim_id | (claim_id) | BTREE | "All packages for claim" — claim detail page |
| idx_tenant_packages_active | (claim_id, expires_at) WHERE status='ACTIVE' | BTREE partial | "Is this claim's package active?" — tenant benefit check |

---

## PK strategy

All entity tables use `gen_random_uuid()` (UUID v4) for R0. This is the portable baseline available on every PostgreSQL installation via the `pgcrypto` extension.

The design target is UUID v7 (time-sortable). UUID v7 reduces B-tree index fragmentation by keeping new rows at the right end of the index (similar to auto-increment, but globally unique). To upgrade:
1. Install `pg_uuidv7` (GitHub: fboulnois/pg_uuidv7) or use PostgreSQL 17+ built-in `uuid_generate_v7()`.
2. Replace `gen_random_uuid()` with `uuid_generate_v7()` in the DDL and Prisma schema.
3. Run `prisma migrate`.

UUID v4 was chosen over CUID and ULID because it is natively supported by PostgreSQL without extensions, has first-class support in Prisma (`@default(dbgenerated("gen_random_uuid()"))`), and the UUID v7 upgrade path requires only a function name change.

---

## Enum strategy

All enum-like columns use `TEXT CHECK (column IN (...))` rather than native PostgreSQL `ENUM` types. Rationale:

1. **MySQL/Laravel portability**: The project documents explicitly state that schema assets must be portable to Laravel (Stack MVP decision). MySQL handles TEXT+CHECK constraints differently from PG ENUM, but both work. PG ENUMs require `ALTER TYPE` to add values, which is a schema migration with no MySQL equivalent.
2. **Easier migration**: Adding a new status value is an `ALTER TABLE ... ADD CONSTRAINT` (or just an application-level check), not a type migration.
3. **Prisma compatibility**: Prisma maps PG ENUMs to TypeScript string unions via `@default()`; TEXT+CHECK maps to plain `String` with Zod validation at the application layer, which is consistent with the existing `core.prisma` (G-01 patch).

---

## Full-text search

`listings.search_vector TSVECTOR` is maintained by the `listings_search_vector_trigger` PostgreSQL trigger, which fires `BEFORE INSERT OR UPDATE OF name, address_text`. The function uses:

```sql
setweight(to_tsvector('indonesian', COALESCE(name, '')), 'A') ||
setweight(to_tsvector('indonesian', COALESCE(address_text, '')), 'B')
```

Weight `A` on `name` means name matches rank higher than address matches. The GIN index (`idx_listings_search_vector`) makes `@@` queries fast.

For multilingual queries (English search terms on Indonesian data), the `simple` text search configuration should be added as a parallel tsvector: English words like "coffee" won't match the Indonesian `kopi` via stemming, but landmark names like "Alun-Alun" work in both configs. A second tsvector column using `'simple'` can be added in a later migration without disrupting the existing index.

---

## Append-only tables

Three tables are append-only by invariant: `direktori.listing_facts`, `direktori.listing_opening_hours`, `ai_guide.ai_messages`.

**How current_marker enforces point-in-time reads** (listing_facts and listing_opening_hours):

```
Active row:    current_marker = 1
Historical:    current_marker = NULL

UNIQUE(listing_id, fact_key, current_marker):
  - Only one row per (listing, fact_key) can have current_marker = 1
  - Many rows per (listing, fact_key) can have current_marker = NULL
    (because NULL ≠ NULL in PostgreSQL unique index)

To archive and replace a fact:
  1. INSERT row: { listing_id, fact_key, new_value, current_marker: 1, verification_id: new_visit }
  2. UPDATE old row: SET current_marker = NULL
     (This UPDATE is on the marker column only — the value columns are never changed)
```

This design means `ai_message_sources.fact_id` can be a stable permanent reference: the fact row it points to will never have its value changed. Downstream, any answer that cites a fact can be re-audited against the exact value that was used at answer time.

For `audit_logs` and `ai_messages`, append-only is enforced purely at the database permission level: `REVOKE UPDATE, DELETE ON ... FROM app_role`.

---

## Privacy design

### ip_hash

No raw IP is stored anywhere in the schema (NFR-PRIV-11). `sessions.ip_hash` = `SHA-256(ip_address)`. `login_attempts.ip_hash` = `SHA-256(ip_address)`. These are for abuse audit only. They are never used as quota keys.

### user_ref HMAC

`ai_quota_usage.user_ref` = `hex(HMAC-SHA256(MALANG_USER_REF_KEY, users.id))`. This pseudonym:
- Is not reversible without the HMAC key (which lives only in env, not in the DB).
- Can be recomputed from `users.id` for quota lookups.
- Must be computed before `users.id` is dereferenced during account deletion (AK-10 step 2 must run before step 8).
- Never appears as a FK to `users` — it is a pseudonymous string.

### purge_after fail-closed (I-8)

`ai_conversations.purge_after` and `ai_messages.purge_after` are both `NOT NULL`. The application must set a retention timestamp when creating these rows. If the application cannot determine what the retention policy is (e.g., the env variable is not configured), it must reject the request rather than create a row with no purge date. This is the fail-closed design: "unknown retention policy" = "do not store".

### Encrypted columns

`ai_messages.content` is encrypted at the application layer (AES-256-GCM) before being written to the column. The column type is `TEXT` — the ciphertext is stored as a base64 or hex string. `users.mfa_secret` is encrypted with `MALANG_MFA_KEY`.

---

## Connection pooling

The project uses Supabase with pgbouncer in transaction-pooler mode (port 6543, `pgbouncer=true`). The schema has no session-level dependencies:

- No `SET LOCAL` or `SET SESSION` variables are relied upon.
- No `LISTEN/NOTIFY` subscriptions from application queries.
- No server-side cursors that span requests.
- No advisory locks held across request boundaries.

This is compatible with pgbouncer transaction-mode pooling, which is required for Supabase serverless functions and Next.js API routes.

---

## Known gaps and open questions

| ID | Topic | Impact on schema | Status |
|---|---|---|---|
| Q-29a | Engine DB target production + LLM quota from Biru Kreatif | Affects choice of UUID v7 extension | Open |
| Q-30 | Chat retention policy (legal opinion) | `ai_messages.content` currently nullable (fail-closed); once policy is set, content is populated | Open |
| Q-55 | Age 18+ requirement and legal basis for processing | Affects `users` table; may require DOB or age-gate column | Open — blocks public launch, not build |
| Q-57 | Hard-stale display: 2× hard TTL max age | Affects `show_hard_stale` system_config behavior; no schema change needed | Open |
| Q-63 | HMAC key rotation for user_ref | Requires a migration plan to rehash `ai_quota_usage.user_ref` | Open — deferred to R1 |
| I-5 | No is_sensitive=true fact_definitions at launch | Boot-check SQL provided in schema.sql | Open — ongoing |
| AUD-05 | Multi-language search (English queries on Indonesian data) | Additional `simple` tsvector index to be added | Deferred to R0.5 |

---

*This document supersedes any schema discussion in `docs/tech/audit-teknis-schema.md §A.4`. The DDL in `docs/architecture/schema.sql` is the authoritative source of truth for the database structure.*
