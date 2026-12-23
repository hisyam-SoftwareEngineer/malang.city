/** S2 Akun — kontrak pengiriman email (Q-64 default mock). Tanpa PII di log. */
export interface EmailMessage {
  to: string;
  subject: string;
  textBody: string;
  htmlBody?: string;
}

export interface EmailSender {
  send(message: EmailMessage): Promise<void>;
}
