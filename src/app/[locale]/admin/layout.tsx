import type { ReactNode } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  LogoutButton,
  SESSION_COOKIE,
  validateSessionToken,
} from "@/modules/auth";
import { canViewAdminListings } from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

// Layout admin membaca sesi (`cookies()`) sehingga tidak bisa masuk shell statis
// Cache Components — seluruh rute di bawahnya blocking di server.
export const instant = false;

/**
 * AK-03 deny-by-default: gate sesi + peran staf (admin|kurator|editor) ada di
 * server, bukan hanya UI. Setiap halaman admin dilindungi gate layout ini.
 * Navigasi admin hanya ada di sini — header publik tidak punya tautan admin.
 */
export default async function AdminLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  const session = token ? await validateSessionToken(token) : null;
  if (!session) {
    redirect(`/${locale}/login?error=session_required`);
  }
  if (!canViewAdminListings(session.role)) {
    redirect(`/${locale}/login?error=forbidden`);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-300 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <h2 className="text-lg font-bold text-gray-900">{dict.pages.adminTitle}</h2>
          <nav aria-label={dict.pages.adminTitle} className="mt-2 flex flex-wrap gap-4">
            <Link href={`/${locale}/admin`} className="text-base text-blue-800 underline">
              {dict.adminPlaces.dashboardNav}
            </Link>
            <Link href={`/${locale}/admin/places`} className="text-base text-blue-800 underline">
              {dict.adminPlaces.listingsNav}
            </Link>
          </nav>
        </div>
      </section>
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
      <LogoutButton locale={locale} label={dict.adminPlaces.signOut} />
    </div>
  );
}
