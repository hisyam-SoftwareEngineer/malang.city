import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { computeSessionExpiry, isSessionValid } from "./session";

interface Case {
  idleMinutes: number;
  maxDays: number;
  lastActiveOffsetMin: number;
  createdOffsetMin: number;
  expiresOffsetMin: number;
  expected: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/session-cases.json");
}

describe("isSessionValid (fixture emas)", () => {
  const now = new Date("2026-12-18T10:00:00.000Z");

  for (const [index, c] of loadCases().entries()) {
    it(`case ${index} → ${c.expected}`, () => {
      const clock = {
        createdAt: new Date(now.getTime() + c.createdOffsetMin * 60_000),
        lastActiveAt: new Date(now.getTime() + c.lastActiveOffsetMin * 60_000),
        expiresAt: new Date(now.getTime() + c.expiresOffsetMin * 60_000),
      };
      const verdict = isSessionValid(clock, now, {
        idleMinutes: c.idleMinutes,
        maxDays: c.maxDays,
      });
      expect(verdict.valid ? "valid" : verdict.reason).toBe(c.expected);
    });
  }

  it("computeSessionExpiry tidak melewati batas absolut", () => {
    const created = new Date(now.getTime() - 6 * 24 * 60 * 60_000);
    const expiry = computeSessionExpiry(now, created, { idleMinutes: 60, maxDays: 7 });
    const absolute = created.getTime() + 7 * 24 * 60 * 60_000;
    expect(expiry.getTime()).toBeLessThanOrEqual(absolute);
  });
});
