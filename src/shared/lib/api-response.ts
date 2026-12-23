import { NextResponse } from "next/server";

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiFailure {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export function okResponse<T>(
  data: T,
  meta?: Record<string, unknown>,
  status = 200
) {
  const body: ApiSuccess<T> = meta ? { ok: true, data, meta } : { ok: true, data };
  return NextResponse.json(body, { status });
}

export interface ErrorResponseOptions {
  details?: unknown;
  headers?: Record<string, string>;
}

export function errorResponse(
  code: string,
  message: string,
  status = 400,
  options?: ErrorResponseOptions
) {
  const { details, headers } = options ?? {};
  const body: ApiFailure = {
    ok: false,
    error: details ? { code, message, details } : { code, message },
  };
  return NextResponse.json(body, { status, headers });
}

