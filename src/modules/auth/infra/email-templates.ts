/**
 * S2 Akun — template email transaksional (id/en). Token hanya berupa bagian tautan;
 * isi email tidak pernah dicatat ke log (hanya outbox/SMTP).
 */

export interface EmailTemplate {
  subject: string;
  textBody: string;
  htmlBody?: string;
}

export function buildSignupVerificationEmail(
  appUrl: string,
  locale: "id" | "en",
  token: string
): EmailTemplate {
  const link = `${appUrl}/${locale}/verify-email?token=${encodeURIComponent(token)}`;
  if (locale === "en") {
    return {
      subject: "MalangCity — verify your email",
      textBody: `Welcome to MalangCity.\n\nOpen the link below to verify your email and activate your account (valid for the configured TTL):\n${link}\n\nIf you did not sign up, you can ignore this email.`,
      htmlBody: `<p>Welcome to MalangCity.</p><p><a href="${link}">Verify your email</a> to activate your account.</p><p>If you did not sign up, ignore this email.</p>`,
    };
  }
  return {
    subject: "MalangCity — verifikasi email Anda",
    textBody: `Selamat datang di MalangCity.\n\nBuka tautan berikut untuk memverifikasi email dan mengaktifkan akun Anda (berlaku sesuai TTL konfigurasi):\n${link}\n\nJika Anda tidak mendaftar, abaikan email ini.`,
    htmlBody: `<p>Selamat datang di MalangCity.</p><p><a href="${link}">Verifikasi email Anda</a> untuk mengaktifkan akun.</p><p>Jika Anda tidak mendaftar, abaikan email ini.</p>`,
  };
}

export function buildResetEmail(
  appUrl: string,
  locale: "id" | "en",
  token: string
): EmailTemplate {
  const link = `${appUrl}/${locale}/reset-password?token=${encodeURIComponent(token)}`;
  if (locale === "en") {
    return {
      subject: "MalangCity — reset your password",
      textBody: `We received a request to reset your password.\n\nOpen the link below to choose a new password (single-use, short TTL):\n${link}\n\nIf this was not you, your account is safe — all sessions will be revoked only after a successful reset.`,
      htmlBody: `<p>We received a request to reset your password.</p><p><a href="${link}">Choose a new password</a></p><p>If this was not you, you can ignore this email.</p>`,
    };
  }
  return {
    subject: "MalangCity — atur ulang password Anda",
    textBody: `Kami menerima permintaan atur ulang password.\n\nBuka tautan berikut untuk memilih password baru (sekali pakai, TTL singkat):\n${link}\n\nJika ini bukan Anda, akun Anda tetap aman — sesi hanya dicabut setelah reset berhasil dilakukan pemilik akun.`,
    htmlBody: `<p>Kami menerima permintaan atur ulang password.</p><p><a href="${link}">Pilih password baru</a></p><p>Jika ini bukan Anda, abaikan email ini.</p>`,
  };
}

export function buildAlreadyRegisteredEmail(locale: "id" | "en"): EmailTemplate {
  if (locale === "en") {
    return {
      subject: "MalangCity — you already have an account",
      textBody: `Someone tried to sign up with this email, but an account already exists.\n\nIf this was you, sign in directly — or use "Forgot password" if you cannot sign in.`,
    };
  }
  return {
    subject: "MalangCity — akun dengan email ini sudah terdaftar",
    textBody: `Seseorang mencoba mendaftar dengan email ini, tetapi akun sudah terdaftar.\n\nJika itu Anda, langsung masuk saja — atau gunakan "Lupa password" bila tidak bisa masuk.`,
  };
}
