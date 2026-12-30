import {
  canChangeVerification,
  canCreatePlace,
  canUpdatePlace,
} from "../domain/place-permissions";
import { DirectoryError, DIRECTORY_ERROR_CODES } from "../errors";
import {
  applyVerification,
  createPlace,
  findAdminPlaceById,
  groupAdminPlaceStatusCounts,
  searchAdminPlaces,
  updatePlace,
} from "../repositories/admin-place.repository";
import {
  adminPlaceQuerySchema,
  type AdminPlaceQueryInput,
} from "../schemas/admin-place-query.schema";
import {
  placeInputSchema,
  placeUpdateSchema,
} from "../schemas/place-input.schema";
import { verificationInputSchema } from "../schemas/verification-input.schema";

/**
 * MOD-02 Service Layer (alur admin/kurator/editor).
 * Layanan tetap bebas import Prisma — semua query ada di repository.
 */

export interface AdminActor {
  role: string;
  userId: string;
}

function assertPermission(allowed: boolean): void {
  if (!allowed) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.forbiddenRole,
      "Peran tidak berwenang untuk aksi ini.",
      403
    );
  }
}

export async function adminSearchPlaces(
  rawInput: Partial<AdminPlaceQueryInput>
) {
  const parsed = adminPlaceQuerySchema.parse(rawInput);
  const { items, total } = await searchAdminPlaces(parsed);

  return {
    items,
    pagination: {
      page: parsed.page,
      limit: parsed.limit,
      total,
      totalPages: Math.ceil(total / parsed.limit),
    },
  };
}

export async function adminCreatePlace(actor: AdminActor, rawInput: unknown) {
  const input = placeInputSchema.parse(rawInput);
  assertPermission(canCreatePlace(actor.role));
  return createPlace(input);
}

export async function adminUpdatePlace(
  actor: AdminActor,
  placeId: string,
  rawInput: unknown
) {
  const input = placeUpdateSchema.parse(rawInput);
  assertPermission(canUpdatePlace(actor.role));
  return updatePlace(placeId, input);
}

export async function adminSetVerification(
  actor: AdminActor,
  placeId: string,
  rawInput: unknown
) {
  const input = verificationInputSchema.parse(rawInput);
  assertPermission(canChangeVerification(actor.role));

  const place = await findAdminPlaceById(placeId);
  if (!place) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Tempat tidak ditemukan.",
      404
    );
  }

  return applyVerification({
    placeId,
    actorId: actor.userId,
    input,
    previousStatus: place.verificationStatus,
  });
}

/** Detail admin berdasarkan id — semua status verifikasi terlihat (D4: admin saja). */
export async function getAdminPlaceById(placeId: string) {
  const place = await findAdminPlaceById(placeId);
  if (!place) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Tempat tidak ditemukan.",
      404
    );
  }
  return place;
}

export async function getAdminPlaceStats() {
  const counts = await groupAdminPlaceStatusCounts();
  const byStatus = Object.fromEntries(
    counts.map((row) => [row.verificationStatus, row.count])
  );
  return {
    total: counts.reduce((sum, row) => sum + row.count, 0),
    byStatus,
  };
}
