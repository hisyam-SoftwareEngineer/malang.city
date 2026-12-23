import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { buildVerifyExpiry, classifyVerifyToken } from "./email-verification";

interface Case {
  tokenState: string;
  expiresOffsetHours: number;
  used: boolean;
  expected: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/verify-email-cases.json");
}

describe("classifyVerifyToken (fixture emas AK-01d)", () => {
  const now = new Date("2026-12-18T10:00:00.000Z");

  for (const [index, c] of loadCases().entries()) {
    it(`case ${index} → ${c.expected}`, () => {
      const token = {
        expiresAt: new Date(now.getTime() + c.expiresOffsetHours * 3_600_000),
        usedAt: c.used ? now : null,
      };
      expect(classifyVerifyToken(token, now)).toBe(c.expected);
    });
  }

  it("buildVerifyExpiry menambah TTL jam", () => {
    const expiry = buildVerifyExpiry(now, 24);
    expect(expiry.getTime() - now.getTime()).toBe(24 * 3_600_000);
  });
});
