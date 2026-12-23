import { describe, expect, it } from "vitest";
import { loadFixtureCases } from "@/test-support/fixtures";
import { computeUserRef, isUserRefWellFormed } from "./user-ref";

interface Case {
  userIdA: string;
  userIdB: string;
  sameExpected: boolean;
}

function loadCases(): Case[] {
  return loadFixtureCases<Case>("fixtures/auth/user-ref-cases.json");
}

const KEY = "unit-test-user-ref-key-0000000000000000";

describe("computeUserRef (AK-09)", () => {
  it("ref selalu hex 64 karakter", () => {
    for (const c of loadCases()) {
      expect(isUserRefWellFormed(computeUserRef(KEY, c.userIdA))).toBe(true);
    }
  });

  for (const [index, c] of loadCases().entries()) {
    it(`case ${index}: sama=${c.sameExpected}`, () => {
      const a = computeUserRef(KEY, c.userIdA);
      const b = computeUserRef(KEY, c.userIdB);
      expect(a === b).toBe(c.sameExpected);
    });
  }

  it("kunci berbeda menghasilkan ref berbeda (isolasi kunci)", () => {
    const other = "another-key-0000000000000000000000000000000";
    expect(computeUserRef(KEY, "u1")).not.toBe(computeUserRef(other, "u1"));
  });
});
