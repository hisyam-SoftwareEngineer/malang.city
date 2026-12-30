import { describe, expect, it } from "vitest";
import {
  isPubliclyVisible,
  publicVerificationFilter,
} from "../place-visibility";

describe("isPubliclyVisible (D4 — publik hanya VERIFIED)", () => {
  it.each(["VERIFIED"])("status %s terlihat publik", (status) => {
    expect(isPubliclyVisible({ verificationStatus: status })).toBe(true);
  });

  it.each(["UNVERIFIED", "PENDING", "EXPIRED"])(
    "status %s TIDAK terlihat publik",
    (status) => {
      expect(isPubliclyVisible({ verificationStatus: status })).toBe(false);
    }
  );

  it("role/string acak tidak lolos sebagai VERIFIED", () => {
    expect(isPubliclyVisible({ verificationStatus: "verified" })).toBe(false);
    expect(isPubliclyVisible({ verificationStatus: "" })).toBe(false);
  });
});

describe("publicVerificationFilter (fragment where Prisma)", () => {
  it("verifiedOnly=true → hanya VERIFIED", () => {
    expect(publicVerificationFilter(true)).toEqual({ verificationStatus: "VERIFIED" });
  });

  it("verifiedOnly=false → semua kecuali EXPIRED (EXPIRED tidak pernah publik)", () => {
    expect(publicVerificationFilter(false)).toEqual({
      verificationStatus: { not: "EXPIRED" },
    });
  });
});
