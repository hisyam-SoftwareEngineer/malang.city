/**
 * Power-of-10 #5: asersi eksplisit pada jalur kritis auth. Gagal keras —
 * tidak pernah ada jalur senyap yang melanjutkan eksekusi dengan state cacat.
 */
export function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`INVARIANT_VIOLATED: ${message}`);
  }
}
