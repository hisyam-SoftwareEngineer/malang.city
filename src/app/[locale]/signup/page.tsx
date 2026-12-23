import type { Metadata } from "next";
import { SignupForm } from "@/modules/auth";
import { getDictionary } from "@/modules/core";
import { normalizeLocale } from "@/shared/types/common";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = { title: "Daftar — MalangCity" };

export default async function SignupPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{dict.auth.signUpTitle}</h1>
      <p className="mt-2 text-sm text-gray-700">
        {locale === "en"
          ? "Accounts activate only after you verify your email address via the link we send."
          : "Akun aktif hanya setelah Anda memverifikasi email melalui tautan yang kami kirim."}
      </p>
      <section className="mt-6">
        <SignupForm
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
      <nav className="mt-6 flex flex-col gap-2 text-blue-700 underline">
        <a href={`/${locale}/login`}>{dict.auth.haveAccount}</a>
        <a href={`/${locale}/privacy`}>{dict.auth.privacy}</a>
      </nav>
    </main>
  );
}
