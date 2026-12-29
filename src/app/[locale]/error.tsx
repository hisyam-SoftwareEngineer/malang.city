"use client";

export default function LocaleError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest =
    error instanceof Error && "digest" in error
      ? String((error as { digest?: unknown }).digest ?? "")
      : "";

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Halaman tidak dapat dimuat</h1>
      <p className="mt-3 text-base text-gray-700">
        Layanan sedang mengalami kendala sementara. / This page hit a temporary issue.
      </p>
      {digest ? (
        <p className="mt-2 text-xs text-gray-500">Ref: {digest}</p>
      ) : null}
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Coba lagi / Try again
      </button>
    </main>
  );
}
