import type { Metadata } from "next";
import { ResetForm } from "@/modules/auth";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}

export const metadata: Metadata = { title: "Password Baru — MalangCity" };

export default async function ResetPasswordPage({ params, searchParams }: PageProps) {
  const { locale: rawLocale } = await params;
  const { token } = await searchParams;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.auth.resetTitle}</h1>
      <section className="mt-6">
        {token ? (
          <ResetForm
            locale={locale}
            token={token}
            onDone={dict.auth.passwordChanged}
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
        ) : (
          <p role="alert" className="text-base text-red-700">
            {dict.auth.errorBanner}reset_token_invalid
          </p>
        )}
      </section>
      <nav className="mt-6">
        <a href={`/${locale}/login`} className="text-blue-700 underline">
          {dict.auth.backToLogin}
        </a>
      </nav>
    </main>
  );
}
