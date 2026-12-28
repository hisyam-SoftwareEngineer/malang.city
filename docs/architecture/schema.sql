-- =============================================================================
-- malang.city — Complete PostgreSQL DDL
-- Generated: 2026-12-23
-- Engine: PostgreSQL 15+ (Supabase, pgbouncer pooler)
-- Stack: Next.js 16.4.6 + Prisma 7.10.1
--
-- PK STRATEGY (all entity tables):
--   gen_random_uuid() produces UUID v4 for R0.
--   For true UUID v7 (time-sortable), install pg_uuidv7 extension and replace
--   gen_random_uuid() with uuid_generate_v7() after extension is confirmed.
--   CUID/ULID used in Prisma layer; SQL DDL uses gen_random_uuid() as portable baseline.
--   Ref: https://github.com/fboulnois/pg_uuidv7
--
-- NAMED SCHEMAS:
--   public      → auth/session tables, audit_logs, system_config, visitor_metrics
--   direktori   → listings, facts, media, verification
--   ai_guide    → conversations, messages, quota
--   akun        → consent_logs
--   tenant      → business claims, packages
--   admin       → (placeholder schema; no extra tables beyond public audit_logs for R0)
--
-- INVARIANTS ENFORCED:
--   I-1: is_dummy partial index + boot-check SQL comment
--   I-3: listing_facts, listing_opening_hours APPEND-ONLY (role grant comment)
--   I-4: audit_logs APPEND-ONLY (role grant comment)
--   I-6: money = INT, timestamps = TIMESTAMPTZ, hours = TIME
--   I-8: purge_after NOT NULL on ai_conversations, ai_messages
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "pgcrypto";   -- gen_random_uuid()
-- For UUID v7 (Postgres 17+ or pg_uuidv7):
-- CREATE EXTENSION IF NOT EXISTS "pg_uuidv7";

-- ---------------------------------------------------------------------------
-- Named schemas
-- ---------------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS direktori;
CREATE SCHEMA IF NOT EXISTS ai_guide;
CREATE SCHEMA IF NOT EXISTS akun;
CREATE SCHEMA IF NOT EXISTS tenant;
CREATE SCHEMA IF NOT EXISTS admin;

-- =============================================================================
-- SCHEMA: public
-- =============================================================================

-- ---------------------------------------------------------------------------
-- users
-- Core identity table. Soft-delete on account removal (AK-10).
-- After deletion: email, name, googleSub, mfaSecret nullified; deletedAt set.
-- Role values enforced by CHECK; native PG enum avoided for MySQL portability.
-- ---------------------------------------------------------------------------
-- RLS: not required (admin-only table; row access controlled at app layer)
CREATE TABLE public.users (
    id                  UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- PII: nullified on soft-delete (AK-10)
    email               TEXT        UNIQUE,
    name                TEXT,
    -- CHECK replaces PG enum for MySQL/Laravel portability (G-01)
    role                TEXT        NOT NULL DEFAULT 'pengguna'
                            CHECK (role IN ('admin','kurator','editor','pengguna')),
    preferred_locale    TEXT        NOT NULL DEFAULT 'id',
    -- OAuth Google sub; nullified on delete; unique across accounts
    google_sub          TEXT        UNIQUE,
    -- Argon2 hash; only for staff; NULL for Google-only users
    password_hash       TEXT,
    -- AK-01d: NULL = not yet verified; set by email verification flow
    email_verified_at   TIMESTAMPTZ,
    -- AK-07: encrypted with MALANG_MFA_KEY (NFR-PRIV-07); nullified on delete
    mfa_secret          TEXT,
    mfa_enabled_at      TIMESTAMPTZ,
    -- Soft-delete; keeps row for audit reconciliation (AK-10)
    deleted_at          TIMESTAMPTZ,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT users_pkey PRIMARY KEY (id)
);

-- Partial index: active (non-deleted) users by email — login lookup
CREATE INDEX idx_users_email_active
    ON public.users (email)
    WHERE deleted_at IS NULL;

-- Partial index: active users by role — RBAC and admin queries
CREATE INDEX idx_users_role_active
    ON public.users (role)
    WHERE deleted_at IS NULL;

COMMENT ON TABLE  public.users                  IS 'Core identity table. One row per registered account.';
COMMENT ON COLUMN public.users.role             IS 'RBAC role: admin|kurator|editor|pengguna. String (not PG enum) for MySQL portability (G-01).';
COMMENT ON COLUMN public.users.google_sub       IS 'Google OAuth sub claim; PII — nullified on account deletion (AK-10).';
COMMENT ON COLUMN public.users.mfa_secret       IS 'TOTP secret, AES-encrypted with MALANG_MFA_KEY (NFR-PRIV-07). Nullified on delete.';
COMMENT ON COLUMN public.users.deleted_at       IS 'Soft-delete timestamp (AK-10). NULL = active account.';

-- ---------------------------------------------------------------------------
-- sessions
-- Server-side session store. Token plaintext never stored — SHA-256 hash only.
-- ip_hash and user_agent_hash are abuse-audit only, never used as quota key
-- (NFR-PRIV-03, NFR-PRIV-11).
-- ---------------------------------------------------------------------------
-- RLS: not required; app layer enforces user→session ownership
CREATE TABLE public.sessions (
    id              UUID        NOT NULL DEFAULT gen_random_uuid(),
    user_id         UUID        NOT NULL,
    -- SHA-256(token_plaintext); plaintext in HttpOnly cookie only
    token_hash      TEXT        NOT NULL UNIQUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_active_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at      TIMESTAMPTZ NOT NULL,
    -- SHA-256(ip); abuse audit only; NOT a quota key (NFR-PRIV-11)
    ip_hash         TEXT,
    -- SHA-256(user_agent); abuse audit only
    user_agent_hash TEXT,

    CONSTRAINT sessions_pkey    PRIMARY KEY (id),
    CONSTRAINT sessions_user_fk FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE
);

-- FK index (required): user's active sessions — logout, revoke-all
CREATE INDEX idx_sessions_user_id
    ON public.sessions (user_id);

-- Partial index: not-yet-expired sessions — session validation hot path
CREATE INDEX idx_sessions_active
    ON public.sessions (expires_at)
    WHERE expires_at > NOW();

COMMENT ON TABLE  public.sessions               IS 'Server-side session store (AK-06). Token plaintext never stored.';
COMMENT ON COLUMN public.sessions.token_hash    IS 'SHA-256 of session token plaintext. Token lives only in HttpOnly Secure SameSite=Lax cookie.';
COMMENT ON COLUMN public.sessions.ip_hash       IS 'SHA-256(ip) for abuse audit. NOT a quota key (NFR-PRIV-03). Never raw IP (NFR-PRIV-11).';

-- ---------------------------------------------------------------------------
-- email_verification_tokens
-- Token plaintext never stored — SHA-256 only. TTL: 24h [Assumption].
-- ---------------------------------------------------------------------------
CREATE TABLE public.email_verification_tokens (
    id          UUID        NOT NULL DEFAULT gen_random_uuid(),
    user_id     UUID        NOT NULL,
    -- SHA-256(token plaintext); single-use
    token_hash  TEXT        NOT NULL UNIQUE,
    expires_at  TIMESTAMPTZ NOT NULL,
    -- Set on use; prevents replay
    used_at     TIMESTAMPTZ,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT email_verification_tokens_pkey    PRIMARY KEY (id),
    CONSTRAINT email_verification_tokens_user_fk FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE
);

-- FK index: look up tokens by user (admin resend flow)
CREATE INDEX idx_email_verif_tokens_user_id
    ON public.email_verification_tokens (user_id);

COMMENT ON TABLE  public.email_verification_tokens IS 'Single-use email verification tokens (AK-01d). Hash only; plaintext never stored.';

-- ---------------------------------------------------------------------------
-- password_reset_tokens
-- AK-11 (rev 0.3). One active token per account; new token invalidates old.
-- After successful reset, all sessions for the account are revoked (AK-06).
-- ---------------------------------------------------------------------------
CREATE TABLE public.password_reset_tokens (
    id          UUID        NOT NULL DEFAULT gen_random_uuid(),
    user_id     UUID        NOT NULL,
    -- SHA-256(token plaintext); UNIQUE enforces one-active-per-user at app layer
    token_hash  TEXT        NOT NULL UNIQUE,
    expires_at  TIMESTAMPTZ NOT NULL,
    used_at     TIMESTAMPTZ,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT password_reset_tokens_pkey    PRIMARY KEY (id),
    CONSTRAINT password_reset_tokens_user_fk FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE INDEX idx_password_reset_tokens_user_id
    ON public.password_reset_tokens (user_id);

COMMENT ON TABLE  public.password_reset_tokens IS 'Password reset tokens for staff (AK-11). Token plaintext never stored.';

-- ---------------------------------------------------------------------------
-- otp_requests
-- AK-01c. email_hash = SHA-256(email). code_hash = Argon2(otp). Not PII.
-- ---------------------------------------------------------------------------
CREATE TABLE public.otp_requests (
    id          UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- SHA-256(email plaintext); not raw email (NFR-PRIV-11)
    email_hash  CHAR(64)    NOT NULL,
    -- Argon2/bcrypt of OTP plaintext; plaintext never stored
    code_hash   TEXT        NOT NULL,
    expires_at  TIMESTAMPTZ NOT NULL,
    used_at     TIMESTAMPTZ,
    attempts    INT         NOT NULL DEFAULT 0,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT otp_requests_pkey PRIMARY KEY (id)
);

-- FK index: rate-limit lookup per email hash + window
CREATE INDEX idx_otp_requests_email_hash
    ON public.otp_requests (email_hash, expires_at);

COMMENT ON TABLE  public.otp_requests            IS 'OTP login requests (AK-01c). email_hash = SHA-256(email); code_hash = Argon2(otp). No raw PII.';
COMMENT ON COLUMN public.otp_requests.email_hash IS 'SHA-256(email). Not raw email — abuse rate-limit window key only.';

-- ---------------------------------------------------------------------------
-- mfa_backup_codes
-- AK-07. Plaintext shown once at setup, never stored. Argon2 hash only.
-- ---------------------------------------------------------------------------
CREATE TABLE public.mfa_backup_codes (
    id        UUID        NOT NULL DEFAULT gen_random_uuid(),
    user_id   UUID        NOT NULL,
    -- Argon2 of backup code; plaintext shown once at MFA setup
    code_hash TEXT        NOT NULL,
    -- Set when the code is consumed; single-use
    used_at   TIMESTAMPTZ,

    CONSTRAINT mfa_backup_codes_pkey    PRIMARY KEY (id),
    CONSTRAINT mfa_backup_codes_user_fk FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE INDEX idx_mfa_backup_codes_user_id
    ON public.mfa_backup_codes (user_id);

COMMENT ON TABLE  public.mfa_backup_codes IS 'Single-use MFA backup codes (AK-07). Argon2 hash; plaintext never stored.';

-- ---------------------------------------------------------------------------
-- login_attempts
-- Rate-limit counter. No raw email or IP (NFR-PRIV-11).
-- UNIQUE(email_hash, ip_hash, window_start) is the natural PK of a rate-limit window.
-- ---------------------------------------------------------------------------
CREATE TABLE public.login_attempts (
    id           UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- SHA-256(email); no raw email
    email_hash   CHAR(64)    NOT NULL,
    -- SHA-256(ip); abuse protection only (NFR-PRIV-11)
    ip_hash      CHAR(64)    NOT NULL,
    window_start TIMESTAMPTZ NOT NULL,
    count        INT         NOT NULL DEFAULT 1,

    CONSTRAINT login_attempts_pkey          PRIMARY KEY (id),
    CONSTRAINT login_attempts_window_unique UNIQUE (email_hash, ip_hash, window_start)
);

-- Query: "how many attempts for this email+IP in current window?"
CREATE INDEX idx_login_attempts_lookup
    ON public.login_attempts (email_hash, window_start);

COMMENT ON TABLE  public.login_attempts IS 'Login rate-limit counters (AK-08). email_hash and ip_hash — no raw PII.';

-- ---------------------------------------------------------------------------
-- audit_logs
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-4).
-- Records all admin actions, auth events, role changes.
-- ---------------------------------------------------------------------------
-- RLS: not required; audit log is insert-only from app; read by admin role only
CREATE TABLE public.audit_logs (
    id           UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- UTC timestamp of the event (not insertion time — may differ if async)
    occurred_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Actor: users.id or '[deleted]' after account removal (AK-10 step 9)
    actor        TEXT        NOT NULL,
    -- Semantic action: 'auth.login', 'listing.published', 'role.changed', etc.
    action       TEXT        NOT NULL,
    -- Type of the subject entity
    subject_type TEXT,
    -- ID of the subject entity
    subject_id   TEXT,
    -- State before the action (nullable for create events)
    before_json  JSONB,
    -- State after the action (nullable for delete events)
    after_json   JSONB,
    -- Correlates with API request for distributed tracing
    request_id   TEXT,

    CONSTRAINT audit_logs_pkey PRIMARY KEY (id)
);
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-4)
-- GRANT INSERT, SELECT ON public.audit_logs TO app_role;
-- REVOKE UPDATE, DELETE ON public.audit_logs FROM app_role;

-- Query: "all events by actor in time range" — admin audit viewer
CREATE INDEX idx_audit_logs_actor_time
    ON public.audit_logs (actor, occurred_at DESC);

-- Query: "all events on a subject entity" — listing history
CREATE INDEX idx_audit_logs_subject
    ON public.audit_logs (subject_type, subject_id, occurred_at DESC);

-- Query: "recent events by action type" — monitoring
CREATE INDEX idx_audit_logs_action_time
    ON public.audit_logs (action, occurred_at DESC);

COMMENT ON TABLE  public.audit_logs             IS 'Append-only audit trail (I-4). No UPDATE/DELETE. All admin and auth events.';
COMMENT ON COLUMN public.audit_logs.occurred_at IS 'UTC time of the event (not insertion). TIMESTAMPTZ.';
COMMENT ON COLUMN public.audit_logs.actor       IS 'users.id of acting user, or [deleted] post account removal.';

-- ---------------------------------------------------------------------------
-- system_config
-- Key/value configuration store for admin-tunable settings.
-- key is the natural PK. updated_by references users.id (denormalised string).
-- ---------------------------------------------------------------------------
CREATE TABLE public.system_config (
    key         TEXT        NOT NULL,
    value       TEXT        NOT NULL,
    description TEXT,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Denormalised actor; allows audit even if user deleted
    updated_by  TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT system_config_pkey PRIMARY KEY (key)
);

COMMENT ON TABLE  public.system_config IS 'Admin-tunable system configuration. Keys include show_hard_stale, ai_daily_quota, etc.';
COMMENT ON COLUMN public.system_config.key IS 'Config key, e.g. show_hard_stale, ai_kill_switch, ai_daily_budget_idr.';

-- ---------------------------------------------------------------------------
-- visitor_metrics
-- Aggregated visitor statistics (US-22). Zero PII — no IP, no user id.
-- origin_country is coarse (from Accept-Language / CDN header).
-- ---------------------------------------------------------------------------
CREATE TABLE public.visitor_metrics (
    id             UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- Date in Asia/Jakarta; UTC date stored
    date           DATE        NOT NULL,
    -- BCP 47 locale code, e.g. 'id', 'en', 'zh'
    locale         TEXT        NOT NULL,
    -- ISO 3166-1 alpha-2 country code or NULL if unknown
    origin_country TEXT,
    visit_count    INT         NOT NULL DEFAULT 1,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT visitor_metrics_pkey   PRIMARY KEY (id),
    CONSTRAINT visitor_metrics_unique UNIQUE (date, locale, origin_country)
);

COMMENT ON TABLE  public.visitor_metrics IS 'Aggregated anonymous visitor metrics (US-22). No PII. origin_country is coarse.';

-- =============================================================================
-- SCHEMA: akun
-- Consent/compliance tables (UU PDP). Separate schema for data governance clarity.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- akun.consent_logs
-- Records explicit consent grant/revoke per purpose per policy version.
-- ---------------------------------------------------------------------------
-- RLS: users should only see their own consent logs; enforce at app layer
CREATE TABLE akun.consent_logs (
    id             UUID        NOT NULL DEFAULT gen_random_uuid(),
    user_id        UUID        NOT NULL,
    -- Consent purpose, e.g. 'ACCESSIBILITY_PROFILE', 'MARKETING', 'AI_GUIDE'
    purpose        TEXT        NOT NULL,
    -- Version of the privacy policy at time of consent
    policy_version TEXT        NOT NULL,
    granted        BOOLEAN     NOT NULL DEFAULT true,
    granted_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Set when user revokes consent
    revoked_at     TIMESTAMPTZ,

    CONSTRAINT consent_logs_pkey    PRIMARY KEY (id),
    CONSTRAINT consent_logs_user_fk FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE
);

-- Query: "find latest consent for user+purpose" — GDPR/UU PDP check
CREATE INDEX idx_consent_logs_user_purpose
    ON akun.consent_logs (user_id, purpose, granted_at DESC);

-- RLS: SELECT WHERE user_id = current_user_id
COMMENT ON TABLE  akun.consent_logs IS 'Explicit opt-in consent log per purpose per policy version (UU PDP, US-35). RLS: users see only their own rows.';

-- =============================================================================
-- SCHEMA: direktori
-- Core directory tables: listings, facts, verification, media.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- direktori.districts
-- Reference table for Malang City kecamatan. Seed data only.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.districts (
    id         UUID        NOT NULL DEFAULT gen_random_uuid(),
    name       TEXT        NOT NULL,
    -- URL-safe slug, e.g. 'klojen', 'blimbing'
    slug       TEXT        NOT NULL UNIQUE,
    city       TEXT        NOT NULL DEFAULT 'Kota Malang',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT districts_pkey PRIMARY KEY (id)
);

COMMENT ON TABLE  direktori.districts IS 'Kecamatan reference table. Klojen, Blimbing, Kedungkandang, Sukun, Lowokwaru.';
COMMENT ON COLUMN direktori.districts.slug IS 'URL-friendly slug, e.g. klojen. Used in listing URLs.';

-- ---------------------------------------------------------------------------
-- direktori.categories
-- Listing category reference. Bilingual (ID/EN).
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.categories (
    id         UUID        NOT NULL DEFAULT gen_random_uuid(),
    name_id    TEXT        NOT NULL,
    name_en    TEXT        NOT NULL,
    -- URL-safe slug, e.g. 'kuliner', 'penginapan'
    slug       TEXT        NOT NULL UNIQUE,
    -- Icon identifier (CSS class or icon name)
    icon       TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT categories_pkey PRIMARY KEY (id)
);

COMMENT ON TABLE  direktori.categories IS 'Listing category reference (bilingual). slug used in filter URLs.';

-- ---------------------------------------------------------------------------
-- direktori.tags
-- Free-form tags for listings. Bilingual.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.tags (
    id         UUID        NOT NULL DEFAULT gen_random_uuid(),
    name_id    TEXT        NOT NULL,
    name_en    TEXT        NOT NULL,
    slug       TEXT        NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT tags_pkey PRIMARY KEY (id)
);

COMMENT ON TABLE  direktori.tags IS 'Free-form tag reference (bilingual). Many-to-many with listings via listing_tag.';

-- ---------------------------------------------------------------------------
-- direktori.fact_definitions
-- Defines every possible fact_key with its type, TTL, and AI visibility.
-- key is the natural PK (slug, e.g. 'price_min_idr', 'has_prayer_room').
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.fact_definitions (
    -- Natural slug PK, e.g. 'price_min_idr', 'closes_at_mon'
    key                  TEXT        NOT NULL,
    -- Logical grouping, e.g. 'pricing', 'hours', 'accessibility'
    "group"              TEXT        NOT NULL,
    -- Storage type for value_ columns
    data_type            TEXT        NOT NULL
                             CHECK (data_type IN ('text','int','bool','decimal','json')),
    -- Unit for numeric values, e.g. 'IDR', 'minutes', 'meters'
    unit                 TEXT,
    -- Allowed values for enum-like text facts
    enum_values          TEXT[],
    label_id             TEXT        NOT NULL,
    label_en             TEXT        NOT NULL,
    -- Documented protocol for consistent field measurement (AUD-08)
    measurement_protocol TEXT,
    -- Days before fact is considered soft-stale (shown with warning)
    soft_ttl_days        INT,
    -- Days before fact is considered hard-stale (treated as no data, D4)
    hard_ttl_days        INT,
    -- Whether this fact is passed to LLM context (AUD-06)
    ai_visible           BOOLEAN     NOT NULL DEFAULT false,
    -- Whether this fact can be used as a filter (W-03)
    filterable           BOOLEAN     NOT NULL DEFAULT false,
    -- true = health/diagnosis fact; must stay 0 rows until legal decision (I-5)
    is_sensitive         BOOLEAN     NOT NULL DEFAULT false,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fact_definitions_pkey PRIMARY KEY (key)
);

-- Query: "all filterable facts for the filter sidebar"
CREATE INDEX idx_fact_definitions_filterable
    ON direktori.fact_definitions (filterable)
    WHERE filterable = true;

-- Query: "all ai_visible facts for LLM context building"
CREATE INDEX idx_fact_definitions_ai_visible
    ON direktori.fact_definitions (ai_visible)
    WHERE ai_visible = true;

COMMENT ON TABLE  direktori.fact_definitions              IS 'Defines all fact_key slugs with type, TTL, and AI/filter flags.';
COMMENT ON COLUMN direktori.fact_definitions.is_sensitive IS 'true = health/diagnosis fact. Must be 0 rows in production until legal decision (I-5).';
COMMENT ON COLUMN direktori.fact_definitions.ai_visible   IS 'Only facts with ai_visible=true are passed to LLM context (AUD-06, I-7).';

-- ---------------------------------------------------------------------------
-- direktori.listings
-- Core entity: one row per place/business.
-- search_vector is maintained by the trigger below (tsvector GIN index).
-- is_dummy: NEVER true in production — boot-check I-1.
-- row_version: optimistic lock for concurrent editing by up to 3 curators.
-- ---------------------------------------------------------------------------
-- RLS: published listings readable by all; draft/review/suspended only by staff
CREATE TABLE direktori.listings (
    id              UUID            NOT NULL DEFAULT gen_random_uuid(),
    slug            TEXT            NOT NULL UNIQUE,
    category_id     UUID            NOT NULL,
    district_id     UUID            NOT NULL,
    name            TEXT            NOT NULL,
    address_text    TEXT,
    -- DECIMAL(10,7) gives ~1 cm precision; never expires automatically (A.3)
    lat             DECIMAL(10,7),
    lng             DECIMAL(10,7),
    public_phone    TEXT,
    public_whatsapp TEXT,
    -- Editorial state; separate from freshness state which is calculated
    publish_state   TEXT            NOT NULL DEFAULT 'draft'
                        CHECK (publish_state IN ('draft','review','published','suspended','archived')),
    -- I-1: MUST be false in production. Boot-check query:
    --   SELECT COUNT(*) FROM direktori.listings WHERE is_dummy = true AND publish_state = 'published'
    -- This count must be 0. CI fails hard if non-zero.
    is_dummy        BOOLEAN         NOT NULL DEFAULT false,
    -- Optimistic lock for concurrent edits by up to 3 editors (AUD-10)
    row_version     INT             NOT NULL DEFAULT 0,
    -- GIN-indexed tsvector for full-text search (W-03). Maintained by trigger.
    search_vector   TSVECTOR,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

    CONSTRAINT listings_pkey       PRIMARY KEY (id),
    CONSTRAINT listings_category_fk FOREIGN KEY (category_id)
        REFERENCES direktori.categories(id) ON DELETE RESTRICT,
    CONSTRAINT listings_district_fk FOREIGN KEY (district_id)
        REFERENCES direktori.districts(id) ON DELETE RESTRICT
);

-- GIN index on tsvector: full-text search over name + address_text (W-03)
-- Query: "listings matching search term in published state"
CREATE INDEX idx_listings_search_vector
    ON direktori.listings USING GIN (search_vector);

-- FK indexes
CREATE INDEX idx_listings_category_id ON direktori.listings (category_id);
CREATE INDEX idx_listings_district_id ON direktori.listings (district_id);

-- Partial index: published, non-dummy listings — the production read hot path
-- I-1: all production queries should use this index to exclude dummy + non-published
-- Query: "list published listings for directory page"
CREATE INDEX idx_listings_published_real
    ON direktori.listings (district_id, category_id)
    WHERE publish_state = 'published' AND is_dummy = false;

-- Partial index: draft/review state — admin queue
-- Query: "listings needing curation"
CREATE INDEX idx_listings_pending_curation
    ON direktori.listings (created_at DESC)
    WHERE publish_state IN ('draft','review');

COMMENT ON TABLE  direktori.listings               IS 'Core directory entity. One row per place/business. Freshness is calculated, not stored.';
COMMENT ON COLUMN direktori.listings.is_dummy      IS 'I-1: MUST be false in production. Boot-check: COUNT(*) WHERE is_dummy=true AND publish_state=published must be 0.';
COMMENT ON COLUMN direktori.listings.row_version   IS 'Optimistic lock for concurrent editing (AUD-10). Increment on each write; reject if version mismatch.';
COMMENT ON COLUMN direktori.listings.search_vector IS 'tsvector of name + address_text. Maintained by trigger listings_search_vector_trigger. GIN indexed.';
COMMENT ON COLUMN direktori.listings.publish_state IS 'Editorial state: draft|review|published|suspended|archived. Separate from freshness (soft_stale/hard_stale).';

-- ---------------------------------------------------------------------------
-- Trigger: maintain search_vector on INSERT and UPDATE of listings
-- Weights: A for name (higher priority), B for address_text
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION direktori.listings_search_vector_update()
RETURNS TRIGGER AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('indonesian', COALESCE(NEW.name, '')), 'A') ||
        setweight(to_tsvector('indonesian', COALESCE(NEW.address_text, '')), 'B');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER listings_search_vector_trigger
    BEFORE INSERT OR UPDATE OF name, address_text
    ON direktori.listings
    FOR EACH ROW
EXECUTE FUNCTION direktori.listings_search_vector_update();

COMMENT ON FUNCTION direktori.listings_search_vector_update() IS
    'Maintains search_vector tsvector column on listings. Called before INSERT/UPDATE. Uses indonesian config; extend to simple for multilingual fallback.';

-- ---------------------------------------------------------------------------
-- direktori.listing_facts
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3).
-- One row per fact per listing observation. current_marker=1 means active row;
-- NULL means historical (archived by inserting a new row with current_marker=1
-- and updating the old row's current_marker to NULL).
-- UNIQUE(listing_id, fact_key, current_marker) works portably because NULL ≠ NULL
-- in PostgreSQL unique indexes, allowing multiple historical rows.
-- ---------------------------------------------------------------------------
-- RLS: listing_facts readable with join to listings; staff-write only
CREATE TABLE direktori.listing_facts (
    id              UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id      UUID        NOT NULL,
    fact_key        TEXT        NOT NULL,
    -- Polymorphic value columns: exactly one should be non-null per row
    value_text      TEXT,
    value_int       INT,
    value_bool      BOOLEAN,
    value_decimal   DECIMAL(15,4),
    value_json      JSONB,
    -- Optional observation context, e.g. "checked on weekday afternoon"
    context_note    TEXT,
    -- FK to the verification visit that produced this fact (AUD-01, I-1)
    verification_id UUID        NOT NULL,
    -- UTC timestamp when the fact was observed in the field
    observed_at     TIMESTAMPTZ NOT NULL,
    -- 1 = active/current; NULL = historical. UNIQUE constraint exploits NULL≠NULL.
    -- CHECK ensures only 1 is the allowed non-NULL value.
    current_marker  INT         CHECK (current_marker = 1),
    reviewed_by     UUID,
    reviewed_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT listing_facts_pkey          PRIMARY KEY (id),
    CONSTRAINT listing_facts_listing_fk    FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT listing_facts_fact_key_fk   FOREIGN KEY (fact_key)
        REFERENCES direktori.fact_definitions(key) ON DELETE RESTRICT,
    -- Deferred FK — verification_visits is defined after this table
    CONSTRAINT listing_facts_verif_fk      FOREIGN KEY (verification_id)
        REFERENCES direktori.verification_visits(id) ON DELETE RESTRICT,
    CONSTRAINT listing_facts_reviewer_fk   FOREIGN KEY (reviewed_by)
        REFERENCES public.users(id) ON DELETE SET NULL,
    -- Portably enforces one active row per (listing, fact_key) via NULL≠NULL semantics
    CONSTRAINT listing_facts_unique_active UNIQUE (listing_id, fact_key, current_marker)
);
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3)
-- GRANT INSERT, SELECT ON direktori.listing_facts TO app_role;
-- REVOKE UPDATE, DELETE ON direktori.listing_facts FROM app_role;

-- FK index: "all facts for listing X" — the AI context retrieval hot path
CREATE INDEX idx_listing_facts_listing_id
    ON direktori.listing_facts (listing_id);

-- FK index: "all facts for a verification visit" — verification review
CREATE INDEX idx_listing_facts_verification_id
    ON direktori.listing_facts (verification_id);

-- Partial index: active facts only — production reads never touch historical rows
-- Query: "current active fact value for listing+fact_key"
CREATE INDEX idx_listing_facts_active
    ON direktori.listing_facts (listing_id, fact_key)
    WHERE current_marker = 1;

-- Composite covering index: AI context build — listing + ai_visible check via join
-- Query: "all current facts for listing ordered by observed_at" — freshness calculation
CREATE INDEX idx_listing_facts_active_time
    ON direktori.listing_facts (listing_id, observed_at DESC)
    WHERE current_marker = 1;

-- FK index: "all facts reviewed by curator X" — curator activity audit
CREATE INDEX idx_listing_facts_reviewed_by
    ON direktori.listing_facts (reviewed_by)
    WHERE reviewed_by IS NOT NULL;

COMMENT ON TABLE  direktori.listing_facts               IS 'APPEND-ONLY fact store (I-3). current_marker=1 is active; NULL is historical.';
COMMENT ON COLUMN direktori.listing_facts.current_marker IS '1=active, NULL=historical. UNIQUE(listing_id,fact_key,current_marker) exploits NULL≠NULL portably.';
COMMENT ON COLUMN direktori.listing_facts.observed_at    IS 'UTC time the fact was observed. Used to calculate freshness: observed_at + soft/hard_ttl_days vs NOW().';

-- ---------------------------------------------------------------------------
-- direktori.verification_visits
-- One row per verification event. Facts reference back to this row.
-- effort_minutes_json: JSON map of step→minutes for OB-3 cost tracking.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.verification_visits (
    id                  UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id          UUID        NOT NULL,
    -- on_site: physical visit; phone: phone call; owner_submission: form from owner
    method              TEXT        NOT NULL
                            CHECK (method IN ('on_site','phone','owner_submission')),
    verified_by         UUID,
    visited_at          TIMESTAMPTZ NOT NULL,
    -- I-6: integer rupiah (transport, meals, etc.) for visit cost tracking (OB-3)
    cash_cost_idr       INT,
    -- JSON map: { "travel": 30, "on_site": 90, "data_entry": 20 } — OB-3
    effort_minutes_json JSONB,
    notes               TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT verification_visits_pkey       PRIMARY KEY (id),
    CONSTRAINT verification_visits_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT verification_visits_user_fk    FOREIGN KEY (verified_by)
        REFERENCES public.users(id) ON DELETE SET NULL
);

-- FK index: "all visits for listing" — verification history
CREATE INDEX idx_verification_visits_listing_id
    ON direktori.verification_visits (listing_id);

-- FK index: "all visits by curator" — curator activity report
CREATE INDEX idx_verification_visits_verified_by
    ON direktori.verification_visits (verified_by);

-- Composite index: most recent visit per listing — freshness reference
-- Query: "latest verification visit for listing X ordered by date"
CREATE INDEX idx_verification_visits_listing_time
    ON direktori.verification_visits (listing_id, visited_at DESC);

COMMENT ON TABLE  direktori.verification_visits              IS 'One row per verification event. listing_facts, listing_opening_hours, listing_media reference back to this.';
COMMENT ON COLUMN direktori.verification_visits.method       IS 'on_site|phone|owner_submission — determines data quality tier.';
COMMENT ON COLUMN direktori.verification_visits.cash_cost_idr IS 'I-6: integer rupiah. Transport, meals for site visit. Used in OB-3 cost model.';

-- ---------------------------------------------------------------------------
-- direktori.listing_opening_hours
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3).
-- Multiple rows per day allowed (split hours, e.g. lunch + dinner).
-- current_marker semantics identical to listing_facts.
-- Holidays not modelled — AI must say "regular hours" not assume closed/open.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.listing_opening_hours (
    id              UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id      UUID        NOT NULL,
    -- ISO day of week: 1=Monday, 7=Sunday
    day_of_week     INT         NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    -- WIB local time (UTC+7). I-6: stored as TIME, not converted to UTC.
    opens_at        TIME,
    closes_at       TIME,
    -- true when closes_at is on the next calendar day (e.g. midnight karaoke)
    closes_next_day BOOLEAN     NOT NULL DEFAULT false,
    -- true = place is closed on this day_of_week
    is_closed       BOOLEAN     NOT NULL DEFAULT false,
    verification_id UUID        NOT NULL,
    observed_at     TIMESTAMPTZ NOT NULL,
    -- 1=active, NULL=historical (same semantics as listing_facts.current_marker)
    current_marker  INT         CHECK (current_marker = 1),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT listing_opening_hours_pkey       PRIMARY KEY (id),
    CONSTRAINT listing_opening_hours_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT listing_opening_hours_verif_fk   FOREIGN KEY (verification_id)
        REFERENCES direktori.verification_visits(id) ON DELETE RESTRICT
);
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3)
-- GRANT INSERT, SELECT ON direktori.listing_opening_hours TO app_role;
-- REVOKE UPDATE, DELETE ON direktori.listing_opening_hours FROM app_role;

-- FK index: "all hours for listing" — listing page load
CREATE INDEX idx_listing_hours_listing_id
    ON direktori.listing_opening_hours (listing_id);

-- Partial index: active hours only — W-03 "open now" filter hot path
-- Query: "current operating hours for listing X on day_of_week Y"
CREATE INDEX idx_listing_hours_active
    ON direktori.listing_opening_hours (listing_id, day_of_week)
    WHERE current_marker = 1;

-- FK index: "all hours entries for a verification visit"
CREATE INDEX idx_listing_hours_verification_id
    ON direktori.listing_opening_hours (verification_id);

COMMENT ON TABLE  direktori.listing_opening_hours              IS 'APPEND-ONLY operating hours (I-3). Multiple rows per day for split hours. Holidays not modelled.';
COMMENT ON COLUMN direktori.listing_opening_hours.opens_at     IS 'WIB local time (I-6). AI must say "regular hours"; holidays not modelled.';
COMMENT ON COLUMN direktori.listing_opening_hours.current_marker IS '1=active, NULL=historical. Same append-only semantics as listing_facts.';

-- ---------------------------------------------------------------------------
-- direktori.listing_translations
-- Bilingual content cache. source_hash invalidates stale cached translations.
-- origin='machine': must be labelled "terjemahan otomatis" in UI.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.listing_translations (
    id            UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id    UUID        NOT NULL,
    -- Field name being translated, e.g. 'name', 'address_text', 'description'
    field         TEXT        NOT NULL,
    -- BCP 47 locale, e.g. 'id', 'en', 'zh'
    locale        TEXT        NOT NULL,
    text          TEXT        NOT NULL,
    -- human=curator-reviewed; machine=AI-generated (must label "terjemahan otomatis")
    origin        TEXT        NOT NULL
                      CHECK (origin IN ('human','machine')),
    -- SHA-256 of the source text at translation time — used for cache invalidation (AUD-11)
    source_hash   TEXT        NOT NULL,
    -- NULL if origin='human'
    model_id      TEXT,
    translated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT listing_translations_pkey       PRIMARY KEY (id),
    CONSTRAINT listing_translations_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE
);

-- FK index: "all translations for listing X"
CREATE INDEX idx_listing_translations_listing_id
    ON direktori.listing_translations (listing_id);

-- Covering index: translation lookup by listing + field + locale — UI rendering hot path
-- Query: "translation of field X in locale Y for listing Z"
CREATE UNIQUE INDEX idx_listing_translations_lookup
    ON direktori.listing_translations (listing_id, field, locale);

COMMENT ON TABLE  direktori.listing_translations             IS 'Bilingual content cache. source_hash used for cache invalidation (AUD-11, NFR-DATA-06).';
COMMENT ON COLUMN direktori.listing_translations.origin      IS 'human|machine. machine translations must be labelled "terjemahan otomatis" in UI.';
COMMENT ON COLUMN direktori.listing_translations.source_hash IS 'SHA-256 of source text at translation time. If source changes, hash differs → translation is stale.';

-- ---------------------------------------------------------------------------
-- direktori.listing_media
-- Photos and media. sha256 for deduplication.
-- is_public: only true when consent publish_photos is active AND privacy reviewed.
-- ---------------------------------------------------------------------------
-- RLS: is_public=true is readable by all; is_public=false only by staff
CREATE TABLE direktori.listing_media (
    id                   UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id           UUID        NOT NULL,
    -- Deduplication key; prevents storing the same image twice
    sha256               TEXT        NOT NULL UNIQUE,
    -- Storage bucket path (Supabase Storage or S3-compatible)
    storage_path         TEXT        NOT NULL,
    -- MIME type, e.g. 'image/jpeg', 'image/webp'
    mime_type            TEXT        NOT NULL,
    -- WCAG alt text — required fields (NFR-A11Y-01, AUD-15)
    alt_text_id          TEXT,
    alt_text_en          TEXT,
    -- Functional purpose: 'cover', 'interior', 'menu', 'exterior', 'other'
    purpose              TEXT        NOT NULL
                             CHECK (purpose IN ('cover','interior','menu','exterior','other')),
    verification_id      UUID,
    -- Privacy review gate — is_public only flipped to true after this is set
    privacy_reviewed_by  UUID,
    privacy_reviewed_at  TIMESTAMPTZ,
    -- Only true when consent publish_photos is active AND privacy review done (I-7)
    is_public            BOOLEAN     NOT NULL DEFAULT false,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT listing_media_pkey          PRIMARY KEY (id),
    CONSTRAINT listing_media_listing_fk    FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT listing_media_verif_fk      FOREIGN KEY (verification_id)
        REFERENCES direktori.verification_visits(id) ON DELETE SET NULL,
    CONSTRAINT listing_media_reviewer_fk   FOREIGN KEY (privacy_reviewed_by)
        REFERENCES public.users(id) ON DELETE SET NULL
);

-- FK index: "all media for listing" — listing page load
CREATE INDEX idx_listing_media_listing_id
    ON direktori.listing_media (listing_id);

-- Partial index: public media only — the UI hot path (all media GETs filter here)
-- Query: "all public photos for listing X"
CREATE INDEX idx_listing_media_public
    ON direktori.listing_media (listing_id)
    WHERE is_public = true;

-- FK index: "all media from a verification visit"
CREATE INDEX idx_listing_media_verification_id
    ON direktori.listing_media (verification_id)
    WHERE verification_id IS NOT NULL;

-- FK index: "all media reviewed by curator X" — privacy audit
CREATE INDEX idx_listing_media_privacy_reviewed_by
    ON direktori.listing_media (privacy_reviewed_by)
    WHERE privacy_reviewed_by IS NOT NULL;

COMMENT ON TABLE  direktori.listing_media              IS 'Media files for listings. sha256 for deduplication. EXIF stripped on upload (AUD-15).';
COMMENT ON COLUMN direktori.listing_media.is_public    IS 'Only true when consent publish_photos is active AND privacy_reviewed_at is set (I-7).';
COMMENT ON COLUMN direktori.listing_media.sha256       IS 'SHA-256 of file bytes for deduplication. Prevents duplicate storage.';

-- ---------------------------------------------------------------------------
-- direktori.listing_consents
-- Records owner consent: verify, publish_text, publish_photos.
-- scope values are the only three consent types (AUD-09).
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.listing_consents (
    id           UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id   UUID        NOT NULL,
    -- verify: consent to on-site visit; publish_text: consent to show text;
    -- publish_photos: consent to show photos
    scope        TEXT        NOT NULL
                     CHECK (scope IN ('verify','publish_text','publish_photos')),
    -- How consent was recorded, e.g. 'verbal_on_site', 'whatsapp', 'form'
    granted_via  TEXT,
    recorded_by  UUID,
    -- Set when consent is revoked
    revoked_at   TIMESTAMPTZ,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT listing_consents_pkey       PRIMARY KEY (id),
    CONSTRAINT listing_consents_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT listing_consents_user_fk    FOREIGN KEY (recorded_by)
        REFERENCES public.users(id) ON DELETE SET NULL
);

-- FK index + scope: "is consent active for listing X scope Y?" — publish gate check
CREATE INDEX idx_listing_consents_listing_scope
    ON direktori.listing_consents (listing_id, scope);

-- FK index: "all consents recorded by user X" — curator activity audit
CREATE INDEX idx_listing_consents_recorded_by
    ON direktori.listing_consents (recorded_by)
    WHERE recorded_by IS NOT NULL;

COMMENT ON TABLE  direktori.listing_consents IS 'Owner consent records (AUD-09). Three scope values: verify|publish_text|publish_photos.';

-- ---------------------------------------------------------------------------
-- direktori.listing_tag
-- Many-to-many join: listings ↔ tags.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.listing_tag (
    listing_id UUID NOT NULL,
    tag_id     UUID NOT NULL,

    CONSTRAINT listing_tag_pkey       PRIMARY KEY (listing_id, tag_id),
    CONSTRAINT listing_tag_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT listing_tag_tag_fk     FOREIGN KEY (tag_id)
        REFERENCES direktori.tags(id) ON DELETE CASCADE
);

-- FK index: "all listings for tag X" — tag filter
CREATE INDEX idx_listing_tag_tag_id ON direktori.listing_tag (tag_id);

COMMENT ON TABLE  direktori.listing_tag IS 'Many-to-many join between listings and tags.';

-- ---------------------------------------------------------------------------
-- direktori.change_requests
-- Owner-submitted correction requests via single-use token link.
-- contact_encrypted: owner contact info, encrypted at rest, purged after resolution.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.change_requests (
    id                UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id        UUID        NOT NULL,
    -- SHA-256 of the single-use token sent to the owner
    token_hash        TEXT        NOT NULL UNIQUE,
    -- JSON payload of proposed changes: { fact_key: new_value, ... }
    payload_json      JSONB       NOT NULL,
    status            TEXT        NOT NULL DEFAULT 'pending'
                          CHECK (status IN ('pending','approved','rejected','needs_visit')),
    -- Owner contact info, AES-encrypted; purged after resolution (AUD-09)
    contact_encrypted TEXT,
    expires_at        TIMESTAMPTZ NOT NULL,
    resolved_by       UUID,
    resolved_at       TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT change_requests_pkey       PRIMARY KEY (id),
    CONSTRAINT change_requests_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT change_requests_user_fk    FOREIGN KEY (resolved_by)
        REFERENCES public.users(id) ON DELETE SET NULL
);

-- FK index: "all change requests for listing" — curator review queue
CREATE INDEX idx_change_requests_listing_id
    ON direktori.change_requests (listing_id);

-- Partial index: open/pending requests — curator dashboard
-- Query: "all pending change requests ordered by created_at"
CREATE INDEX idx_change_requests_pending
    ON direktori.change_requests (created_at DESC)
    WHERE status = 'pending';

-- FK index: "all requests resolved by curator X" — curator activity audit
CREATE INDEX idx_change_requests_resolved_by
    ON direktori.change_requests (resolved_by)
    WHERE resolved_by IS NOT NULL;

COMMENT ON TABLE  direktori.change_requests              IS 'Owner-submitted correction requests (AUD-09). contact_encrypted purged after resolution.';
COMMENT ON COLUMN direktori.change_requests.token_hash   IS 'SHA-256 of single-use link token. Sent to owner via email/WhatsApp.';
COMMENT ON COLUMN direktori.change_requests.contact_encrypted IS 'Owner contact info, AES-encrypted. Purged after resolved (privacy).';

-- ---------------------------------------------------------------------------
-- direktori.online_claim_checks
-- Cross-reference checks against online sources during verification (AUD-01, H-01).
-- Feeds into "Y% of online info is incorrect" statistic for demo.
-- ---------------------------------------------------------------------------
CREATE TABLE direktori.online_claim_checks (
    id                 UUID        NOT NULL DEFAULT gen_random_uuid(),
    verification_id    UUID        NOT NULL,
    fact_key           TEXT        NOT NULL,
    -- Source type, e.g. 'google_maps', 'instagram', 'official_website'
    online_source_type TEXT        NOT NULL,
    -- The value found online (raw text)
    online_value_text  TEXT,
    -- Whether the online value matched the verified ground truth
    matched            BOOLEAN     NOT NULL,
    checked_at         TIMESTAMPTZ NOT NULL,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT online_claim_checks_pkey       PRIMARY KEY (id),
    CONSTRAINT online_claim_checks_verif_fk   FOREIGN KEY (verification_id)
        REFERENCES direktori.verification_visits(id) ON DELETE CASCADE,
    CONSTRAINT online_claim_checks_fact_fk    FOREIGN KEY (fact_key)
        REFERENCES direktori.fact_definitions(key) ON DELETE RESTRICT
);

-- FK index: "all checks for verification visit"
CREATE INDEX idx_online_claim_checks_verification_id
    ON direktori.online_claim_checks (verification_id);

-- FK index: "all claim checks for a given fact_key" — accuracy statistics per fact
CREATE INDEX idx_online_claim_checks_fact_key
    ON direktori.online_claim_checks (fact_key);

COMMENT ON TABLE  direktori.online_claim_checks IS 'Cross-reference checks against online sources (H-01). Feeds "Y% online info is wrong" demo stat.';

-- =============================================================================
-- SCHEMA: ai_guide
-- AI Guide tables: conversations, messages, quota, unanswered queries.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- ai_guide.referral_sources
-- QR/link codes for Digital Concierge (T-10, D2a).
-- No PII — only code and type.
-- ---------------------------------------------------------------------------
CREATE TABLE ai_guide.referral_sources (
    id         UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- Unique QR/link code, e.g. 'HOTEL_ATRIA_2027'
    code       TEXT        NOT NULL UNIQUE,
    label      TEXT        NOT NULL,
    -- Determines whether this source enables D2a progressive disclosure
    type       TEXT        NOT NULL
                   CHECK (type IN ('hotel','homestay','agent','campus','community','event','other')),
    active     BOOLEAN     NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT referral_sources_pkey PRIMARY KEY (id)
);

COMMENT ON TABLE  ai_guide.referral_sources IS 'Digital Concierge QR codes (T-10). No PII. type determines D2a progressive disclosure eligibility.';

-- ---------------------------------------------------------------------------
-- ai_guide.ai_conversations
-- One row per AI Guide chat session. user_id NOT NULL (D2 FINAL).
-- purge_after NOT NULL: fail-closed retention (I-8).
-- ui_mode is session context only — NOT stored permanently (NFR-A11Y-03, G-02).
-- ---------------------------------------------------------------------------
-- RLS: users see only their own conversations (user_id = current user)
CREATE TABLE ai_guide.ai_conversations (
    id                  UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- D2 FINAL: user_id NOT NULL. No anonymous AI access (NFR-AI-13, G-04).
    user_id             UUID        NOT NULL,
    -- BCP 47 locale of the session
    locale              TEXT        NOT NULL DEFAULT 'id',
    -- UI mode: default|simple. Session context only; NOT stored for future sessions (NFR-A11Y-03).
    ui_mode             TEXT        CHECK (ui_mode IN ('default','simple')),
    -- Coarse country code from IP or Accept-Language. No raw IP stored (NFR-PRIV-11).
    origin_country      TEXT,
    -- FK to referral source for Digital Concierge (T-10)
    referral_source_id  UUID,
    -- Version of privacy policy at time of session creation (UU PDP compliance)
    consent_version     TEXT,
    -- I-8: MUST be NOT NULL. Fail-closed: pencatatan chat mati bila kebijakan retensi belum dikonfigurasi.
    purge_after         TIMESTAMPTZ NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT ai_conversations_pkey       PRIMARY KEY (id),
    CONSTRAINT ai_conversations_user_fk    FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT ai_conversations_referral_fk FOREIGN KEY (referral_source_id)
        REFERENCES ai_guide.referral_sources(id) ON DELETE SET NULL
);

-- FK index: "all conversations for user" — quota check, account deletion purge
CREATE INDEX idx_ai_conversations_user_id
    ON ai_guide.ai_conversations (user_id);

-- FK index: referral source analytics
CREATE INDEX idx_ai_conversations_referral_source_id
    ON ai_guide.ai_conversations (referral_source_id);

-- Covering index: purge job — find conversations past their purge_after date
-- Query: "conversations to purge ordered by purge_after"
CREATE INDEX idx_ai_conversations_purge
    ON ai_guide.ai_conversations (purge_after)
    WHERE purge_after < NOW();

COMMENT ON TABLE  ai_guide.ai_conversations              IS 'AI Guide chat sessions (D2 FINAL: user_id NOT NULL). purge_after NOT NULL — fail-closed retention (I-8).';
COMMENT ON COLUMN ai_guide.ai_conversations.user_id      IS 'D2 FINAL: NOT NULL. No anonymous AI access (NFR-AI-13). user_id references public.users.';
COMMENT ON COLUMN ai_guide.ai_conversations.purge_after  IS 'I-8: NOT NULL. Fail-closed: if retention policy not configured, row must not be created.';
COMMENT ON COLUMN ai_guide.ai_conversations.ui_mode      IS 'default|simple. Session context ONLY. Not persisted for future sessions (NFR-A11Y-03, G-02).';

-- ---------------------------------------------------------------------------
-- ai_guide.ai_messages
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3).
-- content is ENCRYPTED at rest (NFR-PRIV-07). purge_after NOT NULL (I-8).
-- outcome enum is stable — do not add values without spec change.
-- ---------------------------------------------------------------------------
CREATE TABLE ai_guide.ai_messages (
    id              UUID        NOT NULL DEFAULT gen_random_uuid(),
    session_id      UUID        NOT NULL,
    -- user: human turn; assistant: AI response
    role            TEXT        NOT NULL
                        CHECK (role IN ('user','assistant')),
    -- ENCRYPTED at rest: AES-256-GCM via application-layer encryption (NFR-PRIV-07).
    -- NULL when retention policy not configured (I-8 fail-closed, Q-30).
    content         TEXT,
    -- Stable outcome enum (features.md §Outcome Enum)
    outcome         TEXT
                        CHECK (outcome IN (
                            'answered','refused_no_data','refused_stale',
                            'blocked_policy','degraded_quota','error'
                        )),
    -- LLM model identifier, e.g. 'gpt-4o', 'gemini-pro'
    model_id        TEXT,
    -- Version of the prompt template used
    prompt_version  TEXT,
    -- Deterministic hash of active published facts at answer time (A-25, AUD-11)
    corpus_version  TEXT,
    -- Token counts for cost tracking (I-6: cost in IDR as integer)
    tokens_in       INT,
    tokens_out      INT,
    -- I-6: integer rupiah estimated cost
    estimated_cost_idr INT,
    -- LLM call latency in milliseconds
    latency_ms      INT,
    -- Per-claim validator results: [{fact_id, passed: bool}]
    validator_result JSONB,
    -- I-8: MUST be NOT NULL. Same fail-closed requirement as ai_conversations.
    purge_after     TIMESTAMPTZ NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT ai_messages_pkey       PRIMARY KEY (id),
    CONSTRAINT ai_messages_session_fk FOREIGN KEY (session_id)
        REFERENCES ai_guide.ai_conversations(id) ON DELETE CASCADE
);
-- APPEND-ONLY: application role must NOT have UPDATE/DELETE on this table (I-3)
-- GRANT INSERT, SELECT ON ai_guide.ai_messages TO app_role;
-- REVOKE UPDATE, DELETE ON ai_guide.ai_messages FROM app_role;

-- FK index: "all messages in conversation" — context window retrieval (D1: N=3)
CREATE INDEX idx_ai_messages_session_id
    ON ai_guide.ai_messages (session_id, created_at DESC);

-- Partial index: purge job — messages past their retention date
-- Query: "ai_messages rows to delete during purge run"
CREATE INDEX idx_ai_messages_purge
    ON ai_guide.ai_messages (purge_after)
    WHERE purge_after < NOW();

-- Partial index: outcome analytics — "how many refused_no_data this week?"
CREATE INDEX idx_ai_messages_outcome
    ON ai_guide.ai_messages (outcome, created_at DESC)
    WHERE outcome IS NOT NULL;

COMMENT ON TABLE  ai_guide.ai_messages              IS 'APPEND-ONLY AI message log (I-3). content ENCRYPTED at rest (NFR-PRIV-07). purge_after NOT NULL (I-8).';
COMMENT ON COLUMN ai_guide.ai_messages.content      IS 'AES-256-GCM encrypted at application layer (NFR-PRIV-07). NULL when Q-30 retention policy not configured.';
COMMENT ON COLUMN ai_guide.ai_messages.outcome      IS 'Stable enum: answered|refused_no_data|refused_stale|blocked_policy|degraded_quota|error. Do not change without spec.';
COMMENT ON COLUMN ai_guide.ai_messages.purge_after  IS 'I-8: NOT NULL. Fail-closed on retention.';
COMMENT ON COLUMN ai_guide.ai_messages.corpus_version IS 'Deterministic hash of active published facts. Used to invalidate cached answers (A-25, NFR-AI-07).';

-- ---------------------------------------------------------------------------
-- ai_guide.ai_message_sources
-- Sources cited in an AI answer. fact_id references an immutable fact row.
-- freshness_at_answer records the freshness status at answer time (not read time).
-- ---------------------------------------------------------------------------
CREATE TABLE ai_guide.ai_message_sources (
    id                  UUID        NOT NULL DEFAULT gen_random_uuid(),
    message_id          UUID        NOT NULL,
    -- References the specific, immutable fact row that was cited (I-3)
    fact_id             UUID        NOT NULL,
    -- Freshness status at time of answer: 'fresh'|'soft_stale' (never 'hard_stale' — those are blocked)
    freshness_at_answer TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT ai_message_sources_pkey       PRIMARY KEY (id),
    CONSTRAINT ai_message_sources_message_fk FOREIGN KEY (message_id)
        REFERENCES ai_guide.ai_messages(id) ON DELETE CASCADE,
    CONSTRAINT ai_message_sources_fact_fk    FOREIGN KEY (fact_id)
        REFERENCES direktori.listing_facts(id) ON DELETE RESTRICT
);

-- FK index: "all sources for message" — answer rendering
CREATE INDEX idx_ai_message_sources_message_id
    ON ai_guide.ai_message_sources (message_id);

COMMENT ON TABLE  ai_guide.ai_message_sources              IS 'Facts cited in an AI answer. fact_id is immutable (I-3 append-only guarantee).';
COMMENT ON COLUMN ai_guide.ai_message_sources.freshness_at_answer IS 'Freshness status AT answer time. Preserved even if data becomes stale later.';

-- ---------------------------------------------------------------------------
-- ai_guide.ai_quota_usage
-- Per-account per-day quota counter. user_ref = HMAC(key, users.id), not raw ID.
-- NFR-PRIV-03: quota key must never be raw users.id.
-- Primary key is (user_ref, period_date) — natural composite PK.
-- ---------------------------------------------------------------------------
CREATE TABLE ai_guide.ai_quota_usage (
    -- hex(HMAC-SHA256(MALANG_USER_REF_KEY, users.id)); NOT raw users.id (NFR-PRIV-03)
    user_ref            CHAR(64)    NOT NULL,
    -- Date in Asia/Jakarta timezone (UTC date stored; app converts)
    period_date         DATE        NOT NULL,
    count               INT         NOT NULL DEFAULT 0,
    -- Default from env.AI_DAILY_QUOTA (NFR-COST-01)
    message_limit       INT         NOT NULL DEFAULT 20,
    -- Proactive warning flag (US-33)
    warning_sent        BOOLEAN     NOT NULL DEFAULT false,
    -- I-6: integer rupiah estimated daily cost
    estimated_cost_idr  INT         NOT NULL DEFAULT 0,
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT ai_quota_usage_pkey PRIMARY KEY (user_ref, period_date)
);

-- Index for account deletion purge: clean up all quota rows for a user_ref
-- (computed at deletion time before email is nullified — AK-10 step 2)
CREATE INDEX idx_ai_quota_usage_user_ref
    ON ai_guide.ai_quota_usage (user_ref);

COMMENT ON TABLE  ai_guide.ai_quota_usage          IS 'Per-account per-day AI quota counter. user_ref = HMAC (NFR-PRIV-03). Never raw users.id.';
COMMENT ON COLUMN ai_guide.ai_quota_usage.user_ref IS 'hex(HMAC-SHA256(MALANG_USER_REF_KEY, users.id)). NOT users.id. 64-char hex (NFR-PRIV-03, AK-09).';

-- ---------------------------------------------------------------------------
-- ai_guide.unanswered_queries
-- Records questions that could not be answered — drives the verification backlog.
-- normalized_text: heuristically redacted (not guaranteed PII-free; treat as sensitive).
-- ---------------------------------------------------------------------------
CREATE TABLE ai_guide.unanswered_queries (
    id               UUID        NOT NULL DEFAULT gen_random_uuid(),
    -- SHA-256 of normalized+redacted query text
    normalized_hash  TEXT        NOT NULL,
    -- Heuristically redacted text (not guaranteed PII-free; treated as sensitive data)
    normalized_text  TEXT,
    -- Why the query was unanswered
    reason           TEXT        NOT NULL
                         CHECK (reason IN (
                             'no_data','stale_data','out_of_scope','policy_block','validator_fail'
                         )),
    -- Counter; incremented on each occurrence
    occurrences      INT         NOT NULL DEFAULT 1,
    locale           TEXT        NOT NULL,
    -- open = needs data; resolved = data verified and added
    status           TEXT        NOT NULL DEFAULT 'open'
                         CHECK (status IN ('open','resolved')),
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unanswered_queries_pkey   PRIMARY KEY (id),
    CONSTRAINT unanswered_queries_unique UNIQUE (normalized_hash, locale, reason)
);

-- Partial index: open queries ordered by frequency — verification priority queue
-- Query: "top unanswered queries to verify next, most frequent first"
CREATE INDEX idx_unanswered_queries_open_freq
    ON ai_guide.unanswered_queries (occurrences DESC, created_at DESC)
    WHERE status = 'open';

COMMENT ON TABLE  ai_guide.unanswered_queries              IS 'Unanswered AI query log (AD-03). Drives verification backlog. normalized_text may contain PII — treat as sensitive.';
COMMENT ON COLUMN ai_guide.unanswered_queries.normalized_text IS 'Heuristically redacted; NOT guaranteed PII-free. Never used for analytics raw.';

-- =============================================================================
-- SCHEMA: tenant
-- Business claims and packages. R0: claims only. R1+: packages.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- tenant.business_claims
-- A user claiming ownership of a listing. Kurator verifies and approves.
-- ---------------------------------------------------------------------------
-- RLS: users see their own claims; kurators see all pending
CREATE TABLE tenant.business_claims (
    id          UUID        NOT NULL DEFAULT gen_random_uuid(),
    listing_id  UUID        NOT NULL,
    user_id     UUID        NOT NULL,
    status      TEXT        NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','verified','rejected')),
    claimed_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    verified_at TIMESTAMPTZ,
    verified_by UUID,
    notes       TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT business_claims_pkey       PRIMARY KEY (id),
    CONSTRAINT business_claims_listing_fk FOREIGN KEY (listing_id)
        REFERENCES direktori.listings(id) ON DELETE CASCADE,
    CONSTRAINT business_claims_user_fk    FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT business_claims_verifier_fk FOREIGN KEY (verified_by)
        REFERENCES public.users(id) ON DELETE SET NULL
);

-- FK index: "all claims for listing" — curator review
CREATE INDEX idx_business_claims_listing_id
    ON tenant.business_claims (listing_id);

-- FK index: "all claims by user" — user's claim list
CREATE INDEX idx_business_claims_user_id
    ON tenant.business_claims (user_id);

-- Partial index: pending claims — curator queue
-- Query: "all pending business claims"
CREATE INDEX idx_business_claims_pending
    ON tenant.business_claims (claimed_at DESC)
    WHERE status = 'pending';

-- FK index: "all claims verified by curator X" — curator activity audit
CREATE INDEX idx_business_claims_verified_by
    ON tenant.business_claims (verified_by)
    WHERE verified_by IS NOT NULL;

COMMENT ON TABLE  tenant.business_claims IS 'Business ownership claims (T-01). kurator approves. R0 scope.';

-- ---------------------------------------------------------------------------
-- tenant.tenant_packages
-- Subscription/pass packages tied to a business claim. R1+.
-- ---------------------------------------------------------------------------
CREATE TABLE tenant.tenant_packages (
    id         UUID        NOT NULL DEFAULT gen_random_uuid(),
    claim_id   UUID        NOT NULL,
    -- Package code, e.g. 'BASIC_MONTHLY', 'FEATURED_YEARLY'
    plan_code  TEXT        NOT NULL,
    status     TEXT        NOT NULL DEFAULT 'PENDING'
                   CHECK (status IN ('PENDING','ACTIVE','EXPIRED')),
    -- I-6: integer rupiah
    price_idr  INT,
    starts_at  TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT tenant_packages_pkey    PRIMARY KEY (id),
    CONSTRAINT tenant_packages_claim_fk FOREIGN KEY (claim_id)
        REFERENCES tenant.business_claims(id) ON DELETE CASCADE
);

-- FK index: "all packages for claim"
CREATE INDEX idx_tenant_packages_claim_id
    ON tenant.tenant_packages (claim_id);

-- Partial index: active packages — tenant benefit checks
-- Query: "is this claim's package currently active?"
CREATE INDEX idx_tenant_packages_active
    ON tenant.tenant_packages (claim_id, expires_at)
    WHERE status = 'ACTIVE';

COMMENT ON TABLE  tenant.tenant_packages IS 'Paid packages tied to a business claim (T-02, R1+). I-6: price_idr is integer rupiah.';

-- =============================================================================
-- END OF SCHEMA
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Post-migration notes
-- ---------------------------------------------------------------------------
-- 1. After adding app_role, run:
--    REVOKE UPDATE, DELETE ON direktori.listing_facts FROM app_role;        (I-3)
--    REVOKE UPDATE, DELETE ON direktori.listing_opening_hours FROM app_role; (I-3)
--    REVOKE UPDATE, DELETE ON ai_guide.ai_messages FROM app_role;           (I-3)
--    REVOKE UPDATE, DELETE ON public.audit_logs FROM app_role;               (I-4)
--
-- 2. Full-text search uses 'indonesian' text search config (pg_catalog.indonesian).
--    Supabase includes this. For multilingual fallback, also index with 'simple'.
--    Example of a combined tsvector:
--      setweight(to_tsvector('indonesian', name), 'A') ||
--      setweight(to_tsvector('simple',     name), 'A') ||  -- for EN query terms
--      setweight(to_tsvector('indonesian', address_text), 'B')
--
-- 3. For UUID v7 (time-sortable primary keys), after confirming pg_uuidv7 or
--    PostgreSQL 17 is available, replace gen_random_uuid() with uuid_generate_v7().
--    Prisma: change @default(dbgenerated("gen_random_uuid()")) to
--    @default(dbgenerated("uuid_generate_v7()")) and run prisma migrate.
--
-- 4. The deferred FK on listing_facts → verification_visits requires that
--    verification_visits rows are created BEFORE listing_facts rows in
--    application code. This is the natural order (create a visit, then record facts).
