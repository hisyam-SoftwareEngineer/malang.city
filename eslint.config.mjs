import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".email-outbox/**",
  ]),

  // ── Guardrail keamanan global ──────────────────────────────────────────────
  {
    rules: {
      "no-eval": "error",
      "no-new-func": "error",
    },
  },

  // ── Power-of-10 (docs/CODING-STANDARD.md) — aturan mutu struktur kode ────
  {
    rules: {
      // #1 konstruksi kontrol sederhana: tanpa label/with.
      "no-restricted-syntax": [
        "error",
        { selector: "LabeledStatement", message: "Power-of-10 #1: label dilarang." },
        { selector: "WithStatement", message: "Power-of-10 #1: with dilarang." },
      ],
      // #4 fungsi pendek: sasaran <=60 baris (warn), review wajib di atasnya.
      "max-lines-per-function": ["warn", { max: 60, skipBlankLines: true, skipComments: true }],
      // #5 kompleksitas siklomatik per fungsi < 10 → cap keras 10.
      complexity: ["error", 10],
      // #1/#5 kedalaman percabangan dibatasi.
      "max-depth": ["error", 4],
      // #7 scope data terkecil: tanpa var/reassign param; const bila memungkinkan.
      "prefer-const": "error",
      "no-var": "error",
      "no-param-reassign": "error",
      // antarmuka kecil: parameter eksplisit, tanpa positional berlebih.
      "max-params": ["error", 4],
    },
  },

  // ── Domain layer WAJIB murni (ARCHITECTURE golden rule #1; runbook §Struktur
  //    Modul). Larang import framework/ORM/React di src/modules/**/domain/**.
  {
    files: ["src/modules/**/domain/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "next",
                "next/*",
                "react",
                "react-dom",
                "react/*",
                "@prisma/*",
                "@/generated/**",
                "@/shared/lib/prisma",
                "@/shared/lib/env",
              ],
              message:
                "Domain layer must stay pure: no Next/React/Prisma/env imports (portability rule + SECURITY-RUNBOOK).",
            },
          ],
        },
      ],
    },
  },

  // ── Prisma hanya boleh disentuh repository/service modul (runbook; G-08).
  //    shared/lib/prisma.ts sendiri adalah pengecualian yang disengaja.
  {
    files: [
      "src/app/**/*.{ts,tsx}",
      "src/modules/**/domain/**/*.ts",
      "src/modules/**/schemas/**/*.ts",
      "src/modules/**/components/**/*.tsx",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/shared/lib/prisma", "@/generated/**", "@prisma/client"],
              message:
                "Prisma is only allowed inside src/modules/*/repositories|services (SECURITY-RUNBOOK golden rule).",
            },
          ],
        },
      ],
    },
  },

  // ── Larang console.* di kode modul & app (NFR-PRIV-11: tanpa log ad-hoc yang
  //    bisa bocorkan PII). Logging resmi = event audit_logs via repository.
  {
    files: ["src/modules/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    rules: {
      "no-console": "error",
    },
  },
]);

export default eslintConfig;
