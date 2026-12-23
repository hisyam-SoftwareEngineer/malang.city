import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { MockEmailSender } from "./email-sender/mock-email-sender";

describe("MockEmailSender (outbox dev/test)", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "malang-outbox-"));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("menulis record JSONL tanpa throw", async () => {
    const sender = new MockEmailSender(dir);
    await sender.send({
      to: "user@example.com",
      subject: "test",
      textBody: "hello",
    });
    const file = path.join(dir, "outbox.jsonl");
    const raw = readFileSync(file, "utf8").trim().split("\n");
    expect(raw.length).toBeGreaterThanOrEqual(1);
    const parsed = JSON.parse(raw[raw.length - 1]);
    expect(parsed.to).toBe("user@example.com");
    expect(parsed.subject).toBe("test");
  });
});
