import { prisma } from "@/shared/lib/prisma";

/**
 * MOD-02 Repository Layer: reference lists (District/Category) untuk filter publik.
 */
export async function listDistricts() {
  return prisma.district.findMany({ orderBy: { slug: "asc" } });
}

export async function listCategories() {
  return prisma.category.findMany({ orderBy: { slug: "asc" } });
}
