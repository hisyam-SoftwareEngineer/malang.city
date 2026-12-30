import type { NextRequest } from "next/server";
import { searchDirectoryPlaces } from "@/modules/directory";
import { okResponse } from "@/shared/lib/api-response";
import { handleApiError } from "@/shared/lib/error-handler";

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
      verifiedOnly: sp.get("verifiedOnly") === "false" ? false : undefined,
      page: sp.get("page") ? Number(sp.get("page")) : 1,
      limit: sp.get("limit") ? Number(sp.get("limit")) : 12,
    });

    return okResponse(result.items, { pagination: result.pagination });
  } catch (error) {
    return handleApiError(error, "directory", "Failed to query directory places");
  }
}
