import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import {
  generateSecureToken,
  sha256Hex,
  timingSafeEqualHex,
} from "./token";

interface Case {
  bytesRequested: number;
  minHexLength: number;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/token-cases.json");
}

describe("token utilitas kripto", () => {
  it("panjang minimum token dipenuhi walau byte kecil diminta", () => {
    for (const c of loadCases()) {
      const token = generateSecureToken(c.bytesRequested);
      expect(token.length).toBeGreaterThanOrEqual(c.minHexLength);
    }
  });

  it("token unik antar panggilan (50x)", () => {
    const tokens = new Set(Array.from({ length: 50 }, () => generateSecureToken()));
    expect(tokens.size).toBe(50);
  });

  it("sha256Hex deterministik dan beda untuk input beda", () => {
    expect(sha256Hex("abc")).toBe(sha256Hex("abc"));
    expect(sha256Hex("abc")).not.toBe(sha256Hex("abd"));
  });

  it("timingSafeEqualHex: cocok true, beda/tamper false", () => {
    const h = sha256Hex("secret-token");
    expect(timingSafeEqualHex(h, sha256Hex("secret-token"))).toBe(true);
    expect(timingSafeEqualHex(h, sha256Hex("secret-tokeN"))).toBe(false);
    expect(timingSafeEqualHex(h.slice(0, 63), h)).toBe(false);
  });
});
