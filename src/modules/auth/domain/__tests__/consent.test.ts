import { describe, it, expect } from "vitest";
import {
  recordConsent,
  checkConsentStatus,
  buildConsentRenewalTrigger,
} from "../consent";

describe("recordConsent", () => {
  it("returns a ConsentLogInput with granted=true", () => {
    const result = recordConsent({
      userId: "user-1",
      policyVersion: "v1",
      purpose: "AGE_GATE",
    });
    expect(result.userId).toBe("user-1");
    expect(result.policyVersion).toBe("v1");
    expect(result.purpose).toBe("AGE_GATE");
    expect(result.granted).toBe(true);
  });

  it("sets grantedAt to a recent Date", () => {
    const before = new Date();
    const result = recordConsent({
      userId: "user-2",
      policyVersion: "v2",
      purpose: "PRIVACY_POLICY",
    });
    const after = new Date();
    expect(result.grantedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(result.grantedAt.getTime()).toBeLessThanOrEqual(after.getTime());
  });
});

describe("checkConsentStatus", () => {
  it('returns "missing" when consentVersion is null', () => {
    expect(checkConsentStatus({ consentVersion: null }, "v1")).toBe("missing");
  });

  it('returns "valid" when consentVersion matches current', () => {
    expect(checkConsentStatus({ consentVersion: "v1" }, "v1")).toBe("valid");
  });

  it('returns "outdated" when consentVersion is older', () => {
    expect(checkConsentStatus({ consentVersion: "v1" }, "v2")).toBe("outdated");
  });

  it('returns "outdated" when consentVersion is a future version and policy advances', () => {
    // Edge: stored is "v3" but current policy rolled back to "v2"
    expect(checkConsentStatus({ consentVersion: "v3" }, "v2")).toBe("outdated");
  });
});

describe("buildConsentRenewalTrigger", () => {
  const currentPolicy = "v2";

  it("returns empty array when all users are valid", () => {
    const users = [
      { id: "u1", consentVersion: "v2" },
      { id: "u2", consentVersion: "v2" },
    ];
    expect(buildConsentRenewalTrigger(users, currentPolicy)).toEqual([]);
  });

  it("includes users with null consentVersion", () => {
    const users = [
      { id: "u1", consentVersion: null },
      { id: "u2", consentVersion: "v2" },
    ];
    expect(buildConsentRenewalTrigger(users, currentPolicy)).toEqual(["u1"]);
  });

  it("includes users with outdated consentVersion", () => {
    const users = [
      { id: "u1", consentVersion: "v1" },
      { id: "u2", consentVersion: "v2" },
      { id: "u3", consentVersion: "v1" },
    ];
    expect(buildConsentRenewalTrigger(users, currentPolicy)).toEqual(["u1", "u3"]);
  });

  it("includes both missing and outdated users", () => {
    const users = [
      { id: "u1", consentVersion: null },
      { id: "u2", consentVersion: "v1" },
      { id: "u3", consentVersion: "v2" },
    ];
    const result = buildConsentRenewalTrigger(users, currentPolicy);
    expect(result).toContain("u1");
    expect(result).toContain("u2");
    expect(result).not.toContain("u3");
  });

  it("returns empty array for empty input", () => {
    expect(buildConsentRenewalTrigger([], currentPolicy)).toEqual([]);
  });
});
