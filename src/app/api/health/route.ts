import { okResponse } from "@/shared/lib/api-response";

export async function GET() {
  return okResponse({
    service: "malang-city",
    status: "healthy",
    architecture: "nextjs-16-modular-monolith",
    orm: "prisma-7-multi-schema",
    timestamp: new Date().toISOString(),
  });
}

