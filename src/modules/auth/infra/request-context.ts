/**
 * S2 Akun — konteks request untuk hash IP/UA (abuse audit only — NFR-PRIV-11).
 * IP mentah TIDAK PERNAH disimpan; hanya SHA-256.
 */
import { sha256Hex } from "../domain/token";

export function clientIpFromHeaders(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip") ?? "unknown";
}

export function ipHashFromHeaders(headers: Headers): string {
  return sha256Hex(clientIpFromHeaders(headers));
}

export function userAgentHashFromHeaders(headers: Headers): string | null {
  const ua = headers.get("user-agent");
  return ua ? sha256Hex(ua) : null;
}
