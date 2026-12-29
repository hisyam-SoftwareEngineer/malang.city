import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { AuthError } from "@/modules/auth/services/errors";
import { EnvValidationError } from "../env";
import { classifyError, handleApiError, parseJsonBody } from "../error-handler";

describe("[ERR] Validasi & konfigurasi", () => {
  it("[ERR-01] SyntaxError (JSON rusak) -> 400 INVALID_JSON", () => {
    const res = classifyError(new SyntaxError("Unexpected token"));
    expect(res.status).toBe(400);
    expect(res.code).toBe("INVALID_JSON");
  });

  it("[ERR-02] ZodError -> 400 VALIDATION_ERROR dengan details terstruktur", () => {
    const parsed = z.object({ email: z.string().email() }).safeParse({ email: "bad" });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const res = classifyError(parsed.error);
      expect(res.status).toBe(400);
      expect(res.code).toBe("VALIDATION_ERROR");
      expect(res.details).toBeDefined();
    }
  });

  it("[ERR-03] EnvValidationError -> 503 CONFIG_ERROR tanpa membocorkan nilai", () => {
    const err = new EnvValidationError([{ key: "DATABASE_URL", message: "Required" }]);
    const res = classifyError(err);
    expect(res.status).toBe(503);
    expect(res.code).toBe("CONFIG_ERROR");
    expect(res.logDetail).toContain("DATABASE_URL");
    expect(res.message).not.toContain("DATABASE_URL");
  });

  it("[ERR-04] AuthError mempertahankan HTTP status, code, dan Retry-After", () => {
    const err = new AuthError("login_rate_limited", "Terlalu banyak percobaan.", 429, 60);
    const res = classifyError(err);
    expect(res.status).toBe(429);
    expect(res.code).toBe("login_rate_limited");
    expect(res.headers).toEqual({ "Retry-After": "60" });
  });
});

describe("[ERR] Database, fallback, dan helper HTTP", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("[ERR-05] error koneksi DB sementara (P1001, P2024, EAUTHQUERY, timeout) -> 503 DATABASE_UNAVAILABLE", () => {
    const samples: unknown[] = [
      Object.assign(new Error("Can't reach database server"), { code: "P1001" }),
      Object.assign(new Error("Pool timeout"), { code: "P2024" }),
      new Error("XX000 (EAUTHQUERY) authentication query failed: connection to database not available"),
      new Error("timeout expired"),
    ];
    for (const sample of samples) {
      const res = classifyError(sample);
      expect(res.status).toBe(503);
      expect(res.code).toBe("DATABASE_UNAVAILABLE");
      expect(res.headers?.["Retry-After"]).toBe("5");
    }
  });

  it("[ERR-06] Prisma P2002 -> 409 CONFLICT dan P2025 -> 404 NOT_FOUND", () => {
    expect(classifyError(Object.assign(new Error("dup"), { code: "P2002" })).status).toBe(409);
    expect(classifyError(Object.assign(new Error("missing"), { code: "P2025" })).status).toBe(404);
  });

  it("[ERR-07] error tak dikenal -> 500 INTERNAL_ERROR tanpa membocorkan stack/pesan internal", () => {
    const res = classifyError(new Error("SECRET_TOKEN_XYZ leaked"), "Gagal memproses.");
    expect(res.status).toBe(500);
    expect(res.code).toBe("INTERNAL_ERROR");
    expect(res.message).toBe("Gagal memproses.");
    expect(res.message).not.toContain("SECRET_TOKEN_XYZ");
  });

  it("[ERR-08] handleApiError mengembalikan envelope ApiFailure standar", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const response = handleApiError(new Error("boom"), "test/route", "Gagal.");
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      ok: false,
      error: { code: "INTERNAL_ERROR", message: "Gagal." },
    });
    expect(spy).toHaveBeenCalledOnce();
  });

  it("[ERR-09] parseJsonBody menangani body JSON rusak sebagai 400 INVALID_JSON", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      body: "{bad json",
      headers: { "content-type": "application/json" },
    });
    const result = await parseJsonBody(req);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.response.status).toBe(400);
      expect((await result.response.json()).error.code).toBe("INVALID_JSON");
    }
  });

  it("[ERR-10] parseJsonBody mengembalikan payload untuk JSON valid", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      body: JSON.stringify({ hello: "malang" }),
      headers: { "content-type": "application/json" },
    });
    const result = await parseJsonBody(req);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toEqual({ hello: "malang" });
  });
});
