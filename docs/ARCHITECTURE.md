# MalangCity — Modular Monolith Architecture Guide

## 1. Why Modular Monolith?
With **8 developers** building MVP features in parallel — and **US-28** requiring Civic Reporting to evolve independently from Tourism & AI Guide — this repository uses a **Next.js 16 Modular Monolith** paired with **Prisma 7 Multi-File Schemas**.

## 2. Golden Rules (Prevent Merge Conflicts & Spaghetti Code)
1. **Own your module folder:** Each developer works inside `src/modules/<module>/` using the standard 4-layer layout:
   - `schemas/` — Zod input/output validation
   - `repositories/` — Prisma database queries (only place allowed to call `prisma.<model>`)
   - `services/` — Business logic & guardrails
   - `components/` — Module-specific React components
   - `index.ts` — Public API barrel for cross-module calls
2. **No deep cross-module imports:** Always import from `@/modules/<module>`, never `@/modules/<module>/repositories/...`.
3. **Thin App Router (`src/app/`):** Pages and `/api/*` Route Handlers only parse params/session and call a module service.
4. **Multi-file Prisma 7 Schemas (`prisma/schema/*.prisma`):** Edit only your module's `.prisma` file. Run `npm run db:generate` after schema edits.
5. **Respect Prevent-from-Failure Guardrails (`US-32`–`US-42`):**
   - `US-32`: AI Guide must cite `VERIFIED` places only and fall back to "tidak tahu".
   - `US-36`: `prisma/seed.ts` refuses to run in `NODE_ENV=production`.
   - `US-37`: Sensitive civic reports (violence/harassment) are never published publicly.
   - `US-39`: Paid UMKM tenants can never delete negative reviews/reports.

## 3. Reference Pattern
See `src/modules/directory/` (`MOD-02`) and `src/app/api/directory/route.ts` for the complete reference implementation pattern.

## 4. Coding Standard (Power of 10)
All code in `src/modules/**` and `src/app/**` additionally follows
`docs/CODING-STANDARD.md` — the repo's TypeScript adaptation of Gerard Holzmann's
"The Power of Ten: Rules for Developing Safety-Critical Code" (NASA/JPL, 2006).
Machine-enforced parts live in `eslint.config.mjs` (complexity cap, function length
warning, control-flow bans, scope rules) and `tsconfig.json` (strict + unused/implicit
returns). Registered exceptions are listed in that document and nowhere else.

