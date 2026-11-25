import type { SupportedLocale } from "@/shared/types/common";

export const dictionaries = {
  id: {
    brand: "MalangCity",
    tagline: "Direktori Wisata Terverifikasi, AI Guide Lokal & Pelaporan Kota Malang",
    nav: {
      explore: "Jelajah Tempat",
      aiGuide: "AI Guide",
      umkm: "Portal UMKM",
      lapor: "Lapor Kota",
      admin: "Moderasi",
    },
    a11y: {
      largeTextOn: "Mode Huruf Besar: Aktif",
      largeTextOff: "Mode Huruf Besar",
    },
  },
  en: {
    brand: "MalangCity",
    tagline: "Verified Tourism Directory, Local AI Guide & Civic Reporting for Malang",
    nav: {
      explore: "Explore Places",
      aiGuide: "AI Guide",
      umkm: "UMKM Portal",
      lapor: "City Reports",
      admin: "Moderation",
    },
    a11y: {
      largeTextOn: "Large Text Mode: On",
      largeTextOff: "Large Text Mode",
    },
  },
} as const;

export function getDictionary(locale: SupportedLocale) {
  return dictionaries[locale] ?? dictionaries.id;
}

