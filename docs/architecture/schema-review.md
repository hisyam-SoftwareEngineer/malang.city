# Schema Review Report — malang.city
**Date:** 2026-12-23  
**Files reviewed:**
- `docs/architecture/schema.sql` (27 tables, 6 schemas)
- `docs/architecture/schema-design.md`
- `docs/architecture/schema.prisma`

**Verdict: REJECTED — 10 blockers**

---

## Criteria Results

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Every table has PK, `created_at TIMESTAMPTZ`, and ≥1 index | ❌ FAIL |
| 2 | No orphaned FK references | ✅ PASS |
| 3 | Enum-like columns use CHECK or PG enum | ✅ PASS |
| 4 | All FK referencing columns have an index | ❌ FAIL |
| 5 | Full-text search tsvector/GIN indexes exist | ✅ PASS |
| 6 | RLS placeholder comments on multi-tenant tables | ✅ PASS |
| 7 | Prisma schema matches SQL DDL (tables, FKs, cascades) | ✅ PASS |
| 8 | `schema.prisma` uses `@db.Timestamptz` on all datetime fields | ✅ PASS |
| 9 | UUID PKs use `gen_random_uuid()` or equivalent | ✅ PASS |
| 10 | No `TIMESTAMP` without TZ anywhere | ✅ PASS |

---

## Blockers

### Criterion 1 — Missing `created_at` column

**B-1** `public.system_config`  
The table is defined with `key`, `value`, `description`, `updated_at`, `updated_by` only. There is no `created_at TIMESTAMPTZ` column. Every table is required to have one per the design invariants.  
**Fix:** Add `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()` to the table DDL and the corresponding `SystemConfig` Prisma model.

**B-2** `public.visitor_metrics`  
The table has `id`, `date`, `locale`, `origin_country`, `visit_count` only. There is no `created_at TIMESTAMPTZ` column.  
**Fix:** Add `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()` to the table DDL and the `VisitorMetric` Prisma model.

---

### Criterion 4 — FK referencing columns without an index

Each of the following columns has a declared `FOREIGN KEY` constraint in `schema.sql` but no corresponding `CREATE INDEX` statement. Missing FK indexes cause sequential scans on every cascade-check, `ON DELETE`, and reverse-lookup query.

**B-3** `direktori.listing_facts.reviewed_by`  
FK: `listing_facts_reviewer_fk` → `public.users(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_listing_facts_reviewed_by
    ON direktori.listing_facts (reviewed_by)
    WHERE reviewed_by IS NOT NULL;
```
In Prisma, `ListingFact` already declares the relation; no Prisma change needed (index is DDL-only).

**B-4** `direktori.listing_opening_hours.verification_id`  
FK: `listing_opening_hours_verif_fk` → `direktori.verification_visits(id) ON DELETE RESTRICT`  
No index exists. The design document lists indexes for `listing_opening_hours` but only covers `listing_id` and the partial active-hours index — `verification_id` was omitted.  
**Fix:**
```sql
CREATE INDEX idx_listing_hours_verification_id
    ON direktori.listing_opening_hours (verification_id);
```

**B-5** `direktori.listing_media.verification_id`  
FK: `listing_media_verif_fk` → `direktori.verification_visits(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_listing_media_verification_id
    ON direktori.listing_media (verification_id)
    WHERE verification_id IS NOT NULL;
```

**B-6** `direktori.listing_media.privacy_reviewed_by`  
FK: `listing_media_reviewer_fk` → `public.users(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_listing_media_privacy_reviewed_by
    ON direktori.listing_media (privacy_reviewed_by)
    WHERE privacy_reviewed_by IS NOT NULL;
```

**B-7** `direktori.listing_consents.recorded_by`  
FK: `listing_consents_user_fk` → `public.users(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_listing_consents_recorded_by
    ON direktori.listing_consents (recorded_by)
    WHERE recorded_by IS NOT NULL;
```

**B-8** `direktori.change_requests.resolved_by`  
FK: `change_requests_user_fk` → `public.users(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_change_requests_resolved_by
    ON direktori.change_requests (resolved_by)
    WHERE resolved_by IS NOT NULL;
```

**B-9** `direktori.online_claim_checks.fact_key`  
FK: `online_claim_checks_fact_fk` → `direktori.fact_definitions(key) ON DELETE RESTRICT`  
No index exists. The only index on `online_claim_checks` is on `verification_id`.  
**Fix:**
```sql
CREATE INDEX idx_online_claim_checks_fact_key
    ON direktori.online_claim_checks (fact_key);
```

**B-10** `tenant.business_claims.verified_by`  
FK: `business_claims_verifier_fk` → `public.users(id) ON DELETE SET NULL`  
No index exists.  
**Fix:**
```sql
CREATE INDEX idx_business_claims_verified_by
    ON tenant.business_claims (verified_by)
    WHERE verified_by IS NOT NULL;
```

---

## Passing Criteria — Detail

**Criterion 2 — No orphaned FKs:** All 27 FK targets were verified. Every referenced table (`public.users`, `direktori.listings`, `direktori.verification_visits`, `direktori.listing_facts`, `direktori.fact_definitions`, `direktori.categories`, `direktori.districts`, `direktori.tags`, `ai_guide.ai_conversations`, `ai_guide.ai_messages`, `ai_guide.referral_sources`, `tenant.business_claims`) is defined in `schema.sql`. No orphans.

**Criterion 3 — Enum-like columns:** All status/type/role columns use `TEXT NOT NULL CHECK (column IN (...))`. No bare magic strings without constraints. Notable examples: `users.role`, `listings.publish_state`, `verification_visits.method`, `ai_messages.role`, `ai_messages.outcome`, `unanswered_queries.reason`, `unanswered_queries.status`, `tenant_packages.status`, `listing_consents.scope`, `referral_sources.type`, `listing_media.purpose`, `listing_translations.origin`, `change_requests.status`, `ai_guide.ai_conversations.ui_mode`. All covered.

**Criterion 5 — Full-text search:** `direktori.listings.search_vector TSVECTOR` is maintained by `listings_search_vector_trigger` (defined in DDL) and indexed with `CREATE INDEX idx_listings_search_vector ON direktori.listings USING GIN (search_vector)`. The trigger uses `setweight(to_tsvector('indonesian', ...), 'A'/'B')` for name and address_text. Correct.

**Criterion 6 — RLS comments:** Present on `public.users` ("admin-only"), `public.sessions` ("app layer"), `public.audit_logs` ("insert-only"), `akun.consent_logs` ("users see only their own"), `direktori.listings` ("published readable by all"), `direktori.listing_facts` ("staff-write only"), `direktori.listing_media` ("is_public=true readable by all"), `ai_guide.ai_conversations` ("users see only their own"), `tenant.business_claims` ("users see their own claims; kurators see all pending").

**Criterion 7 — Prisma matches DDL:** Table names, FK relations, and cascade policies (`onDelete: Cascade`, `onDelete: SetNull`, `onDelete: Restrict`) match between `schema.sql` and `schema.prisma` for all 27 tables. The `Listing` model correctly uses `Unsupported("tsvector")` for `searchVector`. Composite PKs (`listing_tag`, `ai_quota_usage`) match.

**Criterion 8 — @db.Timestamptz:** Every `DateTime` field mapped to a TIMESTAMPTZ SQL column carries `@db.Timestamptz`. The three exceptions are intentional: `VisitorMetric.date` → `@db.Date`, `AiQuotaUsage.periodDate` → `@db.Date`, `ListingOpeningHour.opensAt/closesAt` → `@db.Time` (all correct per design invariant I-6).

**Criterion 9 — UUID PKs:** All entity tables use `@id @default(dbgenerated("gen_random_uuid()")) @db.Uuid` in Prisma and `UUID NOT NULL DEFAULT gen_random_uuid()` in SQL. `pgcrypto` extension is explicitly created (`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`). `fact_definitions` and `system_config` use natural text keys by design (documented).

**Criterion 10 — No TIMESTAMP without TZ:** No bare `TIMESTAMP` columns found anywhere in `schema.sql`. All datetime columns use `TIMESTAMPTZ`. Time-of-day columns (`opens_at`, `closes_at`) correctly use `TIME`.
