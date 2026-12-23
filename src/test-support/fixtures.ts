/**
 * Power-of-10 #2: setiap iterasi berbasis koleksi punya batas atas statis.
 * Loader fixture memuat JSON sekali dan MEMBATASI jumlah kasus (default 1000)
 * — fixture yang membengkak gagal keras, bukan memperlambat suite diam-diam.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

export const FIXTURE_MAX_CASES = 1000;

export function loadFixtureCases<T>(relativePath: string, max = FIXTURE_MAX_CASES): T[] {
  const file = path.resolve(process.cwd(), relativePath);
  const parsed = JSON.parse(readFileSync(file, "utf8")) as T[];
  if (!Array.isArray(parsed)) {
    throw new Error(`FIXTURE_INVALID: ${relativePath} harus array kasus`);
  }
  if (parsed.length === 0) {
    throw new Error(`FIXTURE_EMPTY: ${relativePath} kosong`);
  }
  if (parsed.length > max) {
    throw new Error(
      `FIXTURE_BOUND_EXCEEDED: ${relativePath} punya ${parsed.length} kasus > batas ${max}`
    );
  }
  return parsed;
}
