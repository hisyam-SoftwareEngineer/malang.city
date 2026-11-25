import { findPlaces } from "../repositories/place.repository";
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

