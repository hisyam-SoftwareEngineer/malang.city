import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DIRECTORY_ERROR_CODES,
  DirectoryError,
  getPublicPlaceBySlug,
  type PlaceCardLabels,
} from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale, type SupportedLocale } from "@/shared/types/common";
/**
 * MOD-02 (US-02, US-18, D3, D4): Detail tempat publik via slug — hanya
 * VERIFIED yang bisa sampai ke sini (layanan melempar 404 untuk lainnya).
 * Membaca DB, jadi opts out dari shell statis Cache Components.
 */
export const instant = false;
interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}
type DetailPlace = Awaited<ReturnType<typeof getPublicPlaceBySlug>>;
function localizedText(
  idText: string | null | undefined,
  enText: string | null | undefined,
  locale: SupportedLocale
): string {
  if (locale === "en" && enText) return enText;
  return idText ?? "";
}
function formatVerifiedDate(value: Date, locale: SupportedLocale): string {
  return value.toLocaleDateString(locale === "en" ? "en-US" : "id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
function openingHoursLines(value: unknown): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  return Object.entries(value).map(([day, hours]) => `${day}: ${String(hours)}`);
}
function mapsUrlFor(place: DetailPlace): string | null {
  if (place.latitude == null || place.longitude == null) return null;
  return `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
}
function accessibilityNotesFor(
  place: DetailPlace,
  locale: SupportedLocale
): string | null {
  const profile = place.accessibility;
  if (!profile) return null;
  const notes = localizedText(profile.notesId, profile.notesEn, locale);
  return notes || null;
}
function infoBadges(place: DetailPlace, labels: PlaceCardLabels): string[] {
  const badges = [
    place.isHalal ? labels.halalLabel : null,
    place.hasParking ? labels.parkingLabel : null,
    place.accessibility?.wheelchairAccessible ? labels.wheelchairLabel : null,
  ];
  return badges.filter((badge): badge is string => badge !== null);
}
function PlaceBadges(props: {
  place: DetailPlace;
  locale: SupportedLocale;
  labels: PlaceCardLabels;
  verifiedBadge: string;
  lastVerifiedPrefix: string;
}) {
  const badges = infoBadges(props.place, props.labels);
  return (
    <>
      <ul className="mt-3 flex list-none flex-wrap gap-2">
        <li className="rounded bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-900">
          {props.verifiedBadge}
        </li>
        {badges.map((badge) => (
          <li key={badge} className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800">
            {badge}
          </li>
        ))}
      </ul>
      {props.place.lastVerifiedAt ? (
        <p className="mt-2 text-sm text-gray-700">
          {props.lastVerifiedPrefix}:{" "}
          {formatVerifiedDate(props.place.lastVerifiedAt, props.locale)}
        </p>
      ) : null}
    </>
  );
}
function PlaceDetailSections(props: {
  hoursTitle: string;
  hours: string[];
  accessibilityTitle: string;
  accessibilityNotes: string | null;
}) {
  return (
    <>
      {props.hours.length > 0 ? (
        <section className="mt-4">
          <h2 className="text-lg font-semibold text-gray-900">{props.hoursTitle}</h2>
          <ul className="mt-1 list-disc pl-5 text-base text-gray-800">
            {props.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {props.accessibilityNotes ? (
        <section className="mt-4">
          <h2 className="text-lg font-semibold text-gray-900">{props.accessibilityTitle}</h2>
          <p className="mt-1 text-base text-gray-800">{props.accessibilityNotes}</p>
        </section>
      ) : null}
    </>
  );
}
function PlaceMapsLink(props: { href: string; label: string }) {
  return (
    <a
      className="mt-6 inline-block rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800"
      href={props.href}
      target="_blank"
      rel="noreferrer"
    >
      {props.label}
    </a>
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.pages.placeDetailTitle} — MalangCity` };
}
export default async function PlaceDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);
  const place = await getPublicPlaceBySlug(slug).catch((error: unknown) => {
    if (error instanceof DirectoryError && error.code === DIRECTORY_ERROR_CODES.placeNotFound) {
      notFound();
    }
    throw error;
  });
  const description = localizedText(place.descriptionId, place.descriptionEn, locale);
  const categoryName = localizedText(place.category.nameId, place.category.nameEn, locale);
  const hours = openingHoursLines(place.openingHoursJson);
  const mapsUrl = mapsUrlFor(place);
  const accessibilityNotes = accessibilityNotesFor(place, locale);
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <a href={`/${locale}/places`} className="text-base text-blue-700 underline">
        {dict.directory.detailBack}
      </a>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">{place.name}</h1>
      <p className="mt-1 text-sm text-gray-600">
        {categoryName} · {place.district.name}
      </p>
      <PlaceBadges
        place={place}
        locale={locale}
        labels={dict.directory as PlaceCardLabels}
        verifiedBadge={dict.directory.verifiedBadge}
        lastVerifiedPrefix={dict.directory.lastVerifiedPrefix}
      />
      <p className="mt-4 text-base text-gray-800">{description}</p>
      <p className="mt-2 text-base text-gray-800">
        <span className="font-semibold">{dict.directory.addressLabel}:</span> {place.address}
      </p>
      <PlaceDetailSections
        hoursTitle={dict.directory.openingHoursTitle}
        hours={hours}
        accessibilityTitle={dict.directory.accessibilityTitle}
        accessibilityNotes={accessibilityNotes}
      />
      {mapsUrl ? (
        <PlaceMapsLink href={mapsUrl} label={dict.directory.mapsLink} />
      ) : null}
    </main>
  );
}
