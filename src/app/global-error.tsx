"use client";

export default function GlobalError({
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
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-white px-6 text-center text-gray-900">
        <main className="max-w-xl">
          <h1 className="text-2xl font-bold">Aplikasi mengalami gangguan</h1>
          <p className="mt-3 text-base text-gray-700">
            Maaf, terjadi kesalahan tak terduga. Silakan muat ulang halaman.
          </p>
          {digest ? (
            <p className="mt-2 text-xs text-gray-500">Ref: {digest}</p>
          ) : null}
          <button
            type="button"
            onClick={() => retry()}
            className="mt-6 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
          >
            Muat ulang
          </button>
        </main>
      </body>
    </html>
  );
}
