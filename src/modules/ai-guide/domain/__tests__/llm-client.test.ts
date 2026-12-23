/**
 * MOD-03: AI Guide — LLM client unit tests (Q-29a).
 * Menguji:
 *   1. MockLlmClient mengembalikan respons fixture.
 *   2. OpenAiCompatibleLlmClient melempar error bila AI_PROVIDER_API_KEY kosong.
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  MockLlmClient,
  OpenAiCompatibleLlmClient,
} from "../../infra/llm-client";

const FIXTURES_DIR = path.resolve(process.cwd(), "fixtures/ai");

const DEFAULT_OPTIONS = {
  model: "mock-model",
  maxTokens: 128,
  temperature: 0,
};

describe("MockLlmClient", () => {
  it("mengembalikan respons fixture default", async () => {
    const client = new MockLlmClient(FIXTURES_DIR);
    const result = await client.complete("pertanyaan tidak dikenal", DEFAULT_OPTIONS);
    expect(result.content).toContain("Maaf");
    expect(result.model).toBe("mock-model");
    expect(result.usage.totalTokens).toBeGreaterThanOrEqual(0);
  });

  it("memilih fixture berdasarkan kecocokan substring prompt", async () => {
    const client = new MockLlmClient(FIXTURES_DIR);
    const result = await client.complete("apa jam buka restoran ini?", DEFAULT_OPTIONS);
    expect(result.content).toContain("[MOCK]");
  });
});

describe("OpenAiCompatibleLlmClient", () => {
  it("melempar error bila apiKey kosong string", () => {
    expect(() => new OpenAiCompatibleLlmClient("", "https://api.openai.com/v1")).toThrow(
      "AI_PROVIDER_API_KEY is required",
    );
  });

  it("melempar error bila apiKey undefined-cast ke string kosong", () => {
    // Simulasikan kasus env key tidak di-set: consumer menerima undefined,
    // melewati fallback ke string kosong, lalu meneruskan ke konstruktor.
    const apiKey = "";
    expect(() => new OpenAiCompatibleLlmClient(apiKey, "https://api.openai.com/v1")).toThrow(
      "AI_PROVIDER_API_KEY is required",
    );
  });
});
