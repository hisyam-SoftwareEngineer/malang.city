"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import type { SupportedLocale } from "@/shared/types/common";

export interface ConsentLabels {
  title: string;
  privacySummary: string;
  ageDeclaration: string;
  accept: string;
  decline: string;
  required: string;
}

interface Props {
  locale: SupportedLocale;
  labels: ConsentLabels;
}

async function postConsent(): Promise<boolean> {
  const res = await fetch("/api/v1/auth/consent", { method: "POST" });
  const body = (await res.json()) as { ok?: boolean };
  return body.ok === true;
}

function useConsentSubmit(locale: SupportedLocale) {
  const router = useRouter();
  const [ageChecked, setAgeChecked] = useState(false);
  const [showError, setShowError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleAccept() {
    if (!ageChecked) { setShowError(true); return; }
    setSubmitting(true);
    const ok = await postConsent();
    setSubmitting(false);
    if (ok) router.push(`/${locale}/guide`);
  }

  function handleDecline() { router.push(`/${locale}/`); }

  function handleCheckChange(e: ChangeEvent<HTMLInputElement>) {
    setAgeChecked(e.target.checked);
    if (e.target.checked) setShowError(false);
  }

  return { ageChecked, showError, submitting, handleAccept, handleDecline, handleCheckChange };
}

export function ConsentScreen({ locale, labels }: Props) {
  const { ageChecked, showError, submitting, handleAccept, handleDecline, handleCheckChange } =
    useConsentSubmit(locale);

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">{labels.title}</h1>
      <p className="mt-4 text-gray-700">{labels.privacySummary}</p>
      <div className="mt-6 flex items-start gap-3">
        <input
          id="age-declaration"
          type="checkbox"
          checked={ageChecked}
          onChange={handleCheckChange}
          className="mt-1 h-4 w-4 cursor-pointer rounded border-gray-300"
          aria-describedby={showError ? "age-error" : undefined}
        />
        <label htmlFor="age-declaration" className="cursor-pointer text-gray-800">
          {labels.ageDeclaration}
        </label>
      </div>
      {showError ? (
        <p
          id="age-error"
          role="alert"
          className="mt-2 rounded border border-red-600 bg-red-50 px-3 py-2 text-red-900"
        >
          {labels.required}
        </p>
      ) : null}
      <div className="mt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleAccept}
          disabled={submitting}
          className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? "…" : labels.accept}
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
        >
          {labels.decline}
        </button>
      </div>
    </main>
  );
}
