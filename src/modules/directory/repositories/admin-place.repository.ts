import { prisma } from "@/shared/lib/prisma";
import { DirectoryError, DIRECTORY_ERROR_CODES } from "../errors";
import type { AdminPlaceQueryInput } from "../schemas/admin-place-query.schema";
import type {
  PlaceInput,
  PlaceUpdateInput,
} from "../schemas/place-input.schema";
import type { VerificationInput } from "../schemas/verification-input.schema";

/**
 * MOD-02 Repository Layer (alur admin/kurator/editor): semua query Prisma
 * untuk CRUD Place + verifikasi (VerificationVisit, AuditLog append-only).
 * AuditLog hanya INSERT — tidak pernah update/delete (I-3/I-4).
 */

const PLACE_INCLUDE = {
  district: true,
  category: true,
  accessibility: true,
} as const;

async function requireDistrictId(slug: string): Promise<string> {
  const district = await prisma.district.findUnique({ where: { slug } });
  if (!district) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Kecamatan untuk slug tersebut tidak ditemukan.",
      404
    );
  }
  return district.id;
}

async function requireCategoryId(slug: string): Promise<string> {
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Kategori untuk slug tersebut tidak ditemukan.",
      404
    );
  }
  return category.id;
}

export async function searchAdminPlaces(input: AdminPlaceQueryInput) {
  const skip = (input.page - 1) * input.limit;

  const where = {
    isDummySeed: false, // US-36 extra safeguard
    ...(input.verificationStatus
      ? { verificationStatus: input.verificationStatus }
      : {}),
    ...(input.district ? { district: { slug: input.district } } : {}),
    ...(input.category ? { category: { slug: input.category } } : {}),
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
      include: PLACE_INCLUDE,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip,
      take: input.limit,
    }),
    prisma.place.count({ where }),
  ]);

  return { items, total };
}

export async function findAdminPlaceById(id: string) {
  return prisma.place.findUnique({
    where: { id },
    include: PLACE_INCLUDE,
  });
}

export async function createPlace(data: PlaceInput) {
  const existing = await prisma.place.findUnique({ where: { slug: data.slug } });
  if (existing) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.slugConflict,
      "Slug tempat sudah dipakai.",
      409
    );
  }

  const [districtId, categoryId] = await Promise.all([
    requireDistrictId(data.districtSlug),
    requireCategoryId(data.categorySlug),
  ]);

  return prisma.place.create({
    data: {
      slug: data.slug,
      name: data.name,
      descriptionId: data.descriptionId,
      descriptionEn: data.descriptionEn,
      address: data.address,
      latitude: data.latitude,
      longitude: data.longitude,
      isHalal: data.isHalal,
      hasParking: data.hasParking,
      district: { connect: { id: districtId } },
      category: { connect: { id: categoryId } },
      accessibility: data.accessibility
        ? { create: { ...data.accessibility } }
        : undefined,
    },
    include: PLACE_INCLUDE,
  });
}

function buildPlaceCorePatch(data: PlaceUpdateInput) {
  return {
    ...(data.slug !== undefined ? { slug: data.slug } : {}),
    ...(data.name !== undefined ? { name: data.name } : {}),
    ...(data.descriptionId !== undefined
      ? { descriptionId: data.descriptionId }
      : {}),
    ...(data.descriptionEn !== undefined
      ? { descriptionEn: data.descriptionEn }
      : {}),
    ...(data.address !== undefined ? { address: data.address } : {}),
  };
}

function buildPlaceAttributePatch(data: PlaceUpdateInput) {
  return {
    ...(data.latitude !== undefined ? { latitude: data.latitude } : {}),
    ...(data.longitude !== undefined ? { longitude: data.longitude } : {}),
    ...(data.isHalal !== undefined ? { isHalal: data.isHalal } : {}),
    ...(data.hasParking !== undefined ? { hasParking: data.hasParking } : {}),
    ...(data.accessibility
      ? {
          accessibility: {
            upsert: {
              create: { ...data.accessibility },
              update: { ...data.accessibility },
            },
          },
        }
      : {}),
  };
}

function buildPlaceRelationPatch(districtId: string | null, categoryId: string | null) {
  return {
    ...(districtId ? { district: { connect: { id: districtId } } } : {}),
    ...(categoryId ? { category: { connect: { id: categoryId } } } : {}),
  };
}

async function ensureSlugAvailable(currentSlug: string, nextSlug: string | undefined) {
  if (nextSlug === undefined || nextSlug === currentSlug) return;
  const conflict = await prisma.place.findUnique({ where: { slug: nextSlug } });
  if (conflict) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.slugConflict,
      "Slug tempat sudah dipakai.",
      409
    );
  }
}

export async function updatePlace(id: string, data: PlaceUpdateInput) {
  const place = await prisma.place.findUnique({
    where: { id },
    select: { id: true, slug: true },
  });
  if (!place) {
    throw new DirectoryError(
      DIRECTORY_ERROR_CODES.placeNotFound,
      "Tempat tidak ditemukan.",
      404
    );
  }

  await ensureSlugAvailable(place.slug, data.slug);

  const districtId = data.districtSlug
    ? await requireDistrictId(data.districtSlug)
    : null;
  const categoryId = data.categorySlug
    ? await requireCategoryId(data.categorySlug)
    : null;

  return prisma.place.update({
    where: { id },
    data: {
      ...buildPlaceCorePatch(data),
      ...buildPlaceAttributePatch(data),
      ...buildPlaceRelationPatch(districtId, categoryId),
    },
    include: PLACE_INCLUDE,
  });
}

export interface ApplyVerificationParams {
  placeId: string;
  actorId: string | null;
  input: VerificationInput;
  previousStatus: string;
}

/**
 * Satu transaksi: perbarui status Place (lastVerifiedAt saat VERIFIED),
 * buat VerificationVisit (biaya + effort OB-3), dan append AuditLog (US-11).
 * Semua operasi AuditLog adalah create — append-only (I-3/I-4).
 */
export async function applyVerification(params: ApplyVerificationParams) {
  return prisma.$transaction(async (tx) => {
    const place = await tx.place.update({
      where: { id: params.placeId },
      data: {
        verificationStatus: params.input.status,
        ...(params.input.status === "VERIFIED"
          ? { lastVerifiedAt: new Date() }
          : {}),
      },
      include: PLACE_INCLUDE,
    });

    await tx.verificationVisit.create({
      data: {
        placeId: params.placeId,
        method: params.input.method,
        verifiedById: params.actorId,
        cashCostIdr: params.input.cashCostIdr ?? null,
        ...(params.input.effortMinutes != null
          ? { effortMinutesJson: { total: params.input.effortMinutes } }
          : {}),
      },
    });

    await tx.auditLog.create({
      data: {
        entityType: "PLACE",
        entityId: params.placeId,
        action: "STATUS_CHANGED",
        oldStatus: params.previousStatus,
        newStatus: params.input.status,
        reason: params.input.reason ?? null,
        actorId: params.actorId,
      },
    });

    return place;
  });
}

export async function groupAdminPlaceStatusCounts() {
  const rows = await prisma.place.groupBy({
    by: ["verificationStatus"],
    where: { isDummySeed: false },
    _count: { _all: true },
  });
  return rows.map((row) => ({
    verificationStatus: row.verificationStatus,
    count: row._count._all,
  }));
}
