import type { Metadata } from "next";
import Link from "next/link";
import { getAdminPlaceStats } from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

// Dasbor membaca DB dan sesi (gate ada di layout admin), jadi opts out dari
// shell statis Cache Components.
export const instant = false;

const VERIFICATION_STATUSES = ["UNVERIFIED", "PENDING", "VERIFIED", "EXPIRED"] as const;

/** Dasbor admin/kurator/editor: statistik status verifikasi tempat (US-02/US-11). */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.pages.adminTitle} — MalangCity` };
}

export default async function AdminPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);
  const stats = await getAdminPlaceStats();

  const statusLabels: Record<(typeof VERIFICATION_STATUSES)[number], string> = {
    UNVERIFIED: dict.adminPlaces.statusUnverified,
    PENDING: dict.adminPlaces.statusPending,
    VERIFIED: dict.adminPlaces.statusVerified,
    EXPIRED: dict.adminPlaces.statusExpired,
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">{dict.pages.adminTitle}</h1>
      <p role="status" className="mt-2 text-base text-gray-800">
        {dict.adminPlaces.totalLabel}: {stats.total}
      </p>
      <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VERIFICATION_STATUSES.map((status) => (
          <li key={status}>
            <Link
              href={`/${locale}/admin/places?status=${status}`}
              className="block rounded border border-gray-300 bg-white p-4 hover:bg-gray-100"
            >
              <span className="block text-sm font-medium text-gray-800">
                {statusLabels[status]}
              </span>
              <span className="mt-2 block text-2xl font-bold text-gray-900">
                {stats.byStatus[status] ?? 0}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
