import type { NextRequest } from "next/server";
import { ZodError } from "zod";
import { searchDirectoryPlaces } from "@/modules/directory";
import { errorResponse, okResponse } from "@/shared/lib/api-response";

/**
 * Reference Route Handler for MOD-02 (Directory).
 * Notice how thin this file is: parse URL params -> delegate to module service -> return standard envelope.
 */
function boolParam(sp: URLSearchParams, key: string): boolean | undefined {
  const v = sp.get(key);
  return v === null ? undefined : v === "true";
}

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const result = await searchDirectoryPlaces({
      q: sp.get("q") ?? undefined,
      district: sp.get("district") ?? undefined,
      category: sp.get("category") ?? undefined,
      isHalal: boolParam(sp, "isHalal"),
      hasParking: boolParam(sp, "hasParking"),
      wheelchairAccessible: boolParam(sp, "wheelchairAccessible"),
      verifiedOnly: sp.get("verifiedOnly") === "true",
      page: sp.get("page") ? Number(sp.get("page")) : 1,
      limit: sp.get("limit") ? Number(sp.get("limit")) : 12,
    });

    return okResponse(result.items, { pagination: result.pagination });
  } catch (error) {
    if (error instanceof ZodError) {
      return errorResponse("VALIDATION_ERROR", "Invalid query parameters", 400, { details: error.flatten() });
    }
    return errorResponse("INTERNAL_ERROR", "Failed to query directory places", 500);
  }
}
