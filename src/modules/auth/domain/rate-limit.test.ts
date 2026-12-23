import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import {
  currentWindowStart,
  isWithinWindow,
  retryAfterSeconds,
  shouldRateLimit,
} from "./rate-limit";

interface Case {
  attempts: number;
  limit: number;
  windowSec: number;
  elapsedSec: number;
  expected: string;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/rate-limit-cases.json");
}

describe("rate limit domain (fixture emas)", () => {
  const now = new Date("2026-12-18T10:00:00.000Z");

  for (const [index, c] of loadCases().entries()) {
    it(`case ${index} → ${c.expected}`, () => {
      const within = isWithinWindow(
        new Date(now.getTime() - c.elapsedSec * 1000),
        c.windowSec / 60,
        now
      );
      const limited = shouldRateLimit(c.attempts, c.limit);
      const outcome = !within
        ? "window_fresh_allowed"
        : limited
          ? "limited"
          : "allowed";
      expect(outcome).toBe(c.expected);
    });
  }

  it("retryAfterSeconds selalu > 0 dan <= window", () => {
    const windowStart = currentWindowStart(now, 1);
    const ra = retryAfterSeconds(windowStart, 1, now);
    expect(ra).toBeGreaterThan(0);
    expect(ra).toBeLessThanOrEqual(60);
  });
});
