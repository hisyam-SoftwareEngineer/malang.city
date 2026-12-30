import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  readSessionTokenFromRequest: vi.fn(),
  validateSessionToken: vi.fn(),
  adminSearchPlaces: vi.fn(),
  adminCreatePlace: vi.fn(),
  adminUpdatePlace: vi.fn(),
  adminSetVerification: vi.fn(),
  searchDirectoryPlaces: vi.fn(),
}));

vi.mock("@/modules/auth", async () => {
  const actual = await vi.importActual<typeof import("@/modules/auth")>("@/modules/auth");
  return { ...actual, ...mocks };
});
// Barrel direktori dimock tanpa importActual penuh (barrel menarik Prisma);
// bagian murni (predikat peran, schema Zod, error) diambil dari path internal.
vi.mock("@/modules/directory", async () => {
  const permissions = await vi.importActual<
    typeof import("@/modules/directory/domain/place-permissions")
  >("@/modules/directory/domain/place-permissions");
  const placeSchemas = await vi.importActual<
    typeof import("@/modules/directory/schemas/place-input.schema")
  >("@/modules/directory/schemas/place-input.schema");
  const adminQuery = await vi.importActual<
    typeof import("@/modules/directory/schemas/admin-place-query.schema")
  >("@/modules/directory/schemas/admin-place-query.schema");
  const verification = await vi.importActual<
    typeof import("@/modules/directory/schemas/verification-input.schema")
  >("@/modules/directory/schemas/verification-input.schema");
  const errors = await vi.importActual<typeof import("@/modules/directory/errors")>(
    "@/modules/directory/errors"
  );
  return {
    canViewAdminListings: permissions.canViewAdminListings,
    canCreatePlace: permissions.canCreatePlace,
    canUpdatePlace: permissions.canUpdatePlace,
    canChangeVerification: permissions.canChangeVerification,
    isDirectoryStaffRole: permissions.isDirectoryStaffRole,
    placeInputSchema: placeSchemas.placeInputSchema,
    placeUpdateSchema: placeSchemas.placeUpdateSchema,
    adminPlaceQuerySchema: adminQuery.adminPlaceQuerySchema,
    verificationInputSchema: verification.verificationInputSchema,
    DirectoryError: errors.DirectoryError,
    DIRECTORY_ERROR_CODES: errors.DIRECTORY_ERROR_CODES,
    adminSearchPlaces: mocks.adminSearchPlaces,
    adminCreatePlace: mocks.adminCreatePlace,
    adminUpdatePlace: mocks.adminUpdatePlace,
    adminSetVerification: mocks.adminSetVerification,
    searchDirectoryPlaces: mocks.searchDirectoryPlaces,
  };
});

import { GET as adminPlacesGet, POST as adminPlacesPost } from "@/app/api/admin/places/route";
import { PATCH as adminPlacePatch } from "@/app/api/admin/places/[id]/route";
import { POST as verificationPost } from "@/app/api/admin/places/[id]/verification/route";
import { GET as directoryGet } from "@/app/api/directory/route";
import { DirectoryError } from "@/modules/directory";

const PLACE_PAYLOAD = {
  slug: "taman-kelurahan-baru",
  name: "Taman Kelurahan Baru",
  descriptionId: "Deskripsi tempat.",
  address: "Jl. Merdeka 1",
  districtSlug: "klojen",
  categorySlug: "taman",
  latitude: -7.98,
  longitude: 112.63,
  isHalal: false,
  hasParking: true,
  accessibility: { wheelchairAccessible: true },
};

const VERIFICATION_PAYLOAD = {
  status: "VERIFIED",
  method: "on_site",
  reason: "Kunjungan selesai.",
  cashCostIdr: 15000,
  effortMinutes: 45,
};

function stubSession(role: string) {
  mocks.readSessionTokenFromRequest.mockReturnValue("tok");
  mocks.validateSessionToken.mockResolvedValue({ userId: "u-1", role, email: null });
}

function postRequest(url: string, payload: unknown, headers: Record<string, string>) {
  return new NextRequest(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

describe("[API] Rute admin /api/admin/places* — gate sesi, peran & idempotensi", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("[ADM-01] GET /api/admin/places tanpa sesi -> 401 unauthenticated", async () => {
    mocks.readSessionTokenFromRequest.mockReturnValue(null);
    const res = await adminPlacesGet(new NextRequest("http://localhost/api/admin/places"));
    expect(res.status).toBe(401);
    expect((await res.json()).error.code).toBe("unauthenticated");
  });

  it("[ADM-02] sesi pengguna ditolak di GET dan POST admin -> 403", async () => {
    stubSession("pengguna");
    const getRes = await adminPlacesGet(new NextRequest("http://localhost/api/admin/places"));
    expect(getRes.status).toBe(403);
    expect((await getRes.json()).error.code).toBe("forbidden");

    const postRes = await adminPlacesPost(
      postRequest("http://localhost/api/admin/places", PLACE_PAYLOAD, {
        "idempotency-key": "idem-1",
      })
    );
    expect(postRes.status).toBe(403);
    expect((await postRes.json()).error.code).toBe("forbidden");
    expect(mocks.adminCreatePlace).not.toHaveBeenCalled();
  });

  it("[ADM-03] editor dapat membuat (201) dan memperbarui tempat (200)", async () => {
    stubSession("editor");
    mocks.adminCreatePlace.mockResolvedValue({ id: "p-new", slug: PLACE_PAYLOAD.slug });
    const createRes = await adminPlacesPost(
      postRequest("http://localhost/api/admin/places", PLACE_PAYLOAD, {
        "idempotency-key": "idem-2",
      })
    );
    expect(createRes.status).toBe(201);
    const createBody = await createRes.json();
    expect(createBody.ok).toBe(true);
    expect(createBody.data.id).toBe("p-new");
    expect(createBody.data.slug).toBe(PLACE_PAYLOAD.slug);
    expect(mocks.adminCreatePlace).toHaveBeenCalledWith(
      { role: "editor", userId: "u-1" },
      expect.objectContaining({ slug: PLACE_PAYLOAD.slug })
    );

    mocks.adminUpdatePlace.mockResolvedValue({ id: "p-1" });
    const patchRes = await adminPlacePatch(
      new NextRequest("http://localhost/api/admin/places/p-1", {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          "idempotency-key": "idem-3",
        },
        body: JSON.stringify({ name: "Nama baru" }),
      }),
      { params: Promise.resolve({ id: "p-1" }) }
    );
    expect(patchRes.status).toBe(200);
    const patchBody = await patchRes.json();
    expect(patchBody.ok).toBe(true);
    expect(patchBody.data.id).toBe("p-1");
    expect(mocks.adminUpdatePlace).toHaveBeenCalledWith(
      { role: "editor", userId: "u-1" },
      "p-1",
      expect.objectContaining({ name: "Nama baru" })
    );
  });

  it("[ADM-04] editor tidak boleh mengubah verifikasi -> 403 forbidden", async () => {
    stubSession("editor");
    const res = await verificationPost(
      postRequest("http://localhost/api/admin/places/p-1/verification", VERIFICATION_PAYLOAD, {
        "idempotency-key": "idem-4",
      }),
      { params: Promise.resolve({ id: "p-1" }) }
    );
    expect(res.status).toBe(403);
    expect((await res.json()).error.code).toBe("forbidden");
    expect(mocks.adminSetVerification).not.toHaveBeenCalled();
  });

  it("[ADM-05] kurator dapat menyimpan keputusan verifikasi -> 200 ok:true", async () => {
    stubSession("kurator");
    mocks.adminSetVerification.mockResolvedValue({ id: "p-1", verificationStatus: "VERIFIED" });
    const res = await verificationPost(
      postRequest("http://localhost/api/admin/places/p-1/verification", VERIFICATION_PAYLOAD, {
        "idempotency-key": "idem-5",
      }),
      { params: Promise.resolve({ id: "p-1" }) }
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.data.id).toBe("p-1");
    expect(body.data.verificationStatus).toBe("VERIFIED");
    expect(mocks.adminSetVerification).toHaveBeenCalledWith(
      { role: "kurator", userId: "u-1" },
      "p-1",
      expect.objectContaining({ status: "VERIFIED", method: "on_site" })
    );
  });

  it("[ADM-06] POST admin tanpa Idempotency-Key -> 400 idempotency_key_required", async () => {
    stubSession("admin");
    const res = await adminPlacesPost(
      postRequest("http://localhost/api/admin/places", PLACE_PAYLOAD, {})
    );
    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("idempotency_key_required");
    expect(mocks.adminCreatePlace).not.toHaveBeenCalled();
  });

  it("[ADM-07] POST admin dengan body JSON rusak -> 400 INVALID_JSON", async () => {
    stubSession("editor");
    const res = await adminPlacesPost(
      postRequest("http://localhost/api/admin/places", "{not-json", {
        "idempotency-key": "idem-6",
      })
    );
    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("INVALID_JSON");
  });

  it("[ADM-08] DirectoryError slug_conflict dari layanan -> 409", async () => {
    stubSession("admin");
    mocks.adminCreatePlace.mockRejectedValue(
      new DirectoryError("slug_conflict", "Slug tempat sudah dipakai.", 409)
    );
    const res = await adminPlacesPost(
      postRequest("http://localhost/api/admin/places", PLACE_PAYLOAD, {
        "idempotency-key": "idem-7",
      })
    );
    expect(res.status).toBe(409);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("slug_conflict");
  });

  it("[ADM-09] GET admin saat DB down (P2024) -> 503 DATABASE_UNAVAILABLE", async () => {
    stubSession("admin");
    mocks.adminSearchPlaces.mockRejectedValue(
      Object.assign(new Error("pool timeout"), { code: "P2024" })
    );
    const res = await adminPlacesGet(
      new NextRequest("http://localhost/api/admin/places?status=PENDING&page=1")
    );
    expect(res.status).toBe(503);
    expect((await res.json()).error.code).toBe("DATABASE_UNAVAILABLE");
    expect(mocks.adminSearchPlaces).toHaveBeenCalledWith(
      expect.objectContaining({ verificationStatus: "PENDING", page: 1 })
    );
  });

  it("[ADM-10] GET /api/directory tanpa param verifiedOnly -> default D4 (VERIFIED saja)", async () => {
    mocks.searchDirectoryPlaces.mockResolvedValue({
      items: [],
      pagination: { page: 1, limit: 12, total: 0, totalPages: 0 },
    });
    const res = await directoryGet(new NextRequest("http://localhost/api/directory?page=1"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.meta.pagination.total).toBe(0);
    expect(mocks.searchDirectoryPlaces.mock.calls[0][0].verifiedOnly).toBeUndefined();
  });
});
