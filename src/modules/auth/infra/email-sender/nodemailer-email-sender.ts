/**
 * S2 Akun — NodemailerEmailSender (SMTP produksi; nodemailer terverifikasi registry npm
 * 2026-12-18). Import dinamis + tipe minimal agar tidak menambah dependensi @types.
 */
import type { EmailMessage, EmailSender } from "./types";

interface MinimalTransport {
  sendMail(opts: {
    from: string;
    to: string;
    subject: string;
    text: string;
    html?: string;
  }): Promise<unknown>;
}

interface MinimalNodemailer {
  createTransport(opts: Record<string, unknown>): MinimalTransport;
}

export class NodemailerEmailSender implements EmailSender {
  constructor(
    private readonly cfg: {
      host: string;
      port?: number;
      user?: string;
      pass?: string;
      from: string;
    }
  ) {}

  async send(message: EmailMessage): Promise<void> {
    const mod = (await import("nodemailer")) as unknown as MinimalNodemailer;
    const transport = mod.createTransport({
      host: this.cfg.host,
      port: this.cfg.port,
      secure: this.cfg.port === 465,
      ...(this.cfg.user && this.cfg.pass
        ? { auth: { user: this.cfg.user, pass: this.cfg.pass } }
        : {}),
    });
    await transport.sendMail({
      from: this.cfg.from,
      to: message.to,
      subject: message.subject,
      text: message.textBody,
      ...(message.htmlBody ? { html: message.htmlBody } : {}),
    });
  }
}
