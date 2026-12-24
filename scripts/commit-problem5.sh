#!/bin/sh
# Run this from d:\Project\Malang.city to commit PROBLEM 5 changes.
# All files are already written to disk by the agent.

REPO_ROOT="$(git rev-parse --show-toplevel)"

git add \
  MalangCity/src/modules/ai-guide/domain/anon-session.ts \
  MalangCity/src/modules/ai-guide/domain/__tests__/anon-session.test.ts \
  MalangCity/src/modules/core/i18n/dictionary.ts \
  MalangCity/src/shared/lib/env.ts \
  MalangCity/.env.example \
  MalangCity/prisma/schema/ai-guide.prisma \
  docs/features/00-overview.md \
  docs/features/02-ai-guide/guardrails.md \
  docs/research/q59-usability-test-plan.md \
  PROJECT_STATE.md

git commit -m "feat(ai-guide): progressive disclosure auth + anon session (Q-59, D2a)

- Add D2a decision to docs/features/00-overview.md
- Patch AiChatSession: nullable userId, anonSessionHash VarChar(64),
  anonExpiresAt, index on anonSessionHash (prisma migrate deferred)
- Add AI_ANON_QUOTA env var (default 1) to env.ts + .env.example
- New domain module: anon-session.ts (createAnonSession pure fn)
- New unit tests: anon-session.test.ts (13 tests, all pass)
- Add ai.anonQuotaReached i18n key (id + en) to dictionary.ts
- Add I-9 guardrail to docs/features/02-ai-guide/guardrails.md
- Add q59-usability-test-plan.md (bilingual, K2/K3/K5, n>=5)
- Update PROJECT_STATE.md: Q-59/D2a addressed

Checks: lint 0 errors, typecheck 0 errors, 12/12 files 82/82 tests pass
Deferred: prisma migrate for AiChatSession schema changes (needs live DB)"
