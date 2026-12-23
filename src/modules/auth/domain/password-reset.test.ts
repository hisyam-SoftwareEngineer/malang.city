import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { buildResetExpiry, classifyResetToken } from "./password-reset";

interface Case {
  tokenState: string;
  expiresOffsetMin: number;
  used: boolean;
  expected: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/password-reset-cases.json");
}

describe("classifyResetToken (fixture emas AK-11)", () => {
  const now = new Date("2026-12-18T10:00:00.000Z");

  for (const [index, c] of loadCases().entries()) {
    it(`case ${index} → ${c.expected}`, () => {
      const token = {
        expiresAt: new Date(now.getTime() + c.expiresOffsetMin * 60_000),
        usedAt: c.used ? now : null,
      };
      expect(classifyResetToken(token, now)).toBe(c.expected);
    });
  }

  it("buildResetExpiry menambah TTL menit", () => {
    const expiry = buildResetExpiry(now, 60);
    expect(expiry.getTime() - now.getTime()).toBe(60 * 60_000);
  });
});
