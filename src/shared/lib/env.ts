import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  AI_PROVIDER_API_KEY: z.string().optional(),
  AI_DAILY_COST_CAP_IDR: z.coerce.number().int().positive().default(100_000),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  AI_PROVIDER_API_KEY: process.env.AI_PROVIDER_API_KEY,
  AI_DAILY_COST_CAP_IDR: process.env.AI_DAILY_COST_CAP_IDR,
});

