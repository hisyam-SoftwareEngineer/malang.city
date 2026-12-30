import type { Metadata } from "next";
import {
  PlaceCard,
  PlaceFilterForm,
  listPublicCategories,
  listPublicDistricts,
  searchDirectoryPlaces,
  type PlaceCardLabels,
  type PlaceFilterLabels,
  type PlaceFilterValues,
} from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale, type SupportedLocale } from "@/shared/types/common";
/**
 * MOD-02 (US-01, US-03): Direktori tempat publik — tanpa login.
 * Membaca searchParams + DB, jadi opts out dari shell statis Cache Components.
 */
export const instant = false;
interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}
type SearchParamsRecord = Record<string, string | string[] | undefined>;
type PlacesResult = Awaited<ReturnType<typeof searchDirectoryPlaces>>;
function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
function boolParam(value: string | string[] | undefined): boolean | undefined {
  return firstParam(value) === "true" ? true : undefined;
}
function safePage(value: string | string[] | undefined): number {
  const parsed = Number(firstParam(value) ?? 1);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}
function textOrEmpty(value: string | undefined): string {
  return value ?? "";
}
function flagText(on: boolean): string | undefined {
  return on ? "true" : undefined;
}
function buildFilters(sp: SearchParamsRecord): {
  query: Parameters<typeof searchDirectoryPlaces>[0];
  values: PlaceFilterValues;
  hrefFilters: Record<string, string | undefined>;
} {
  const q = firstParam(sp.q);
  const district = firstParam(sp.district);
  const category = firstParam(sp.category);
  const isHalalOn = boolParam(sp.isHalal) === true;
  const hasParkingOn = boolParam(sp.hasParking) === true;
  const wheelchairOn = boolParam(sp.wheelchairAccessible) === true;
  return {
    query: {
      q,
      district,
      category,
      isHalal: isHalalOn ? true : undefined,
      hasParking: hasParkingOn ? true : undefined,
      wheelchairAccessible: wheelchairOn ? true : undefined,
      page: safePage(sp.page),
    },
    values: {
      q: textOrEmpty(q),
      district: textOrEmpty(district),
      category: textOrEmpty(category),
      isHalal: isHalalOn,
      hasParking: hasParkingOn,
      wheelchairAccessible: wheelchairOn,
    },
    hrefFilters: {
      q,
      district,
      category,
      isHalal: flagText(isHalalOn),
      hasParking: flagText(hasParkingOn),
      wheelchairAccessible: flagText(wheelchairOn),
    },
  };
}
function placesHref(
  locale: string,
  filters: Record<string, string | undefined>,
  page: number
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  params.set("page", String(page));
  return `/${locale}/places?${params.toString()}`;
}
function categoryLabel(
  nameId: string,
  nameEn: string | null | undefined,
  locale: SupportedLocale
): string {
  return locale === "en" ? nameEn ?? nameId : nameId;
}
function PlacesResults(props: {
  locale: SupportedLocale;
  labels: PlaceCardLabels;
  emptyState: string;
  items: PlacesResult["items"];
}) {
  if (props.items.length === 0) {
    return <p className="mt-6 text-base text-gray-800">{props.emptyState}</p>;
  }
  return (
    <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {props.items.map((place) => (
        <li key={place.id}>
          <PlaceCard locale={props.locale} place={place} labels={props.labels} />
        </li>
      ))}
    </ul>
  );
}
function PlacesPagination(props: {
  locale: string;
  filters: Record<string, string | undefined>;
  page: number;
  totalPages: number;
  navLabel: string;
}) {
  if (props.totalPages <= 1) return null;
  const pages = Array.from({ length: props.totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label={props.navLabel} className="mt-8 flex flex-wrap gap-3">
      {pages.map((pageNumber) => {
        const current = pageNumber === props.page;
        return (
          <a
            key={pageNumber}
            href={placesHref(props.locale, props.filters, pageNumber)}
            aria-current={current ? "page" : undefined}
            className={
              current
                ? "rounded bg-blue-700 px-3 py-1 text-sm font-semibold text-white"
                : "rounded border border-gray-400 px-3 py-1 text-sm text-blue-800"
            }
          >
            {pageNumber}
          </a>
        );
      })}
    </nav>
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.pages.placesTitle} — MalangCity` };
}
export default async function PlacesPage({ params, searchParams }: PageProps) {
  const { locale: rawLocale } = await params;
  const sp = await searchParams;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);
  const filters = buildFilters(sp);
  const [result, districts, categories] = await Promise.all([
    searchDirectoryPlaces(filters.query),
    listPublicDistricts(),
    listPublicCategories(),
  ]);
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.directory.placesTitle}</h1>
      <PlaceFilterForm
        locale={locale}
        labels={dict.directory as PlaceFilterLabels}
        values={filters.values}
        districts={districts.map((district) => ({
          value: district.slug,
          label: district.name,
        }))}
        categories={categories.map((category) => ({
          value: category.slug,
          label: categoryLabel(category.nameId, category.nameEn, locale),
        }))}
      />
      <p role="status" className="mt-4 text-base text-gray-800">
        {dict.directory.resultCountPrefix}: {result.pagination.total}
      </p>
      <PlacesResults
        locale={locale}
        labels={dict.directory as PlaceCardLabels}
        emptyState={dict.directory.emptyState}
        items={result.items}
      />
      <PlacesPagination
        locale={locale}
        filters={filters.hrefFilters}
        page={result.pagination.page}
        totalPages={result.pagination.totalPages}
        navLabel={dict.directory.placesTitle}
      />
    </main>
  );
}
