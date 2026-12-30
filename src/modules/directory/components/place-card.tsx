import Link from "next/link";
import type { SupportedLocale } from "@/shared/types/common";
/**
 * MOD-02 (US-01, US-02): Kartu tempat publik — server component.
 * Menampilkan nama, label kategori/kecamatan, badge halal/parkir/kursi roda,
 * indikator terverifikasi, dan tautan ke halaman detail per slug.
 */
export interface PlaceCardData {
  slug: string;
  name: string;
  isHalal: boolean;
  hasParking: boolean;
  district: { name: string };
  category: { nameId: string; nameEn?: string | null };
  accessibility?: { wheelchairAccessible: boolean } | null;
}
export interface PlaceCardLabels {
  verifiedBadge: string;
  halalLabel: string;
  parkingLabel: string;
  wheelchairLabel: string;
}
function Badge(props: { text: string; tone: "verified" | "info" }) {
  const tone =
    props.tone === "verified"
      ? "bg-green-100 text-green-900"
      : "bg-gray-100 text-gray-800";
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${tone}`}>{props.text}</span>;
}
export function PlaceCard(props: {
  locale: SupportedLocale;
  place: PlaceCardData;
  labels: PlaceCardLabels;
}) {
  const { place, labels, locale } = props;
  const categoryLabel =
    locale === "en" ? place.category.nameEn ?? place.category.nameId : place.category.nameId;
  const badges = [
    { text: labels.verifiedBadge, tone: "verified" as const },
    place.isHalal ? { text: labels.halalLabel, tone: "info" as const } : null,
    place.hasParking ? { text: labels.parkingLabel, tone: "info" as const } : null,
    place.accessibility?.wheelchairAccessible
      ? { text: labels.wheelchairLabel, tone: "info" as const }
      : null,
  ].filter((badge): badge is { text: string; tone: "verified" | "info" } => badge !== null);
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
      <h2 className="text-lg font-semibold text-gray-900">
        <Link href={`/${locale}/places/${place.slug}`} className="text-blue-800 underline">
          {place.name}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-gray-600">
        {categoryLabel} · {place.district.name}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <Badge key={badge.text} text={badge.text} tone={badge.tone} />
        ))}
      </div>
    </article>
  );
}
