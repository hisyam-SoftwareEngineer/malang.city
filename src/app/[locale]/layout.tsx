import type { ReactNode } from "react";
import Link from "next/link";
import { A11yProvider, getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";
// Semua halaman di bawah [locale] membaca `params` (dan beberapa membaca sesi
// `cookies()`) sebelum merender, jadi shell statis Cache Components tidak bisa
// diprarender. Opts out dari validasi instant/static-shell untuk rute ini.
export const instant = false;
/**
 * Shell locale publik: header navigasi statis TANPA tautan admin (pemisahan
 * flow user biasa vs staf) dan tanpa pembacaan cookies() — header tidak
 * memblokir rendering.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);
  return (
    <A11yProvider>
      <header className="border-b border-gray-200 bg-white">
        <nav aria-label={dict.brand} className="mx-auto flex max-w-5xl flex-wrap gap-4 px-4 py-3">
          <Link href={`/${locale}/places`} className="text-base font-semibold text-blue-800 underline">
            {dict.nav.explore}
          </Link>
          <Link href={`/${locale}/guide`} className="text-base text-blue-800 underline">
            {dict.nav.aiGuide}
          </Link>
          <Link href={`/${locale}/login`} className="text-base text-blue-800 underline">
            {dict.auth.signInTitle}
          </Link>
          <Link href={`/${locale}/privacy`} className="text-base text-blue-800 underline">
            {dict.auth.privacy}
          </Link>
        </nav>
      </header>
      {children}
    </A11yProvider>
  );
}
