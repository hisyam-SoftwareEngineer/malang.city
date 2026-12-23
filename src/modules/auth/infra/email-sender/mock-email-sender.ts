/**
 * S2 Akun — MockEmailSender (dev/test; default Q-64 sesi 2026-12-18).
 * Menulis outbox JSONL lokal TANPA console.log — tidak ada PII/token ke log terminal.
 */
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { EmailMessage, EmailSender } from "./types";

interface OutboxRecord {
  sentAt: string;
  to: string;
  subject: string;
  textBody: string;
  hasHtml: boolean;
}

export class MockEmailSender implements EmailSender {
  constructor(private readonly outboxDir: string) {}

  async send(message: EmailMessage): Promise<void> {
    await mkdir(this.outboxDir, { recursive: true });
    const record: OutboxRecord = {
      sentAt: new Date().toISOString(),
      to: message.to,
      subject: message.subject,
      textBody: message.textBody,
      hasHtml: Boolean(message.htmlBody),
    };
    const file = path.join(this.outboxDir, "outbox.jsonl");
    await appendFile(file, JSON.stringify(record) + "\n", "utf8");
  }
}
