import type { Metadata } from "next";
import { ForgotForm } from "@/modules/auth";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = { title: "Lupa Password — MalangCity" };

export default async function ForgotPasswordPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.auth.requestResetTitle}</h1>
      <section className="mt-6">
        <ForgotForm
          locale={locale}
          onDone={dict.auth.genericSent}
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
      <nav className="mt-6">
        <a href={`/${locale}/login`} className="text-blue-700 underline">
          {dict.auth.backToLogin}
        </a>
      </nav>
    </main>
  );
}
