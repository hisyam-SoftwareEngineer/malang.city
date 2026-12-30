import { z } from "zod";

/**
 * MOD-02 (US-01, US-03, US-18): Validated search & filter query for Places directory.
 */
export const placeQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  district: z.string().trim().optional(),
  category: z.string().trim().optional(),
  isHalal: z.coerce.boolean().optional(),
  hasParking: z.coerce.boolean().optional(),
  wheelchairAccessible: z.coerce.boolean().optional(),
  verifiedOnly: z.coerce.boolean().default(true), // D4: publik hanya VERIFIED secara default
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type PlaceQueryInput = z.infer<typeof placeQuerySchema>;

