import { z } from "zod";
import {
  verificationMethodSchema,
  verificationStatusSchema,
} from "./place-input.schema";

/**
 * MOD-02 (US-02, A.4.3) — input verifikasi tempat oleh kurator/admin.
 * Setiap keputusan verifikasi membukukan VerificationVisit (biaya + effort)
 * dan transisi status tercatat di AuditLog append-only.
 */
export const verificationInputSchema = z.object({
  status: verificationStatusSchema,
  method: verificationMethodSchema,
  reason: z.string().trim().max(500).optional(),
  cashCostIdr: z.coerce.number().int().min(0).optional(),
  effortMinutes: z.coerce.number().int().min(0).optional(),
});

export type VerificationInput = z.infer<typeof verificationInputSchema>;
