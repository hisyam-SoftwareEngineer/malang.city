import type { Metadata } from "next";
import {
  AdminPlaceForm,
  listPublicCategories,
  listPublicDistricts,
  type AdminPlaceFormLabels,
} from "@/modules/directory";
import { getDictionary } from "@/modules/core";
import { normalizeLocale, type SupportedLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

// Form create membaca DB untuk opsi kecamatan/kategori (gate sesi ada di layout
// admin), jadi opts out dari shell statis Cache Components.
export const instant = false;

function categoryLabel(
  nameId: string,
  nameEn: string | null | undefined,
  locale: SupportedLocale
): string {
  return locale === "en" ? nameEn ?? nameId : nameId;
}

/** Form tambah tempat baru untuk admin/kurator/editor. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const dict = getDictionary(normalizeLocale(rawLocale));
  return { title: `${dict.adminPlaces.createTitle} — MalangCity` };
}

export default async function AdminNewPlacePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  const [districts, categories] = await Promise.all([
    listPublicDistricts(),
    listPublicCategories(),
  ]);

  const labels: AdminPlaceFormLabels = {
    nameLabel: dict.adminPlaces.nameLabel,
    slugLabel: dict.adminPlaces.slugLabel,
    descriptionIdLabel: dict.adminPlaces.descriptionIdLabel,
    descriptionEnLabel: dict.adminPlaces.descriptionEnLabel,
    addressLabel: dict.adminPlaces.addressLabel,
    districtLabel: dict.adminPlaces.districtLabel,
    districtAll: dict.adminPlaces.districtAll,
    categoryLabel: dict.adminPlaces.categoryLabel,
    categoryAll: dict.adminPlaces.categoryAll,
    latitudeLabel: dict.adminPlaces.latitudeLabel,
    longitudeLabel: dict.adminPlaces.longitudeLabel,
    isHalalLabel: dict.adminPlaces.isHalalLabel,
    hasParkingLabel: dict.adminPlaces.hasParkingLabel,
    accessibilityTitle: dict.adminPlaces.accessibilityTitle,
    wheelchairLabel: dict.adminPlaces.wheelchairLabel,
    accessibleToiletLabel: dict.adminPlaces.accessibleToiletLabel,
    rampLabel: dict.adminPlaces.rampLabel,
    disabledParkingLabel: dict.adminPlaces.disabledParkingLabel,
    submitLabel: dict.adminPlaces.submitCreate,
    errorMessage: dict.adminPlaces.errorMessage,
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">{dict.adminPlaces.createTitle}</h1>
      <AdminPlaceForm
        locale={locale}
        districts={districts.map((district) => ({
          value: district.slug,
          label: district.name,
        }))}
        categories={categories.map((category) => ({
          value: category.slug,
          label: categoryLabel(category.nameId, category.nameEn, locale),
        }))}
        labels={labels}
      />
    </section>
  );
}
