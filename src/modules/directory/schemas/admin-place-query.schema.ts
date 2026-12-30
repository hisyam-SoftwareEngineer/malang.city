import { z } from "zod";
import { verificationStatusSchema } from "./place-input.schema";

/**
 * MOD-02 — query daftar tempat untuk alur admin/kurator/editor.
 * Admin melihat SEMUA status verifikasi (filter opsional), bukan default publik.
 */
export const adminPlaceQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  district: z.string().trim().optional(),
  category: z.string().trim().optional(),
  verificationStatus: verificationStatusSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export type AdminPlaceQueryInput = z.infer<typeof adminPlaceQuerySchema>;
