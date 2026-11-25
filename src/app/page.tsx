import Link from "next/link";

const MODULES = [
  { code: "MOD-01", name: "Core, Auth, i18n & A11y Shell", pic: "Arkan", path: "src/modules/core/" },
  { code: "MOD-02", name: "Tourism Directory & Accessibility", pic: "Hisyam", path: "src/modules/directory/" },
  { code: "MOD-03", name: "AI Guide, Grounded RAG & Translation", pic: "Alfara", path: "src/modules/ai-guide/" },
  { code: "MOD-04", name: "Quota, Travel Pass & Cost Guard", pic: "Fathir", path: "src/modules/monetization/" },
  { code: "MOD-05", name: "UMKM Claim, Portal & Analytics", pic: "Fagar", path: "src/modules/umkm/" },
  { code: "MOD-06", name: "Civic Reporting & Ruang (Parallel)", pic: "Dava", path: "src/modules/reporting/" },
  { code: "MOD-07", name: "Moderation, Sensitive Routing & Audit", pic: "Alfath", path: "src/modules/moderation/" },
  { code: "MOD-08", name: "WhatsApp Bot, Analytics & Open Data", pic: "TBD (#8)", path: "src/modules/integrations/" },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 font-sans">
      <header className="mb-10 border-b border-zinc-200 pb-6">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
          Next.js 16 Modular Monolith + Prisma 7 Multi-Schema
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">
          MalangCity — Project Starter
        </h1>
        <p className="mt-2 text-zinc-600">
          Clean modular foundation for 8 parallel developers. Tourism &amp; AI Guide are decoupled
          from Civic Reporting (US-28), with built-in Prevent-from-Failure guardrails (US-32 to US-42).
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link
            href="/api/health"
            className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700"
          >
            Check /api/health
          </Link>
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-zinc-900">
          8 Domain Modules &amp; Team Ownership
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {MODULES.map((mod) => (
            <div
              key={mod.code}
              className="rounded-xl border border-zinc-200 bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-700">{mod.code}</span>
                <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
                  PIC: {mod.pic}
                </span>
              </div>
              <h3 className="mt-1 font-semibold text-zinc-900">{mod.name}</h3>
              <code className="mt-2 block text-xs text-zinc-500">{mod.path}</code>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
