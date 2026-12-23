import { NextResponse, type NextRequest } from "next/server";
import { verifyEmailToken } from "@/modules/auth";
import { normalizeLocale } from "@/shared/types/common";

/**
 * GET /api/v1/auth/verify-email?token=...&locale=id|en
 * Validasi token verifikasi, aktifkan akun, redirect ke layar login dengan status.
 * Token di query string: mitigasi TTL pendek + hapus setelah dipakai (spec AK-01d §6).
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const token = sp.get("token");
  const locale = normalizeLocale(sp.get("locale") ?? undefined);

  let outcome: Awaited<ReturnType<typeof verifyEmailToken>> = "token_invalid";
  if (token) {
    outcome = await verifyEmailToken(token);
  }

  const base = `${process.env.NEXT_PUBLIC_APP_URL ?? request.nextUrl.origin}/${locale}/login`;
  const target =
    outcome === "verified"
      ? `${base}?verified=1`
      : `${base}?error=${outcome}`;

  return NextResponse.redirect(new URL(target));
}
