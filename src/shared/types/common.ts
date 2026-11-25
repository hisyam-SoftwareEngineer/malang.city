export type SupportedLocale = "id" | "en";

export function normalizeLocale(value?: string): SupportedLocale {
  return value === "en" ? "en" : "id";
}

export interface PaginationParams {
  page: number;
  limit: number;
}

