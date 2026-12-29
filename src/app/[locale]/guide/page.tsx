import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  LogoutButton,
  SESSION_COOKIE,
  validateSessionToken,
} from "@/modules/auth";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = { title: "AI Guide — MalangCity" };

// Halaman ini membaca sesi (`cookies()`) di server, jadi tidak bisa masuk shell statis
// Cache Components. Opts out dari instant navigation: rute tetap blocking di server.
export const instant = false;

/** D2 FINAL: AI Guide hanya untuk akun yang SUDAH LOGIN (NFR-AI-13) — cek di server. */
export default async function GuidePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  // `await cookies()` kompatibel baik jika API-nya sync maupun async (Next 16).
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  const session = token ? await validateSessionToken(token) : null;
  if (!session) {
    redirect(`/${locale}/login?error=session_required`);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.pages.guideTitle}</h1>
      <p className="mt-4 text-base text-gray-800">{dict.pages.guideBody}</p>
      <LogoutButton
        locale={locale}
        label={locale === "en" ? "Sign out" : "Keluar"}
      />
    </main>
  );
}
