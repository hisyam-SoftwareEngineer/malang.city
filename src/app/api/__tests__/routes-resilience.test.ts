import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnvValidationError } from "@/shared/lib/env";

const mocks = vi.hoisted(() => ({
  readSessionTokenFromRequest: vi.fn(),
  validateSessionToken: vi.fn(),
  revokeSessionByToken: vi.fn(),
  saveUserConsent: vi.fn(),
  verifyEmailToken: vi.fn(),
  loginWithEmailPassword: vi.fn(),
  signupWithEmail: vi.fn(),
  requestPasswordReset: vi.fn(),
  resetPasswordWithToken: vi.fn(),
  searchDirectoryPlaces: vi.fn(),
}));

vi.mock("@/modules/auth", async () => {
  const actual = await vi.importActual<typeof import("@/modules/auth")>("@/modules/auth");
  return { ...actual, ...mocks };
});
vi.mock("@/modules/auth/services/consent.service", () => ({
  saveUserConsent: mocks.saveUserConsent,
}));
vi.mock("@/modules/directory", () => ({
  searchDirectoryPlaces: mocks.searchDirectoryPlaces,
}));

import { GET as directoryGet } from "@/app/api/directory/route";
import { GET as healthGet } from "@/app/api/health/route";
import { POST as consentPost } from "@/app/api/v1/auth/consent/route";
import { POST as loginPost } from "@/app/api/v1/auth/login/route";
import { POST as logoutPost } from "@/app/api/v1/auth/logout/route";
import { POST as forgotPost } from "@/app/api/v1/auth/password/forgot/route";
import { POST as resetPost } from "@/app/api/v1/auth/password/reset/route";
import { POST as signupPost } from "@/app/api/v1/auth/signup/route";
import { GET as verifyEmailGet } from "@/app/api/v1/auth/verify-email/route";

describe("[API] Ketahanan route consent, logout & verify-email", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.NEXT_PUBLIC_APP_URL;
  });

  it("[API-01] GET /api/health selalu mengembalikan 200 tanpa bergantung DB/env", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    expect((await res.json()).data.status).toBe("healthy");
  });

  it("[API-02] POST /api/v1/auth/consent tanpa token -> 401 unauthenticated", async () => {
    mocks.readSessionTokenFromRequest.mockReturnValue(null);
    const req = new NextRequest("http://localhost/api/v1/auth/consent", { method: "POST" });
    expect((await consentPost(req)).status).toBe(401);
  });

  it("[API-03] POST /api/v1/auth/consent saat DB down (EAUTHQUERY) -> 503 DATABASE_UNAVAILABLE", async () => {
    mocks.readSessionTokenFromRequest.mockReturnValue("tok");
    mocks.validateSessionToken.mockRejectedValue(
      new Error("XX000 (EAUTHQUERY) authentication query failed: connection to database not available")
    );
    const req = new NextRequest("http://localhost/api/v1/auth/consent", { method: "POST" });
    const res = await consentPost(req);
    expect(res.status).toBe(503);
    expect((await res.json()).error.code).toBe("DATABASE_UNAVAILABLE");
  });

  it("[API-04] POST /api/v1/auth/consent saat env belum lengkap -> 503 CONFIG_ERROR", async () => {
    mocks.readSessionTokenFromRequest.mockReturnValue("tok");
    mocks.validateSessionToken.mockRejectedValue(
      new EnvValidationError([{ key: "DATABASE_URL", message: "Required" }])
    );
    const req = new NextRequest("http://localhost/api/v1/auth/consent", { method: "POST" });
    const res = await consentPost(req);
    expect(res.status).toBe(503);
    expect((await res.json()).error.code).toBe("CONFIG_ERROR");
  });

  it("[API-05] POST /api/v1/auth/logout tetap menghapus cookie meski revoke DB gagal & env kosong", async () => {
    mocks.readSessionTokenFromRequest.mockReturnValue("tok");
    mocks.revokeSessionByToken.mockRejectedValue(
      Object.assign(new Error("down"), { code: "P1001" })
    );
    const req = new NextRequest("http://localhost/api/v1/auth/logout", {
      method: "POST",
      headers: { "idempotency-key": "k-1" },
    });
    const res = await logoutPost(req);
    expect(res.status).toBe(503);
    expect(res.headers.get("set-cookie")).toContain("malang_session=");
  });

  it("[API-06] GET /api/v1/auth/verify-email tahan NEXT_PUBLIC_APP_URL rusak & DB error", async () => {
    process.env.NEXT_PUBLIC_APP_URL = "not-a-valid-url";
    mocks.verifyEmailToken.mockRejectedValue(new Error("DB error"));
    const req = new NextRequest("http://localhost/api/v1/auth/verify-email?token=abc&locale=en");
    const res = await verifyEmailGet(req);
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost/en/login?error=service_unavailable");
  });
});

describe("[API] Ketahanan validasi auth POST & directory", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("[API-07] route POST auth menolak body JSON rusak dengan 400 INVALID_JSON", async () => {
    for (const handler of [loginPost, signupPost, forgotPost, resetPost]) {
      const req = new NextRequest("http://localhost/api/v1/auth/test", {
        method: "POST",
        headers: { "idempotency-key": "idem-1", "content-type": "application/json" },
        body: "{not-json",
      });
      const res = await handler(req);
      expect(res.status).toBe(400);
      expect((await res.json()).error.code).toBe("INVALID_JSON");
    }
  });

  it("[API-08] route POST auth wajib memiliki Idempotency-Key (400)", async () => {
    for (const handler of [loginPost, signupPost, forgotPost, resetPost, logoutPost]) {
      const req = new NextRequest("http://localhost/api/v1/auth/test", { method: "POST" });
      const res = await handler(req);
      expect(res.status).toBe(400);
      expect((await res.json()).error.code).toBe("idempotency_key_required");
    }
  });

  it("[API-09] GET /api/directory saat DB down -> 503 DATABASE_UNAVAILABLE", async () => {
    mocks.searchDirectoryPlaces.mockRejectedValue(
      Object.assign(new Error("pool timeout"), { code: "P2024" })
    );
    const res = await directoryGet(new NextRequest("http://localhost/api/directory?q=taman"));
    expect(res.status).toBe(503);
    expect((await res.json()).error.code).toBe("DATABASE_UNAVAILABLE");
  });

  it("[API-10] GET /api/directory dengan query valid mengembalikan 200", async () => {
    mocks.searchDirectoryPlaces.mockResolvedValue({
      items: [],
      pagination: { page: 1, limit: 12, total: 0, totalPages: 0 },
    });
    const res = await directoryGet(new NextRequest("http://localhost/api/directory?page=1&limit=12"));
    expect(res.status).toBe(200);
    expect((await res.json()).meta.pagination.total).toBe(0);
  });
});
