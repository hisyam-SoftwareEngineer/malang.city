/**
 * MOD-03: AI Guide — LLM Provider Abstraction (Q-29a).
 *
 * Desain:
 *   - LlmClient: antarmuka penyedia-netral; domain code HANYA melihat antarmuka ini.
 *   - MockLlmClient: membaca respons dari fixtures/ai/; dipakai saat NODE_ENV=test.
 *   - OpenAiCompatibleLlmClient: HTTP fetch ke endpoint OpenAI-compatible; zero direct
 *     `import openai` agar penyedia dapat diganti tanpa mengubah domain code.
 *   - createLlmClient(): factory yang memilih implementasi berdasarkan NODE_ENV.
 *
 * Keamanan: AI_PROVIDER_API_KEY dibaca dari env, TIDAK pernah di-hardcode.
 * Power-of-10: complexity ≤10, max-lines-per-function 60, max-depth ≤4, max-params ≤4.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

// ── Tipe publik ────────────────────────────────────────────────────────────────

export interface LlmOptions {
  /** Model identifier, e.g. "gpt-4o-mini". From env.AI_PROVIDER_MODEL. */
  model: string;
  /** Hard limit on completion tokens. Default: 512. */
  maxTokens?: number;
  /** Sampling temperature 0–2. Default: 0.2 (deterministic). */
  temperature?: number;
}

export interface LlmUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface LlmResponse {
  /** Text produced by the model. */
  content: string;
  /** Model identifier echoed from the provider. */
  model: string;
  /** Token counts for cost tracking (NFR-COST-04). */
  usage: LlmUsage;
}

// ── Antarmuka utama ────────────────────────────────────────────────────────────

export interface LlmClient {
  complete(prompt: string, options: LlmOptions): Promise<LlmResponse>;
}

// ── Tipe internal fixture ──────────────────────────────────────────────────────

interface FixtureRawUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

interface FixtureRawResponse {
  content: string;
  model: string;
  usage: FixtureRawUsage;
}

interface FixtureEntry {
  id: string;
  prompt_contains: string;
  response: FixtureRawResponse;
}

// ── MockLlmClient ──────────────────────────────────────────────────────────────

function loadFixtures(fixturesDir: string): FixtureEntry[] {
  const file = path.join(fixturesDir, "mock-responses.json");
  const raw = readFileSync(file, "utf8");
  return JSON.parse(raw) as FixtureEntry[];
}

function pickFixture(entries: FixtureEntry[], prompt: string): FixtureEntry {
  for (const entry of entries) {
    if (entry.prompt_contains && prompt.includes(entry.prompt_contains)) {
      return entry;
    }
  }
  const fallback = entries.find((e) => e.id === "default");
  if (!fallback) {
    throw new Error("MockLlmClient: no default fixture found in mock-responses.json");
  }
  return fallback;
}

function mapUsage(raw: FixtureRawUsage): LlmUsage {
  return {
    promptTokens: raw.prompt_tokens,
    completionTokens: raw.completion_tokens,
    totalTokens: raw.total_tokens,
  };
}

/**
 * MockLlmClient — dikonsumsi oleh test suite.
 * Membaca fixtures/ai/mock-responses.json; memilih entri berdasarkan kecocokan
 * substring prompt, jatuh ke "default" bila tidak ada yang cocok.
 */
export class MockLlmClient implements LlmClient {
  private readonly fixtures: FixtureEntry[];

  constructor(fixturesDir: string) {
    this.fixtures = loadFixtures(fixturesDir);
  }

  async complete(prompt: string, options: LlmOptions): Promise<LlmResponse> {
    const entry = pickFixture(this.fixtures, prompt);
    return {
      content: entry.response.content,
      model: options.model,
      usage: mapUsage(entry.response.usage),
    };
  }
}

// ── OpenAiCompatibleLlmClient ──────────────────────────────────────────────────

interface OpenAiMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

interface OpenAiRequestBody {
  model: string;
  messages: OpenAiMessage[];
  max_tokens: number;
  temperature: number;
}

interface OpenAiRawUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

interface OpenAiRawChoice {
  message: { content: string };
}

interface OpenAiRawResponse {
  model: string;
  choices: OpenAiRawChoice[];
  usage: OpenAiRawUsage;
}

function buildRequestBody(prompt: string, options: LlmOptions): OpenAiRequestBody {
  return {
    model: options.model,
    messages: [{ role: "user", content: prompt }],
    max_tokens: options.maxTokens ?? 512,
    temperature: options.temperature ?? 0.2,
  };
}

async function fetchCompletion(
  baseUrl: string,
  apiKey: string,
  body: OpenAiRequestBody,
): Promise<OpenAiRawResponse> {
  const url = `${baseUrl}/chat/completions`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LLM provider error ${res.status}: ${text}`);
  }
  return res.json() as Promise<OpenAiRawResponse>;
}

function extractResponse(raw: OpenAiRawResponse): LlmResponse {
  const choice = raw.choices[0];
  if (!choice) {
    throw new Error("LLM provider returned no choices");
  }
  return {
    content: choice.message.content,
    model: raw.model,
    usage: mapUsage(raw.usage),
  };
}

/**
 * OpenAiCompatibleLlmClient — dipakai di development dan production.
 * Membaca AI_PROVIDER_API_KEY dan AI_PROVIDER_BASE_URL dari env yang sudah
 * divalidasi (src/shared/lib/env.ts). Zero direct `import openai`.
 */
export class OpenAiCompatibleLlmClient implements LlmClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(apiKey: string, baseUrl: string) {
    if (!apiKey) {
      throw new Error("AI_PROVIDER_API_KEY is required for OpenAiCompatibleLlmClient");
    }
    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  async complete(prompt: string, options: LlmOptions): Promise<LlmResponse> {
    const body = buildRequestBody(prompt, options);
    const raw = await fetchCompletion(this.baseUrl, this.apiKey, body);
    return extractResponse(raw);
  }
}

// ── Factory ────────────────────────────────────────────────────────────────────

/**
 * createLlmClient — satu pintu pembuatan klien LLM.
 * NODE_ENV=test  → MockLlmClient (dari fixtures/ai/)
 * lainnya        → OpenAiCompatibleLlmClient (dari env)
 *
 * Env tidak di-import langsung di sini agar file ini tetap dapat dipakai
 * di test tanpa memerlukan seluruh validasi env schema.
 */
export function createLlmClient(
  nodeEnv: string,
  apiKey: string | undefined,
  baseUrl: string,
  fixturesDir: string,
): LlmClient {
  if (nodeEnv === "test") {
    return new MockLlmClient(fixturesDir);
  }
  return new OpenAiCompatibleLlmClient(apiKey ?? "", baseUrl);
}
