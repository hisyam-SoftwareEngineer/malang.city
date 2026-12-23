"use client";

/**
 * S2 Akun — komponen form auth (client). Label eksplisit + aria-live untuk
 * screen reader (WCAG 2.2 AA). Semua POST menyertakan Idempotency-Key (KV-05).
 * Power-of-10 #4/#5: tiap komponen pendek; cabang sederhana.
 */
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export interface AuthFormLabels {
  emailLabel: string;
  passwordLabel: string;
  newPasswordLabel: string;
  signInButton: string;
  signUpButton: string;
  requestResetButton: string;
  resetButton: string;
  sending: string;
  emailRequired: string;
  passwordRequired: string;
}

interface ApiEnvelope {
  ok: boolean;
  data?: { message?: string };
  error?: { code?: string; message?: string };
}

const INPUT_CLASS =
  "mt-1 block w-full rounded border border-gray-400 px-3 py-2 text-base text-gray-900 bg-white";
const BUTTON_CLASS =
  "mt-4 w-full rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-60";

function makeIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function postAuth(
  endpoint: string,
  payload: unknown
): Promise<{ status: number; body: ApiEnvelope }> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "idempotency-key": makeIdempotencyKey(),
    },
    body: JSON.stringify(payload),
  });
  try {
    return { status: response.status, body: (await response.json()) as ApiEnvelope };
  } catch {
    return { status: response.status, body: { ok: false, error: { message: "Network error" } } };
  }
}

function FieldError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-sm text-red-700">
      {message}
    </p>
  );
}

function LabeledInput(props: {
  id: string;
  label: string;
  type: "email" | "password";
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
}) {
  return (
    <>
      <label htmlFor={props.id} className="mt-4 block text-sm font-medium text-gray-800">
        {props.label}
      </label>
      <input
        id={props.id}
        name={props.id}
        type={props.type}
        autoComplete={props.autoComplete}
        required
        {...(props.minLength ? { minLength: props.minLength } : {})}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className={INPUT_CLASS}
      />
    </>
  );
}

function SubmitButton({ label }: { label: string }) {
  return (
    <button type="submit" className={BUTTON_CLASS}>
      {label}
    </button>
  );
}

function BackToLoginLink({ locale, text }: { locale: string; text: string }) {
  return (
    <a href={`/${locale}/login`} className="mt-4 inline-block text-blue-700 underline">
      {text}
    </a>
  );
}

export function LoginForm({
  locale,
  labels,
}: {
  locale: string;
  labels: AuthFormLabels;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError(!email.trim() ? labels.emailRequired : labels.passwordRequired);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const { status, body } = await postAuth("/api/v1/auth/login", { email, password });
      if (status === 200 && body.ok) {
        router.push(`/${locale}/guide`);
        return;
      }
      setError(body.error?.message ?? "Login failed.");
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <LabeledInput id="login-email" label={labels.emailLabel} type="email"
        autoComplete="email" value={email} onChange={setEmail} />
      <LabeledInput id="login-password" label={labels.passwordLabel} type="password"
        autoComplete="current-password" value={password} onChange={setPassword} />
      <FieldError message={error} />
      <SubmitButton label={busy ? labels.sending : labels.signInButton} />
    </form>
  );
}

export function SignupForm({
  locale,
  labels,
  onDone,
}: {
  locale: string;
  labels: AuthFormLabels;
  onDone: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError(!email.trim() ? labels.emailRequired : labels.passwordRequired);
      return;
    }
    setBusy(true);
    try {
      const { status, body } = await postAuth("/api/v1/auth/signup", {
        email,
        password,
        locale,
      });
      if (status === 200 && body.ok) {
        setDone(true);
        return;
      }
      setError(body.error?.message ?? "Signup failed.");
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p aria-live="polite" className="text-base text-gray-800">
        {onDone}{" "}
        <BackToLoginLink locale={locale} text={locale === "en" ? "Back to sign in" : "Kembali ke layar masuk"} />
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <LabeledInput id="signup-email" label={labels.emailLabel} type="email"
        autoComplete="email" value={email} onChange={setEmail} />
      <LabeledInput id="signup-password" label={labels.passwordLabel} type="password"
        autoComplete="new-password" value={password} onChange={setPassword} minLength={8} />
      <FieldError message={error} />
      <SubmitButton label={busy ? labels.sending : labels.signUpButton} />
    </form>
  );
}

export function ForgotForm({
  locale,
  labels,
  onDone,
}: {
  locale: string;
  labels: AuthFormLabels;
  onDone: string;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) {
      setError(labels.emailRequired);
      return;
    }
    setBusy(true);
    try {
      const { status, body } = await postAuth("/api/v1/auth/password/forgot", {
        email,
        locale,
      });
      if (status === 200 && body.ok) {
        setDone(true);
        return;
      }
      setError(body.error?.message ?? "Request failed.");
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div aria-live="polite">
        <p className="text-base text-gray-800">{onDone}</p>
        <BackToLoginLink locale={locale} text={locale === "en" ? "Back to sign in" : "Kembali ke layar masuk"} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <LabeledInput id="forgot-email" label={labels.emailLabel} type="email"
        autoComplete="email" value={email} onChange={setEmail} />
      <FieldError message={error} />
      <SubmitButton label={busy ? labels.sending : labels.requestResetButton} />
    </form>
  );
}

function ResetFormFields({
  locale,
  password,
  confirm,
  error,
  busy,
  labels,
  onPasswordChange,
  onConfirmChange,
}: {
  locale: string;
  password: string;
  confirm: string;
  error: string | null;
  busy: boolean;
  labels: AuthFormLabels;
  onPasswordChange: (v: string) => void;
  onConfirmChange: (v: string) => void;
}) {
  return (
    <>
      <input type="hidden" name="token" />
      <LabeledInput id="reset-password" label={labels.newPasswordLabel} type="password"
        autoComplete="new-password" value={password} onChange={onPasswordChange} minLength={8} />
      <LabeledInput id="reset-confirm"
        label={locale === "en" ? "Repeat new password" : "Ulangi password baru"}
        type="password" autoComplete="new-password" value={confirm}
        onChange={onConfirmChange} minLength={8} />
      <FieldError message={error} />
      <SubmitButton label={busy ? labels.sending : labels.resetButton} />
    </>
  );
}

export function ResetForm({
  locale,
  token,
  labels,
  onDone,
}: {
  locale: string;
  token: string;
  labels: AuthFormLabels;
  onDone: string;
}) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  function validate(): string | null {
    if (!password) return labels.passwordRequired;
    if (password !== confirm) {
      return locale === "en" ? "Passwords do not match." : "Password tidak sama.";
    }
    return null;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validate();
    if (validation) { setError(validation); return; }
    setBusy(true);
    try {
      const { status, body } = await postAuth("/api/v1/auth/password/reset", {
        token,
        new_password: password,
      });
      if (status === 200 && body.ok) { setDone(true); return; }
      setError(body.error?.message ?? "Reset failed.");
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div aria-live="polite">
        <p className="text-base text-gray-800">{onDone}</p>
        <BackToLoginLink locale={locale} text={locale === "en" ? "Go to sign in" : "Ke layar masuk"} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <ResetFormFields locale={locale} password={password} confirm={confirm}
        error={error} busy={busy} labels={labels}
        onPasswordChange={setPassword} onConfirmChange={setConfirm} />
    </form>
  );
}

export function LogoutButton({
  locale,
  label,
}: {
  locale: string;
  label: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      className="mt-6 rounded border border-gray-500 px-4 py-2 text-base text-gray-800 hover:bg-gray-100 disabled:opacity-60"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await postAuth("/api/v1/auth/logout", {});
        } catch {
          /* logout lokal tetap dilanjutkan */
        }
        router.push(`/${locale}/login`);
      }}
    >
      {label}
    </button>
  );
}
