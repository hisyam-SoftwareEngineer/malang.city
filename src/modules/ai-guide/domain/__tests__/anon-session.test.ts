/**
 * D2a (Q-59): Unit tests untuk createAnonSession (anon-session.ts).
 * Menguji:
 *   1. Referral code valid (type hotel/homestay/agent) → AnonSession dengan hash + expiresAt.
 *   2. Referral type tidak valid → melempar error.
 *   3. Referral code kosong → melempar error.
 *   4. anonSessionHash selalu hex 64 karakter (NFR-PRIV-03).
 *   5. hmacKey kosong → melempar error.
 */
import { describe, expect, it } from "vitest";
import { createAnonSession, isAllowedReferralType } from "../anon-session";

/** Kunci uji — ≥32 karakter, tidak ada nilai asli. */
const TEST_KEY = "unit-test-anon-session-key-00000000";

describe("isAllowedReferralType", () => {
  it("mengembalikan true untuk 'hotel'", () => {
    expect(isAllowedReferralType("hotel")).toBe(true);
  });

  it("mengembalikan true untuk 'homestay'", () => {
    expect(isAllowedReferralType("homestay")).toBe(true);
  });

  it("mengembalikan true untuk 'agent'", () => {
    expect(isAllowedReferralType("agent")).toBe(true);
  });

  it("mengembalikan false untuk type tidak diizinkan", () => {
    expect(isAllowedReferralType("unknown")).toBe(false);
    expect(isAllowedReferralType("tourist")).toBe(false);
    expect(isAllowedReferralType("")).toBe(false);
  });
});

describe("createAnonSession", () => {
  it("membuat sesi valid dari referral type 'hotel'", () => {
    const before = Date.now();
    const session = createAnonSession(TEST_KEY, { code: "HOTEL-ABC-001", type: "hotel" });
    const after = Date.now();

    // Hash harus hex 64 karakter (NFR-PRIV-03)
    expect(session.anonSessionHash).toMatch(/^[0-9a-f]{64}$/);

    // expiresAt harus di masa depan (antara 23–25 jam dari sekarang)
    const expiresMs = session.expiresAt.getTime();
    expect(expiresMs).toBeGreaterThan(before + 23 * 60 * 60 * 1000);
    expect(expiresMs).toBeLessThan(after + 25 * 60 * 60 * 1000);
  });

  it("membuat sesi valid dari referral type 'homestay'", () => {
    const session = createAnonSession(TEST_KEY, { code: "HOMESTAY-XYZ-999", type: "homestay" });
    expect(session.anonSessionHash).toMatch(/^[0-9a-f]{64}$/);
    expect(session.expiresAt).toBeInstanceOf(Date);
  });

  it("membuat sesi valid dari referral type 'agent'", () => {
    const session = createAnonSession(TEST_KEY, { code: "AGENT-TRV-007", type: "agent" });
    expect(session.anonSessionHash).toMatch(/^[0-9a-f]{64}$/);
    expect(session.expiresAt).toBeInstanceOf(Date);
  });

  it("menghasilkan hash deterministik untuk code yang sama", () => {
    const s1 = createAnonSession(TEST_KEY, { code: "SAME-CODE", type: "hotel" });
    const s2 = createAnonSession(TEST_KEY, { code: "SAME-CODE", type: "hotel" });
    expect(s1.anonSessionHash).toBe(s2.anonSessionHash);
  });

  it("menghasilkan hash berbeda untuk code yang berbeda", () => {
    const s1 = createAnonSession(TEST_KEY, { code: "CODE-A", type: "hotel" });
    const s2 = createAnonSession(TEST_KEY, { code: "CODE-B", type: "hotel" });
    expect(s1.anonSessionHash).not.toBe(s2.anonSessionHash);
  });

  it("melempar error bila hmacKey kosong", () => {
    expect(() =>
      createAnonSession("", { code: "QR-001", type: "hotel" }),
    ).toThrow("ANON_SESSION_MISSING_KEY");
  });

  it("melempar error bila type tidak termasuk hotel/homestay/agent", () => {
    expect(() =>
      createAnonSession(TEST_KEY, { code: "QR-001", type: "unknown" as never }),
    ).toThrow("ANON_SESSION_INVALID_TYPE");
  });

  it("melempar error bila type adalah string kosong", () => {
    expect(() =>
      createAnonSession(TEST_KEY, { code: "QR-001", type: "" as never }),
    ).toThrow("ANON_SESSION_INVALID_TYPE");
  });

  it("melempar error bila referral code kosong", () => {
    expect(() =>
      createAnonSession(TEST_KEY, { code: "", type: "hotel" }),
    ).toThrow("ANON_SESSION_INVALID_CODE");
  });
});
