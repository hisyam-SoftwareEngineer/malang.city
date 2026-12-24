import type { Metadata } from "next";
import { normalizeLocale } from "@/shared/types/common";
import { getDictionary } from "@/modules/core";
import { ConsentScreen } from "./consent-screen";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = { title: "Persetujuan — MalangCity" };

export default async function ConsentPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <ConsentScreen
      locale={locale}
      labels={{
        title: dict.consent.title,
        privacySummary: dict.consent.privacySummary,
        ageDeclaration: dict.consent.ageDeclaration,
        accept: dict.consent.accept,
        decline: dict.consent.decline,
        required: dict.consent.required,
      }}
    />
  );
}
