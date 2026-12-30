/** MOD-02 Direktori — error layanan dengan kode + HTTP status (envelope G-09). */
export class DirectoryError extends Error {
  readonly code: string;
  readonly httpStatus: number;
  readonly retryAfterSeconds?: number;

  constructor(
    code: string,
    message: string,
    httpStatus = 400,
    retryAfterSeconds?: number
  ) {
    super(message);
    this.name = "DirectoryError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export const DIRECTORY_ERROR_CODES = {
  placeNotFound: "place_not_found",
  slugConflict: "slug_conflict",
  forbiddenRole: "forbidden_role",
  invalidInput: "invalid_input",
  unauthenticated: "unauthenticated",
} as const;
