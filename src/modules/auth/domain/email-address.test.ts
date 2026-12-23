import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { normalizeAndValidateEmail } from "./email-address";

interface Case {
  input: string;
  expected: string;
  normalized?: string;
  domain?: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/email-validation-cases.json");
}

describe("normalizeAndValidateEmail (fixture emas)", () => {
  const cases = loadCases();

  it("memuat minimal 15 kasus", () => {
    expect(cases.length).toBeGreaterThanOrEqual(15);
  });

  for (const [index, c] of cases.entries()) {
    it(`case ${index}: ${JSON.stringify(c.input).slice(0, 40)} → ${c.expected}`, () => {
      const result = normalizeAndValidateEmail(c.input);
      if (c.expected === "valid") {
        expect(result.ok).toBe(true);
        if (result.ok) {
          expect(result.value).toBe(c.normalized);
          expect(result.domain).toBe(c.domain);
        }
      } else {
        expect(result.ok).toBe(false);
        if (!result.ok) expect(result.reason).toBe(c.expected);
      }
    });
  }
});
