import path from "node:path";
import { defineConfig } from "vitest/config";

/**
 * Test runner config — NFR-DEV-01 (fixture emas portabel) + NFR-DEV-02 (regresi otomatis).
 * Domain tests only (murni, tanpa Next/Prisma) + infra ringan (argon2, outbox mock).
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
  },
});
