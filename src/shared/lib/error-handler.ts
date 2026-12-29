import { ZodError } from "zod";
import { errorResponse } from "./api-response";
import { EnvValidationError } from "./env";

const TRANSIENT_DB_CODES = new Set([
  "P1001", // Can't reach database server
  "P1002", // Database server timed out
  "P1008", // Operations timed out
  "P1017", // Server has closed the connection
  "P2024", // Timed out fetching a new connection from the connection pool
  "ECONNREFUSED",
  "ECONNRESET",
  "ETIMEDOUT",
  "ENOTFOUND",
  "EAI_AGAIN",
  "57P01", // admin_shutdown
  "57P02", // crash_shutdown
  "57P03", // cannot_connect_now
  "08006", // connection_failure
  "08001", // sqlclient_unable_to_establish_sqlconnection
]);

const TRANSIENT_DB_MESSAGE_PATTERN =
  /EAUTHQUERY|timeout expired|connection to database not available|can't reach database server|connection terminated unexpectedly/i;

export interface ClassifiedApiError {
  status: number;
  code: string;
  message: string;
  details?: unknown;
  headers?: Record<string, string>;
  /** Safe metadata for server logs — never contains PII or raw secret values. */
  logCategory: "validation" | "domain" | "config" | "database" | "unexpected";
  logDetail?: string;
}

interface HttpCodedError extends Error {
  code: string;
  httpStatus: number;
  retryAfterSeconds?: number;
}

function isHttpCodedError(error: unknown): error is HttpCodedError {
  return (
    error instanceof Error &&
    typeof (error as Partial<HttpCodedError>).code === "string" &&
    typeof (error as Partial<HttpCodedError>).httpStatus === "number"
  );
}

function getErrorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

function classifyDatabaseError(error: unknown): ClassifiedApiError | null {
  const code = getErrorCode(error);
  const message = error instanceof Error ? error.message : "";

  if (code === "P2002") {
    return {
      status: 409,
      code: "CONFLICT",
      message: "Data yang sama sudah terdaftar.",
      logCategory: "database",
      logDetail: "P2002",
    };
  }

  if (code === "P2025") {
    return {
      status: 404,
      code: "NOT_FOUND",
      message: "Data yang diminta tidak ditemukan.",
      logCategory: "database",
      logDetail: "P2025",
    };
  }

  const isTransient =
    (code !== undefined && TRANSIENT_DB_CODES.has(code)) ||
    TRANSIENT_DB_MESSAGE_PATTERN.test(message);

  if (isTransient) {
    return {
      status: 503,
      code: "DATABASE_UNAVAILABLE",
      message: "Layanan database sementara tidak tersedia. Silakan coba beberapa saat lagi.",
      headers: { "Retry-After": "5" },
      logCategory: "database",
      logDetail: code ?? "transient_db_error",
    };
  }

  return null;
}

function classifyKnownAppError(error: unknown): ClassifiedApiError | null {
  if (error instanceof SyntaxError) {
    return {
      status: 400,
      code: "INVALID_JSON",
      message: "Format body JSON tidak valid.",
      logCategory: "validation",
    };
  }

  if (error instanceof ZodError) {
    return {
      status: 400,
      code: "VALIDATION_ERROR",
      message: "Input tidak valid.",
      details: error.flatten(),
      logCategory: "validation",
    };
  }

  if (error instanceof EnvValidationError) {
    return {
      status: 503,
      code: "CONFIG_ERROR",
      message: "Konfigurasi layanan belum lengkap. Silakan coba lagi nanti.",
      logCategory: "config",
      logDetail: `missing/invalid keys: ${error.invalidKeys.join(", ")}`,
    };
  }

  if (isHttpCodedError(error)) {
    const headers = error.retryAfterSeconds
      ? { "Retry-After": String(error.retryAfterSeconds) }
      : undefined;
    return {
      status: error.httpStatus,
      code: error.code,
      message: error.message,
      headers,
      logCategory: "domain",
    };
  }

  return null;
}

/**
 * Klasifikasikan error menjadi respons API aman tanpa membocorkan PII, secret,
 * atau stack trace ke klien.
 */
export function classifyError(
  error: unknown,
  fallbackMessage = "Terjadi kesalahan internal server."
): ClassifiedApiError {
  return (
    classifyKnownAppError(error) ??
    classifyDatabaseError(error) ?? {
      status: 500,
      code: "INTERNAL_ERROR",
      message: fallbackMessage,
      logCategory: "unexpected",
      logDetail: error instanceof Error ? error.name : typeof error,
    }
  );
}

/** Logging non-PII terpusat untuk route handler. */
export function logSafeRouteError(context: string, error: unknown): void {
  const classified = classifyError(error);
  console.error(
    `[API:${context}] category=${classified.logCategory} status=${classified.status} code=${classified.code} detail=${classified.logDetail ?? "none"}`
  );
}

/**
 * Handler seragam untuk seluruh API route Next.js.
 * Logging hanya memuat konteks route, kategori, dan kode non-PII.
 */
export function handleApiError(
  error: unknown,
  context: string,
  fallbackMessage: string
) {
  const classified = classifyError(error, fallbackMessage);
  if (
    classified.logCategory === "config" ||
    classified.logCategory === "database" ||
    classified.logCategory === "unexpected"
  ) {
    logSafeRouteError(context, error);
  }
  return errorResponse(classified.code, classified.message, classified.status, {
    details: classified.details,
    headers: classified.headers,
  });
}

/** Parse JSON request body secara aman agar SyntaxError menjadi 400 INVALID_JSON. */
export async function parseJsonBody(request: Request): Promise<
  | { ok: true; data: unknown }
  | { ok: false; response: ReturnType<typeof errorResponse> }
> {
  try {
    const data = await request.json();
    return { ok: true, data };
  } catch (error) {
    return {
      ok: false,
      response: handleApiError(error, "parse-json", "Format body JSON tidak valid."),
    };
  }
}
