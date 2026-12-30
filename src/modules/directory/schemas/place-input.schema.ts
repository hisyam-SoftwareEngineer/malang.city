import { z } from "zod";

/**
 * MOD-02 — input tempat untuk alur admin/kurator/editor (US-01, US-02).
 * Enum status & metode verifikasi dipakai bersama oleh query admin dan input verifikasi.
 */

export const verificationStatusSchema = z.enum([
  "UNVERIFIED",
  "PENDING",
  "VERIFIED",
  "EXPIRED",
]);

export const verificationMethodSchema = z.enum([
  "on_site",
  "phone",
  "owner_submission",
]);

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const accessibilitySchema = z.object({
  wheelchairAccessible: z.boolean().default(false),
  accessibleToilet: z.boolean().default(false),
  rampAvailable: z.boolean().default(false),
  disabledParking: z.boolean().default(false),
  notesId: z.string().trim().max(500).optional(),
  notesEn: z.string().trim().max(500).optional(),
});

export const placeInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(SLUG_PATTERN, "Slug hanya boleh huruf kecil, angka, dan tanda hubung."),
  name: z.string().trim().min(1).max(160),
  descriptionId: z.string().trim().min(1).max(2000),
  descriptionEn: z.string().trim().min(1).max(2000).optional(),
  address: z.string().trim().min(1).max(400),
  latitude: z.coerce.number().finite().min(-90).max(90).optional(),
  longitude: z.coerce.number().finite().min(-180).max(180).optional(),
  districtSlug: z.string().trim().min(1).max(120),
  categorySlug: z.string().trim().min(1).max(120),
  isHalal: z.boolean().default(false),
  hasParking: z.boolean().default(false),
  accessibility: accessibilitySchema.optional(),
});

/** Varian update: seluruh field opsional (perubahan parsial oleh editor). */
export const placeUpdateSchema = placeInputSchema.partial();

export type PlaceInput = z.infer<typeof placeInputSchema>;
export type PlaceUpdateInput = z.infer<typeof placeUpdateSchema>;
export type PlaceAccessibilityInput = z.infer<typeof accessibilitySchema>;
