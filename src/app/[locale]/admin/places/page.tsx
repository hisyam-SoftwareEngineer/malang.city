import type { Metadata } from "next";
import Link from "next/link";
import { adminSearchPlaces } from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale, type SupportedLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

// Halaman membaca searchParams + DB (gate sesi ada di layout admin), jadi
// opts out dari shell statis Cache Components.
export const instant = false;

const VERIFICATION_STATUSES = ["UNVERIFIED", "PENDING", "VERIFIED", "EXPIRED"] as const;
type VerificationStatusFilter = (typeof VERIFICATION_STATUSES)[number];

type AdminPlacesResult = Awaited<ReturnType<typeof adminSearchPlaces>>;
type AdminPlaceItem = AdminPlacesResult["items"][number];

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function statusParam(value: string | string[] | undefined): VerificationStatusFilter | undefined {
  const raw = firstParam(value);
  return VERIFICATION_STATUSES.includes(raw as VerificationStatusFilter)
    ? (raw as VerificationStatusFilter)
    : undefined;
}

function safePage(value: string | string[] | undefined): number {
  const parsed = Number(firstParam(value) ?? 1);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function statusLabelKeys(dict: ReturnType<typeof getDictionary>) {
  const labels: Record<VerificationStatusFilter, string> = {
    UNVERIFIED: dict.adminPlaces.statusUnverified,
    PENDING: dict.adminPlaces.statusPending,
    VERIFIED: dict.adminPlaces.statusVerified,
    EXPIRED: dict.adminPlaces.statusExpired,
  };
  return labels;
}

function categoryLabel(
  nameId: string,
  nameEn: string | null | undefined,
  locale: SupportedLocale
): string {
  return locale === "en" ? nameEn ?? nameId : nameId;
}

/** Daftar tempat untuk admin/kurator/editor — SEMUA status terlihat (D4). */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.adminPlaces.listTitle} — MalangCity` };
}

function AdminPlacesFilterForm(props: {
  locale: string;
  q: string;
  status: VerificationStatusFilter | undefined;
  statusLabels: Record<VerificationStatusFilter, string>;
  labels: ReturnType<typeof getDictionary>["adminPlaces"];
}) {
  const { labels } = props;
  return (
    <form
      method="get"
      action={`/${props.locale}/admin/places`}
      className="mt-6 rounded border border-gray-300 bg-white p-4"
    >
      <label htmlFor="admin-place-q" className="block text-sm font-medium text-gray-800">
        {labels.searchLabel}
      </label>
      <input
        id="admin-place-q"
        name="q"
        type="search"
        defaultValue={props.q}
        placeholder={labels.searchPlaceholder}
        className="mt-1 block w-full rounded border border-gray-400 bg-white px-3 py-2 text-base text-gray-900"
      />
      <label htmlFor="admin-place-status" className="mt-2 block text-sm font-medium text-gray-800">
        {labels.statusLabel}
      </label>
      <select
        id="admin-place-status"
        name="status"
        defaultValue={props.status ?? ""}
        className="mt-1 block w-full rounded border border-gray-400 bg-white px-3 py-2 text-base text-gray-900"
      >
        <option value="">{labels.statusAll}</option>
        {VERIFICATION_STATUSES.map((value) => (
          <option key={value} value={value}>
            {props.statusLabels[value]}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="mt-4 rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800"
      >
        {labels.applyButton}
      </button>
    </form>
  );
}

function AdminPlacesList(props: {
  locale: string;
  items: AdminPlaceItem[];
  statusLabels: Record<VerificationStatusFilter, string>;
  emptyState: string;
  updatedAtLabel: string;
  dateFormatter: Intl.DateTimeFormat;
}) {
  if (props.items.length === 0) {
    return <p className="mt-6 text-base text-gray-800">{props.emptyState}</p>;
  }
  return (
    <ul className="mt-6 list-none space-y-3">
      {props.items.map((place) => (
        <li key={place.id} className="rounded border border-gray-300 bg-white p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Link
              href={`/${props.locale}/admin/places/${place.id}`}
              className="text-lg font-semibold text-blue-800 underline"
            >
              {place.name}
            </Link>
            <span className="rounded bg-gray-100 px-2 py-1 text-sm font-semibold text-gray-900">
              {props.statusLabels[place.verificationStatus]}
            </span>
          </div>
          <p className="mt-1 text-base text-gray-800">
            {categoryLabel(place.category.nameId, place.category.nameEn, props.locale as SupportedLocale)} ·{" "}
            {place.district.name}
          </p>
          <p className="mt-1 text-sm text-gray-700">
            {props.updatedAtLabel}: {props.dateFormatter.format(place.updatedAt)}
          </p>
        </li>
      ))}
    </ul>
  );
}

function AdminPlacesPagination(props: {
  locale: string;
  q: string | undefined;
  status: VerificationStatusFilter | undefined;
  page: number;
  totalPages: number;
  navLabel: string;
}) {
  if (props.totalPages <= 1) return null;
  const pages = Array.from({ length: props.totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label={props.navLabel} className="mt-8 flex flex-wrap gap-3">
      {pages.map((pageNumber) => {
        const search = new URLSearchParams();
        if (props.q) search.set("q", props.q);
        if (props.status) search.set("status", props.status);
        search.set("page", String(pageNumber));
        const current = pageNumber === props.page;
        return (
          <Link
            key={pageNumber}
            href={`/${props.locale}/admin/places?${search.toString()}`}
            aria-current={current ? "page" : undefined}
            className={
              current
                ? "rounded bg-blue-700 px-3 py-1 text-sm font-semibold text-white"
                : "rounded border border-gray-400 px-3 py-1 text-sm text-blue-800"
            }
          >
            {pageNumber}
          </Link>
        );
      })}
    </nav>
  );
}

export default async function AdminPlacesPage({ params, searchParams }: PageProps) {
  const { locale: rawLocale } = await params;
  const sp = await searchParams;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  const q = firstParam(sp.q);
  const status = statusParam(sp.status);
  const result = await adminSearchPlaces({
    q,
    verificationStatus: status,
    page: safePage(sp.page),
  });

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">{dict.adminPlaces.listTitle}</h1>
        <Link
          href={`/${locale}/admin/places/new`}
          className="rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800"
        >
          {dict.adminPlaces.createTitle}
        </Link>
      </div>

      <AdminPlacesFilterForm
        locale={locale}
        q={q ?? ""}
        status={status}
        statusLabels={statusLabelKeys(dict)}
        labels={dict.adminPlaces}
      />

      <AdminPlacesList
        locale={locale}
        items={result.items}
        statusLabels={statusLabelKeys(dict)}
        emptyState={dict.adminPlaces.emptyState}
        updatedAtLabel={dict.adminPlaces.updatedAtLabel}
        dateFormatter={new Intl.DateTimeFormat(locale, { dateStyle: "medium" })}
      />

      <AdminPlacesPagination
        locale={locale}
        q={q}
        status={status}
        page={result.pagination.page}
        totalPages={result.pagination.totalPages}
        navLabel={dict.adminPlaces.listTitle}
      />
    </section>
  );
}
