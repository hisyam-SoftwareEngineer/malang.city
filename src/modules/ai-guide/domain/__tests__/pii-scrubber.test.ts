/**
 * A-13: Unit tests for scrubPii (pii-scrubber.ts).
 *
 * Covers each pattern plus a no-op case:
 *  1. Indonesian mobile 08xx format
 *  2. Indonesian mobile +62xx format
 *  3. Indonesian mobile 62xx format (no plus)
 *  4. Email address
 *  5. NIK (exactly 16 digits)
 *  6. Generic 16-digit number
 *  7. No-op (plain text — no PII)
 *  8. Multiple PII patterns in one string
 *  9. NIK at start and end of string (boundary check)
 * 10. Email with subdomains
 */
import { describe, expect, it } from "vitest";
import { scrubPii } from "../pii-scrubber";

describe("scrubPii — Indonesian mobile numbers", () => {
  it("strips 08xx format mobile number", () => {
    const result = scrubPii("Hubungi saya di 081234567890 ya");
    expect(result).toBe("Hubungi saya di [REDACTED] ya");
  });

  it("strips +62xx format mobile number", () => {
    const result = scrubPii("WA: +6281234567890");
    expect(result).toBe("WA: [REDACTED]");
  });

  it("strips 62xx format mobile number without plus", () => {
    const result = scrubPii("Nomor saya 6281298765432");
    expect(result).toBe("Nomor saya [REDACTED]");
  });
});

describe("scrubPii — email addresses", () => {
  it("strips a plain email address", () => {
    const result = scrubPii("Email saya budi@example.com tolong dihapus");
    expect(result).toBe("Email saya [REDACTED] tolong dihapus");
  });

  it("strips email with subdomain", () => {
    const result = scrubPii("Kirim ke user.name+tag@mail.example.co.id");
    expect(result).toBe("Kirim ke [REDACTED]");
  });
});

describe("scrubPii — NIK (16 digits)", () => {
  it("strips NIK — exactly 16 consecutive digits", () => {
    const result = scrubPii("NIK saya 3578012345670001 tolong jangan disimpan");
    expect(result).toBe("NIK saya [REDACTED] tolong jangan disimpan");
  });

  it("does NOT strip 15-digit number (not a NIK)", () => {
    const result = scrubPii("nomor ini 357801234567000 bukan NIK");
    expect(result).toBe("nomor ini 357801234567000 bukan NIK");
  });

  it("strips NIK at the start and end of string", () => {
    const result = scrubPii("3578012345670001 itu NIK dan 3578012345670002");
    expect(result).toBe("[REDACTED] itu NIK dan [REDACTED]");
  });
});

describe("scrubPii — no-op case", () => {
  it("returns unchanged string when no PII is present", () => {
    const plain = "Jam buka Warung Pak Budi pukul 08.00 sampai 21.00 WIB";
    expect(scrubPii(plain)).toBe(plain);
  });
});

describe("scrubPii — multiple patterns", () => {
  it("strips phone, email, and NIK in one string", () => {
    const input =
      "HP 081234567890, email budi@example.com, NIK 3578012345670001";
    const result = scrubPii(input);
    expect(result).toBe("HP [REDACTED], email [REDACTED], NIK [REDACTED]");
  });
});
