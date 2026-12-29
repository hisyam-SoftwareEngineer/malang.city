import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

function readText(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function listFilesRecursive(dir: string): string[] {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFilesRecursive(rel));
    else out.push(rel);
  }
  return out;
}

describe("[DEP/BUILD] Guard regresi dependency & build Vercel", () => {
  it("[DEP-01] @types/node kompatibel dengan peerOptional vitest (regresi commit 87605f0)", () => {
    const pkg = JSON.parse(readText("package.json")) as { devDependencies: Record<string, string> };
    const lock = JSON.parse(readText("package-lock.json")) as {
      packages: Record<string, { version?: string }>;
    };
    expect(pkg.devDependencies["@types/node"]).toBeDefined();
    expect(pkg.devDependencies["@types/node"]).not.toMatch(/\^20/);
    const major = Number((lock.packages["node_modules/@types/node"]?.version ?? "0").split(".")[0]);
    expect(major === 22 || major >= 24).toBe(true);
  });

  it("[BUILD-01] script build menjalankan prisma generate sebelum next build (regresi commit 21c3222)", () => {
    const pkg = JSON.parse(readText("package.json")) as { scripts: Record<string, string> };
    const build = pkg.scripts.build ?? "";
    expect(build.indexOf("prisma generate")).toBeGreaterThanOrEqual(0);
    expect(build.indexOf("next build")).toBeGreaterThan(build.indexOf("prisma generate"));
    expect(build).toContain("prisma7.config.ts");
  });

  it("[BUILD-02] [locale]/layout.tsx menonaktifkan validasi static-shell (regresi Cache Components)", () => {
    expect(readText("src/app/[locale]/layout.tsx")).toMatch(/export\s+const\s+instant\s*=\s*false/);
  });

  it("[BUILD-03] env.ts tidak memanggil envSchema.parse() di top-level (regresi commit b7d87e3 / f21ee77)", () => {
    const content = readText("src/shared/lib/env.ts");
    expect(content).not.toMatch(/export\s+const\s+env\s*=\s*envSchema\.parse\(/);
    expect(content).toContain("new Proxy(");
  });
});

describe("[DB/SEC/UI] Guard regresi migrasi, keamanan route & error boundary", () => {
  it("[DB-01] prisma/migrations/migration_lock.toml memakai provider postgresql", () => {
    expect(readText("prisma/migrations/migration_lock.toml")).toContain('provider = "postgresql"');
  });

  it("[DB-02] migrasi awal mencakup seluruh model pada prisma/schema/*.prisma", () => {
    const schemaFiles = listFilesRecursive("prisma/schema").filter((f) => f.endsWith(".prisma"));
    const models = schemaFiles.flatMap((file) =>
      [...readText(file).matchAll(/^model\s+([A-Za-z0-9_]+)\s+\{/gm)].map((m) => m[1])
    );
    expect(models.length).toBeGreaterThanOrEqual(27);
    const initSql = readText("prisma/migrations/20261229000000_init/migration.sql");
    for (const model of models) {
      expect(initSql, `Model ${model} tidak ada di migration.sql`).toContain(
        `CREATE TABLE "${model}"`
      );
    }
  });

  it("[DB-03] migrasi keamanan mengaktifkan RLS pada semua tabel & memasang CHECK AiChatSession", () => {
    const initSql = readText("prisma/migrations/20261229000000_init/migration.sql");
    const rlsSql = readText("prisma/migrations/20261229000001_rls_and_checks/migration.sql");
    const tables = [...initSql.matchAll(/CREATE TABLE "([^"]+)"/g)].map((m) => m[1]);
    expect(tables.length).toBeGreaterThan(0);
    for (const table of tables) {
      expect(rlsSql, `RLS belum diaktifkan pada tabel ${table}`).toContain(
        `ALTER TABLE "${table}" ENABLE ROW LEVEL SECURITY;`
      );
    }
    expect(rlsSql).not.toMatch(/FORCE ROW LEVEL SECURITY/i);
    expect(rlsSql).toContain('ADD CONSTRAINT "AiChatSession_owner_check"');
  });

  it("[SEC-01] seluruh API route dinamis memakai try/catch atau handleApiError", () => {
    const routes = listFilesRecursive("src/app/api").filter(
      (f) => f.endsWith("route.ts") && !f.includes("__tests__")
    );
    const pureStatic = new Set([
      path.join("src", "app", "api", "health", "route.ts"),
      path.join("src", "app", "api", "webhooks", "whatsapp", "route.ts"),
    ]);
    for (const route of routes) {
      if (pureStatic.has(route)) continue;
      const content = readText(route);
      expect(
        content.includes("try {") && (content.includes("handleApiError") || content.includes("catch (")),
        `Route ${route} belum memiliki penanganan error yang defensif`
      ).toBe(true);
    }
  });

  it("[UI-01] error boundaries Next.js 16 tersedia dengan prop retry", () => {
    for (const file of ["src/app/error.tsx", "src/app/global-error.tsx", "src/app/[locale]/error.tsx"]) {
      const content = readText(file);
      expect(content).toContain('"use client"');
      expect(content).toContain("retry");
    }
  });
});
