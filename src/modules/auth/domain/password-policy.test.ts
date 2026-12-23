import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { validatePasswordPolicy } from "./password-policy";

interface Case {
  password: string;
  minLength: number;
  expected: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/password-policy-cases.json");
}

describe("validatePasswordPolicy (fixture emas)", () => {
  for (const [index, c] of loadCases().entries()) {
    it(`case ${index}: panjang ${c.password.length} / min ${c.minLength} → ${c.expected}`, () => {
      const result = validatePasswordPolicy(c.password, c.minLength);
      if (c.expected === "ok") expect(result.ok).toBe(true);
      else if (!result.ok) expect(result.reason).toBe(c.expected);
      else throw new Error(`expected ${c.expected} but got ok`);
    });
  }
});
