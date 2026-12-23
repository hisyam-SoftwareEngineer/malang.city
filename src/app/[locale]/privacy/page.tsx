import type { Metadata } from "next";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = { title: "Kebijakan Privasi — MalangCity" };

export default async function PrivacyPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.pages.privacyTitle}</h1>
      <p className="mt-4 text-base text-gray-800">{dict.pages.privacyBody}</p>
    </main>
  );
}
