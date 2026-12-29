import { NextResponse, type NextRequest } from "next/server";
import { verifyEmailToken } from "@/modules/auth";
import { logSafeRouteError } from "@/shared/lib/error-handler";
import { normalizeLocale } from "@/shared/types/common";

function resolveLoginBaseUrl(request: NextRequest, locale: string): URL {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const base = configured || request.nextUrl.origin;
  try {
    return new URL(`/${locale}/login`, base);
  } catch {
    return new URL(`/${locale}/login`, request.nextUrl.origin);
  }
}

/**
 * GET /api/v1/auth/verify-email?token=...&locale=id|en
 * Validasi token verifikasi, aktifkan akun, redirect ke layar login dengan status.
 * Token di query string: mitigasi TTL pendek + hapus setelah dipakai (spec AK-01d §6).
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const token = sp.get("token");
  const locale = normalizeLocale(sp.get("locale") ?? undefined);
  const target = resolveLoginBaseUrl(request, locale);

  try {
    const outcome = token ? await verifyEmailToken(token) : "token_invalid";
    if (outcome === "verified") {
      target.searchParams.set("verified", "1");
    } else {
      target.searchParams.set("error", outcome);
    }
  } catch (error) {
    logSafeRouteError("auth/verify-email", error);
    target.searchParams.set("error", "service_unavailable");
  }

  return NextResponse.redirect(target);
}
