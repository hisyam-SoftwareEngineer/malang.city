/**
 * A-13: PII scrubber for AI Guide (Q-30, NFR-PRIV-05).
 *
 * Pure function — no side effects, no imports from app modules.
 * All regexes are anchored / character-class-based to avoid catastrophic backtracking.
 *
 * Patterns stripped:
 * - Indonesian mobile numbers: 08xx variants and +62xx variants
 * - Email addresses
 * - NIK (exactly 16 consecutive digits, word-bounded)
 * - Generic 16-digit numbers (e.g. payment card numbers)
 *
 * NOT a guarantee of zero PII — treat scrubbed output as still-risky data (Q-30).
 */

// ── Regex constants ──────────────────────────────────────────────────────────

/**
 * Indonesian mobile: starts with 08 or +628 / 628, followed by 6–12 digits.
 * Character-class only — no nested quantifiers, no alternation with variable-length groups.
 */
const RE_PHONE_ID = /(?:\+62|62|0)[89][0-9]{6,12}/g;

/**
 * Email: local@domain.tld — no nested quantifiers.
 * Local part: [a-zA-Z0-9._%+-]+
 * Domain:     [a-zA-Z0-9.-]+
 * TLD:        \.[a-zA-Z]{2,}
 */
const RE_EMAIL = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;

/**
 * NIK: exactly 16 consecutive digits bounded by non-digits (or string boundary).
 * \b is word boundary — equivalent to (?<![0-9])(?=[0-9]) for digit strings,
 * which is safe and non-backtracking.
 */
const RE_NIK = /\b[0-9]{16}\b/g;

// ── Replacement token ────────────────────────────────────────────────────────

const REDACTED = "[REDACTED]";

// ── Public API ───────────────────────────────────────────────────────────────

/**
 * Strip known PII patterns from `input` and return the sanitised string.
 *
 * Order matters: phone before generic-16-digit so that phone numbers with
 * country code are not partially matched first by the NIK/16-digit rule.
 *
 * @param input  Raw string from user (chat message, query text, etc.)
 * @returns      String with PII patterns replaced by "[REDACTED]"
 */
export function scrubPii(input: string): string {
  return input
    .replace(RE_PHONE_ID, REDACTED)
    .replace(RE_EMAIL, REDACTED)
    .replace(RE_NIK, REDACTED);
}
