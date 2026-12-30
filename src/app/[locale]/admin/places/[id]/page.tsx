import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { SESSION_COOKIE, validateSessionToken } from "@/modules/auth";
import {
  AdminPlaceForm,
  AdminVerificationForm,
  canChangeVerification,
  getAdminPlaceById,
  listPublicCategories,
  listPublicDistricts,
  type AdminPlaceFormLabels,
  type AdminPlaceFormOption,
  type AdminPlaceFormValues,
  type AdminVerificationFormLabels,
} from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale, type SupportedLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

// Halaman detail/edit membaca sesi (cek peran verifikasi) + DB, jadi opts out
// dari shell statis Cache Components.
export const instant = false;

type AdminPlace = Awaited<ReturnType<typeof getAdminPlaceById>>;
type Dictionary = ReturnType<typeof getDictionary>;

function categoryLabel(
  nameId: string,
  nameEn: string | null | undefined,
  locale: SupportedLocale
): string {
  return locale === "en" ? nameEn ?? nameId : nameId;
}

function buildAccessibilityInitial(
  accessibility: AdminPlace["accessibility"]
): Pick<
  AdminPlaceFormValues,
  "wheelchairAccessible" | "accessibleToilet" | "rampAvailable" | "disabledParking"
> {
  return {
    wheelchairAccessible: accessibility?.wheelchairAccessible ?? false,
    accessibleToilet: accessibility?.accessibleToilet ?? false,
    rampAvailable: accessibility?.rampAvailable ?? false,
    disabledParking: accessibility?.disabledParking ?? false,
  };
}

function buildPlaceFormInitial(place: AdminPlace): AdminPlaceFormValues {
  return {
    slug: place.slug,
    name: place.name,
    descriptionId: place.descriptionId,
    descriptionEn: place.descriptionEn ?? "",
    address: place.address,
    districtSlug: place.district.slug,
    categorySlug: place.category.slug,
    latitude: place.latitude != null ? String(place.latitude) : "",
    longitude: place.longitude != null ? String(place.longitude) : "",
    isHalal: place.isHalal,
    hasParking: place.hasParking,
    ...buildAccessibilityInitial(place.accessibility),
  };
}

function buildPlaceFormLabels(adminPlaces: Dictionary["adminPlaces"]): AdminPlaceFormLabels {
  return {
    nameLabel: adminPlaces.nameLabel,
    slugLabel: adminPlaces.slugLabel,
    descriptionIdLabel: adminPlaces.descriptionIdLabel,
    descriptionEnLabel: adminPlaces.descriptionEnLabel,
    addressLabel: adminPlaces.addressLabel,
    districtLabel: adminPlaces.districtLabel,
    districtAll: adminPlaces.districtAll,
    categoryLabel: adminPlaces.categoryLabel,
    categoryAll: adminPlaces.categoryAll,
    latitudeLabel: adminPlaces.latitudeLabel,
    longitudeLabel: adminPlaces.longitudeLabel,
    isHalalLabel: adminPlaces.isHalalLabel,
    hasParkingLabel: adminPlaces.hasParkingLabel,
    accessibilityTitle: adminPlaces.accessibilityTitle,
    wheelchairLabel: adminPlaces.wheelchairLabel,
    accessibleToiletLabel: adminPlaces.accessibleToiletLabel,
    rampLabel: adminPlaces.rampLabel,
    disabledParkingLabel: adminPlaces.disabledParkingLabel,
    submitLabel: adminPlaces.submitUpdate,
    errorMessage: adminPlaces.errorMessage,
  };
}

function buildVerificationLabels(
  adminPlaces: Dictionary["adminPlaces"]
): AdminVerificationFormLabels {
  return {
    statusLabel: adminPlaces.statusLabel,
    statusUnverified: adminPlaces.statusUnverified,
    statusPending: adminPlaces.statusPending,
    statusVerified: adminPlaces.statusVerified,
    statusExpired: adminPlaces.statusExpired,
    methodLabel: adminPlaces.methodLabel,
    methodOnSite: adminPlaces.methodOnSite,
    methodPhone: adminPlaces.methodPhone,
    methodOwnerSubmission: adminPlaces.methodOwnerSubmission,
    reasonLabel: adminPlaces.reasonLabel,
    effortMinutesLabel: adminPlaces.effortMinutesLabel,
    cashCostLabel: adminPlaces.cashCostLabel,
    submitLabel: adminPlaces.submitVerify,
    errorMessage: adminPlaces.errorMessage,
  };
}

/** Detail tempat untuk admin: form edit + form verifikasi (kurator/admin saja). */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.adminPlaces.editTitle} — MalangCity` };
}

function PlaceFormSection(props: {
  locale: string;
  place: AdminPlace;
  districts: AdminPlaceFormOption[];
  categories: AdminPlaceFormOption[];
  labels: AdminPlaceFormLabels;
}) {
  return (
    <AdminPlaceForm
      locale={props.locale}
      placeId={props.place.id}
      initial={buildPlaceFormInitial(props.place)}
      districts={props.districts}
      categories={props.categories}
      labels={props.labels}
    />
  );
}

function VerificationSection(props: {
  locale: string;
  place: AdminPlace;
  labels: AdminVerificationFormLabels;
}) {
  return (
    <AdminVerificationForm
      locale={props.locale}
      placeId={props.place.id}
      currentStatus={props.place.verificationStatus}
      labels={props.labels}
    />
  );
}

export default async function AdminPlaceDetailPage({ params }: PageProps) {
  const { locale: rawLocale, id } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  let place;
  try {
    place = await getAdminPlaceById(id);
  } catch {
    notFound();
  }

  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  const session = token ? await validateSessionToken(token) : null;
  // Deny-by-default di halaman, bukan hanya disembunyikan dari UI (US-02).
  const mayVerify = session !== null && canChangeVerification(session.role);

  const [districts, categories] = await Promise.all([
    listPublicDistricts(),
    listPublicCategories(),
  ]);

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">{place.name}</h1>
      <Link
        href={`/${locale}/admin/places`}
        className="mt-2 inline-block text-base text-blue-700 underline"
      >
        {dict.adminPlaces.backToList}
      </Link>

      <PlaceFormSection
        locale={locale}
        place={place}
        districts={districts.map((district) => ({
          value: district.slug,
          label: district.name,
        }))}
        categories={categories.map((category) => ({
          value: category.slug,
          label: categoryLabel(category.nameId, category.nameEn, locale),
        }))}
        labels={buildPlaceFormLabels(dict.adminPlaces)}
      />

      {mayVerify ? (
        <VerificationSection
          locale={locale}
          place={place}
          labels={buildVerificationLabels(dict.adminPlaces)}
        />
      ) : null}
    </section>
  );
}
