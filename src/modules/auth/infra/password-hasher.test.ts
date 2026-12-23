import { describe, expect, it } from "vitest";
import { Argon2PasswordHasher } from "./password-hasher";

describe("Argon2PasswordHasher", () => {
  const hasher = new Argon2PasswordHasher();

  it("hash → verify roundtrip sukses", async () => {
    const hash = await hasher.hash("password-123456");
    expect(hash).not.toContain("password-123456");
    expect(await hasher.verify("password-123456", hash)).toBe(true);
  });

  it("verify password salah → false", async () => {
    const hash = await hasher.hash("password-123456");
    expect(await hasher.verify("password-654321", hash)).toBe(false);
  });

  it("verify hash korup → false tertutup (tidak throw)", async () => {
    expect(await hasher.verify("x", "bukan-hash")).toBe(false);
  });

  it("dummyVerify selesai tanpa throw (timing pad)", async () => {
    await expect(hasher.dummyVerify()).resolves.toBeUndefined();
  });
});
