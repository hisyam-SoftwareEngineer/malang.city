import { describe, expect, it } from "vitest";
import { adminPlaceQuerySchema } from "../admin-place-query.schema";
import { placeInputSchema, placeUpdateSchema } from "../place-input.schema";
import { placeQuerySchema } from "../place-query.schema";
import { verificationInputSchema } from "../verification-input.schema";

const fullPlacePayload = {
  slug: "taman-kelinci",
  name: "Taman Kelinci",
  descriptionId: "Taman keluarga di Kota Malang.",
  descriptionEn: "Family park in Malang.",
  address: "Jl. Kelinci No. 1, Malang",
  latitude: -7.9666,
  longitude: 112.6326,
  districtSlug: "klojen",
  categorySlug: "taman-ruang-publik",
  isHalal: true,
  hasParking: true,
  accessibility: {
    wheelchairAccessible: true,
    accessibleToilet: false,
    rampAvailable: true,
    disabledParking: false,
    notesId: "Jalur rampa tersedia di pintu utama.",
  },
};

describe("placeQuerySchema (default publik D4)", () => {
  it("default: verifiedOnly=true, page=1, limit=12", () => {
    const parsed = placeQuerySchema.parse({});
    expect(parsed.verifiedOnly).toBe(true);
    expect(parsed.page).toBe(1);
    expect(parsed.limit).toBe(12);
  });

  it("koersi string → number untuk page/limit", () => {
    const parsed = placeQuerySchema.parse({ page: "3", limit: "24" });
    expect(parsed.page).toBe(3);
    expect(parsed.limit).toBe(24);
  });

  it("verifiedOnly=false eksplisit tetap dipertahankan sebagai boolean", () => {
    expect(placeQuerySchema.parse({ verifiedOnly: false }).verifiedOnly).toBe(false);
  });

  it("limit di atas 50 ditolak", () => {
    expect(placeQuerySchema.safeParse({ limit: 51 }).success).toBe(false);
  });
});

describe("adminPlaceQuerySchema", () => {
  it("default: page=1, limit=20 tanpa filter status", () => {
    const parsed = adminPlaceQuerySchema.parse({});
    expect(parsed.page).toBe(1);
    expect(parsed.limit).toBe(20);
    expect(parsed.verificationStatus).toBeUndefined();
  });

  it.each(["UNVERIFIED", "PENDING", "VERIFIED", "EXPIRED"])(
    "menerima verificationStatus=%s",
    (status) => {
      expect(
        adminPlaceQuerySchema.parse({ verificationStatus: status })
          .verificationStatus
      ).toBe(status);
    }
  );

  it("menolak verificationStatus di luar enum", () => {
    expect(
      adminPlaceQuerySchema.safeParse({ verificationStatus: "ARCHIVED" }).success
    ).toBe(false);
  });
});

describe("placeInputSchema / placeUpdateSchema", () => {
  it("payload lengkap diterima", () => {
    const parsed = placeInputSchema.parse(fullPlacePayload);
    expect(parsed.slug).toBe("taman-kelinci");
    expect(parsed.accessibility?.rampAvailable).toBe(true);
  });

  it("slug tidak valid ditolak", () => {
    expect(placeInputSchema.safeParse({ ...fullPlacePayload, slug: "Bad Slug!" }).success).toBe(false);
    expect(placeInputSchema.safeParse({ ...fullPlacePayload, slug: "taman--kelinci" }).success).toBe(false);
  });

  it("latitude/longitude di luar rentang ditolak", () => {
    expect(placeInputSchema.safeParse({ ...fullPlacePayload, latitude: 999 }).success).toBe(false);
    expect(placeInputSchema.safeParse({ ...fullPlacePayload, longitude: -200 }).success).toBe(false);
  });

  it("varian update menerima payload parsial", () => {
    const parsed = placeUpdateSchema.parse({ name: "Taman Kelinci Baru" });
    expect(parsed.name).toBe("Taman Kelinci Baru");
    expect(parsed.slug).toBeUndefined();
  });
});

describe("verificationInputSchema", () => {
  it("payload lengkap diterima", () => {
    const parsed = verificationInputSchema.parse({
      status: "VERIFIED",
      method: "on_site",
      reason: "Kunjungan lapangan 2026-12-24.",
      cashCostIdr: 25000,
      effortMinutes: 90,
    });
    expect(parsed.status).toBe("VERIFIED");
    expect(parsed.effortMinutes).toBe(90);
  });

  it("status/method di luar enum ditolak", () => {
    expect(
      verificationInputSchema.safeParse({ status: "APPROVED", method: "on_site" })
        .success
    ).toBe(false);
    expect(
      verificationInputSchema.safeParse({ status: "VERIFIED", method: "email" })
        .success
    ).toBe(false);
  });

  it("effortMinutes/cashCostIdr negatif ditolak", () => {
    expect(
      verificationInputSchema.safeParse({
        status: "PENDING",
        method: "phone",
        effortMinutes: -1,
      }).success
    ).toBe(false);
    expect(
      verificationInputSchema.safeParse({
        status: "PENDING",
        method: "phone",
        cashCostIdr: -1000,
      }).success
    ).toBe(false);
  });
});
