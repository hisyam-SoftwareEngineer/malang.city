/**
 * S2 Akun — pabrik EmailSender: SMTP bila MAIL_HOST ter-set, selain itu mock outbox.
 * (Q-64 default mock sesi 2026-12-18; NFR-DEV-03 satu pintu konfigurasi.)
 */
import { env } from "@/shared/lib/env";
import { MockEmailSender } from "./mock-email-sender";
import { NodemailerEmailSender } from "./nodemailer-email-sender";
import type { EmailSender } from "./types";

export function getEmailSender(): EmailSender {
  if (env.MAIL_HOST) {
    return new NodemailerEmailSender({
      host: env.MAIL_HOST,
      port: env.MAIL_PORT,
      user: env.MAIL_USER,
      pass: env.MAIL_PASS,
      from: env.MAIL_FROM ?? "no-reply@malang.city",
    });
  }
  return new MockEmailSender(env.EMAIL_OUTBOX_DIR);
}

export type { EmailMessage, EmailSender } from "./types";
