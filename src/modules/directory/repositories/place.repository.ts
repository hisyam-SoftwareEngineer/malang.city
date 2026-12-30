import { prisma } from "@/shared/lib/prisma";
import { publicVerificationFilter } from "../domain/place-visibility";
import type { PlaceQueryInput } from "../schemas/place-query.schema";

/**
 * MOD-02 Repository Layer: All Prisma queries for Place live here.
 * Never call prisma.place directly from App Router pages or other modules.
 */
export async function findPlaces(input: PlaceQueryInput) {
  const skip = (input.page - 1) * input.limit;

  const where = {
    isDummySeed: false, // US-36 extra safeguard
    ...publicVerificationFilter(input.verifiedOnly), // D4: EXPIRED never public
    ...(input.isHalal ? { isHalal: true } : {}),
    ...(input.hasParking ? { hasParking: true } : {}),
    ...(input.district ? { district: { slug: input.district } } : {}),
    ...(input.category ? { category: { slug: input.category } } : {}),
    ...(input.wheelchairAccessible
      ? { accessibility: { wheelchairAccessible: true } }
      : {}),
    ...(input.q
      ? {
          OR: [
            { name: { contains: input.q, mode: "insensitive" as const } },
            { descriptionId: { contains: input.q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.place.findMany({
      where,
      include: {
        district: true,
        category: true,
        accessibility: true,
      },
      orderBy: [{ verificationStatus: "asc" }, { updatedAt: "desc" }],
      skip,
      take: input.limit,
    }),
    prisma.place.count({ where }),
  ]);

  return { items, total };
}

/** Detail publik berdasarkan slug — hanya place VERIFIED (D4). */
export async function findPublicPlaceBySlug(slug: string) {
  return prisma.place.findFirst({
    where: {
      slug,
      isDummySeed: false, // US-36 extra safeguard
      ...publicVerificationFilter(true),
    },
    include: {
      district: true,
      category: true,
      accessibility: true,
    },
  });
}
