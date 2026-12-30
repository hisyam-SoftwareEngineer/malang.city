"use client";

/**
 * MOD-02 alur verifikasi kurator/admin (US-02) — form keputusan status.
 * POST membawa Idempotency-Key segar (KV-05); label dari kamus via props.
 */
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export interface AdminVerificationFormLabels {
  statusLabel: string;
  statusUnverified: string;
  statusPending: string;
  statusVerified: string;
  statusExpired: string;
  methodLabel: string;
  methodOnSite: string;
  methodPhone: string;
  methodOwnerSubmission: string;
  reasonLabel: string;
  effortMinutesLabel: string;
  cashCostLabel: string;
  submitLabel: string;
  errorMessage: string;
}

const STATUS_OPTIONS = ["UNVERIFIED", "PENDING", "VERIFIED", "EXPIRED"] as const;
const METHOD_VALUES = ["on_site", "phone", "owner_submission"] as const;

const INPUT_CLASS =
  "mt-1 block w-full rounded border border-gray-400 bg-white px-3 py-2 text-base text-gray-900";
const BUTTON_CLASS =
  "mt-4 rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-60";

interface VerificationFormState {
  status: string;
  method: string;
  reason: string;
  cashCostIdr: string;
  effortMinutes: string;
}

type VerificationFormPatch = Partial<VerificationFormState>;

function makeIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function optionalNumberText(value: string): number | undefined {
  const trimmed = value.trim();
  return trimmed ? Number(trimmed) : undefined;
}

function FieldError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-sm text-red-700">
      {message}
    </p>
  );
}

function VerificationStatusFields(props: {
  state: VerificationFormState;
  labels: AdminVerificationFormLabels;
  onPatch: (patch: VerificationFormPatch) => void;
}) {
  const statusLabels: Record<string, string> = {
    UNVERIFIED: props.labels.statusUnverified,
    PENDING: props.labels.statusPending,
    VERIFIED: props.labels.statusVerified,
    EXPIRED: props.labels.statusExpired,
  };
  const methodLabels: Record<string, string> = {
    on_site: props.labels.methodOnSite,
    phone: props.labels.methodPhone,
    owner_submission: props.labels.methodOwnerSubmission,
  };
  return (
    <>
      <label htmlFor="verification-status" className="mt-4 block text-sm font-medium text-gray-800">
        {props.labels.statusLabel}
      </label>
      <select
        id="verification-status"
        name="verification-status"
        required
        value={props.state.status}
        onChange={(e) => props.onPatch({ status: e.target.value })}
        className={INPUT_CLASS}
      >
        {STATUS_OPTIONS.map((value) => (
          <option key={value} value={value}>
            {statusLabels[value]}
          </option>
        ))}
      </select>
      <label htmlFor="verification-method" className="mt-4 block text-sm font-medium text-gray-800">
        {props.labels.methodLabel}
      </label>
      <select
        id="verification-method"
        name="verification-method"
        required
        value={props.state.method}
        onChange={(e) => props.onPatch({ method: e.target.value })}
        className={INPUT_CLASS}
      >
        {METHOD_VALUES.map((value) => (
          <option key={value} value={value}>
            {methodLabels[value]}
          </option>
        ))}
      </select>
    </>
  );
}

function VerificationMetaFields(props: {
  state: VerificationFormState;
  labels: AdminVerificationFormLabels;
  onPatch: (patch: VerificationFormPatch) => void;
}) {
  const { labels, state, onPatch } = props;
  return (
    <>
      <label htmlFor="verification-reason" className="mt-4 block text-sm font-medium text-gray-800">
        {labels.reasonLabel}
      </label>
      <textarea
        id="verification-reason"
        name="verification-reason"
        value={state.reason}
        onChange={(e) => onPatch({ reason: e.target.value })}
        className={`${INPUT_CLASS} min-h-24`}
      />
      <label htmlFor="verification-cash-cost" className="mt-4 block text-sm font-medium text-gray-800">
        {labels.cashCostLabel}
      </label>
      <input
        id="verification-cash-cost"
        name="verification-cash-cost"
        type="number"
        min={0}
        value={state.cashCostIdr}
        onChange={(e) => onPatch({ cashCostIdr: e.target.value })}
        className={INPUT_CLASS}
      />
      <label htmlFor="verification-effort" className="mt-4 block text-sm font-medium text-gray-800">
        {labels.effortMinutesLabel}
      </label>
      <input
        id="verification-effort"
        name="verification-effort"
        type="number"
        min={0}
        value={state.effortMinutes}
        onChange={(e) => onPatch({ effortMinutes: e.target.value })}
        className={INPUT_CLASS}
      />
    </>
  );
}

export function AdminVerificationForm({
  locale,
  placeId,
  currentStatus,
  labels,
}: {
  locale: string;
  placeId: string;
  currentStatus: string;
  labels: AdminVerificationFormLabels;
}) {
  const router = useRouter();
  const [state, setState] = useState<VerificationFormState>({
    status: currentStatus,
    method: "on_site",
    reason: "",
    cashCostIdr: "",
    effortMinutes: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onPatch(patch: VerificationFormPatch) {
    setState((previous) => ({ ...previous, ...patch }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/places/${placeId}/verification`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": makeIdempotencyKey(),
        },
        body: JSON.stringify({
          status: state.status,
          method: state.method,
          reason: state.reason.trim() ? state.reason : undefined,
          cashCostIdr: optionalNumberText(state.cashCostIdr),
          effortMinutes: optionalNumberText(state.effortMinutes),
        }),
      });
      let body: { ok?: boolean; error?: { message?: string } } = {};
      try {
        body = (await response.json()) as typeof body;
      } catch {
        body = {};
      }
      if (response.ok && body.ok) {
        router.push(`/${locale}/admin/places`);
        return;
      }
      setError(body.error?.message ?? labels.errorMessage);
    } catch {
      setError(labels.errorMessage);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label={labels.statusLabel}
      className="mt-8 rounded border border-gray-300 bg-white p-4"
    >
      <VerificationStatusFields state={state} labels={labels} onPatch={onPatch} />
      <VerificationMetaFields state={state} labels={labels} onPatch={onPatch} />
      <FieldError message={error} />
      <button type="submit" className={BUTTON_CLASS} disabled={busy}>
        {labels.submitLabel}
      </button>
    </form>
  );
}
