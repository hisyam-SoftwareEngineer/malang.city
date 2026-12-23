import type { Metadata } from "next";
import { LoginForm } from "@/modules/auth";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ verified?: string; error?: string }>;
}

export const metadata: Metadata = { title: "Masuk — MalangCity" };

export default async function LoginPage({ params, searchParams }: PageProps) {
  const { locale: rawLocale } = await params;
  const { verified, error } = await searchParams;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.auth.signInTitle}</h1>

      {verified === "1" ? (
        <p role="status" className="mt-4 rounded border border-green-600 bg-green-50 px-3 py-2 text-green-900">
          {dict.auth.verifiedBanner}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-4 rounded border border-red-600 bg-red-50 px-3 py-2 text-red-900">
          {dict.auth.errorBanner}
          {error}
        </p>
      ) : null}

      <section className="mt-6">
        <LoginForm
          locale={locale}
          labels={{
            emailLabel: dict.auth.emailLabel,
            passwordLabel: dict.auth.passwordLabel,
            newPasswordLabel: dict.auth.newPasswordLabel,
            signInButton: dict.auth.signInButton,
            signUpButton: dict.auth.signUpButton,
            requestResetButton: dict.auth.requestResetButton,
            resetButton: dict.auth.resetButton,
            sending: dict.auth.sending,
            emailRequired: dict.auth.emailRequired,
            passwordRequired: dict.auth.passwordRequired,
          }}
        />
      </section>

      <nav className="mt-6 flex flex-col gap-2 text-blue-700 underline">
        <a href={`/${locale}/signup`}>{dict.auth.needAccount}</a>
        <a href={`/${locale}/forgot-password`}>{dict.auth.forgotLink}</a>
        <a href={`/${locale}/privacy`}>{dict.auth.privacy}</a>
      </nav>
    </main>
  );
}
