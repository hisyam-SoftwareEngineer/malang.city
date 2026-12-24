/**
 * A-18: Unanswered-query normalisation and hash (Q-30, NFR-PRIV-05).
 *
 * Produces a stable, PII-free, normalised SHA-256 hash of a raw query string
 * for de-duplicating unanswered queries in the `unanswered_queries` table.
 *
 * Pipeline:
 *   1. scrubPii — strip phone, email, NIK, 16-digit numbers
 *   2. Lowercase
 *   3. Collapse whitespace (multiple spaces/tabs/newlines → single space)
 *   4. Strip punctuation (keep alphanumerics and spaces only)
 *   5. Trim
 *   6. SHA-256 hex of the result
 *
 * Pure function — only Node.js built-in `crypto` and sibling domain module.
 */
import { createHash } from "node:crypto";
import { scrubPii } from "./pii-scrubber";

// ── Normalisation helpers ────────────────────────────────────────────────────

/** Collapse runs of whitespace to a single space. */
const RE_MULTI_SPACE = /\s+/g;

/** Remove all characters that are not alphanumeric or space. */
const RE_PUNCTUATION = /[^a-z0-9 ]/g;

// ── Public API ───────────────────────────────────────────────────────────────

/**
 * Normalise `rawQuery` and return its SHA-256 hex digest.
 *
 * The same logical query (regardless of casing, extra spaces, punctuation,
 * or embedded PII) always produces the same hash, enabling deduplication
 * of unanswered queries without storing raw user text.
 *
 * @param rawQuery  Raw user query string.
 * @returns         SHA-256 hex string (64 lowercase hex characters).
 */
export function computeNormalisedHash(rawQuery: string): string {
  const scrubbed = scrubPii(rawQuery);
  const lowered = scrubbed.toLowerCase();
  const collapsed = lowered.replace(RE_MULTI_SPACE, " ");
  const stripped = collapsed.replace(RE_PUNCTUATION, "");
  const normalised = stripped.trim();
  return createHash("sha256").update(normalised, "utf8").digest("hex");
}
