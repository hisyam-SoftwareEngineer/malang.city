import { DirectoryError, DIRECTORY_ERROR_CODES } from "../errors";
import {
  findPlaces,
  findPublicPlaceBySlug,
} from "../repositories/place.repository";
import {
  listCategories,
  listDistricts,
} from "../repositories/reference.repository";
import { placeQuerySchema, type PlaceQueryInput } from "../schemas/place-query.schema";

/**
 * MOD-02 Service Layer: Business rules & orchestration for Directory.
 */
export async function searchDirectoryPlaces(rawInput: Partial<PlaceQueryInput>) {
  const parsed = placeQuerySchema.parse(rawInput);
  const { items, total } = await findPlaces(parsed);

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

/** Detail publik via slug — 404 bila tidak ada place VERIFIED untuk slug tsb (D4). */
export async function getPublicPlaceBySlug(slug: string) {
  const place = await findPublicPlaceBySlug(slug);
  if (!place) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Tempat tidak ditemukan.",
      404
    );
  }
  return place;
}

export async function listPublicDistricts() {
  return listDistricts();
}

export async function listPublicCategories() {
  return listCategories();
}
