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

export const metadata: Metadata = { title: "Panel Admin — MalangCity" };

// Halaman ini membaca sesi (`cookies()`) di server, jadi tidak bisa masuk shell statis
// Cache Components. Opts out dari instant navigation: rute tetap blocking di server.
export const instant = false;

/** AK-03: deny-by-default — cek sesi + peran staf di server, bukan hanya UI. */
export default async function AdminPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  const session = token ? await validateSessionToken(token) : null;
  if (!session) {
    redirect(`/${locale}/login?error=session_required`);
  }
  const staff = session.role === "admin" || session.role === "kurator" || session.role === "editor";
  if (!staff) {
    redirect(`/${locale}/login?error=forbidden`);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.pages.adminTitle}</h1>
      <p className="mt-4 text-base text-gray-800">{dict.pages.adminBody}</p>
      <LogoutButton
        locale={locale}
        label={locale === "en" ? "Sign out" : "Keluar"}
      />
    </main>
  );
}
