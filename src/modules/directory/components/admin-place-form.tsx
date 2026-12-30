"use client";

/**
 * MOD-02 alur admin — form create/edit tempat (client component).
 * Label eksplisit + role="alert" untuk screen reader (WCAG 2.2 AA).
 * Semua tulis menyertakan Idempotency-Key segar (KV-05). Semua teks UI
 * diteruskan dari kamus lewat props labels — modul bebas import kamus.
 */
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export interface AdminPlaceFormOption {
  value: string;
  label: string;
}

export interface AdminPlaceFormValues {
  slug: string;
  name: string;
  descriptionId: string;
  descriptionEn: string;
  address: string;
  districtSlug: string;
  categorySlug: string;
  latitude: string;
  longitude: string;
  isHalal: boolean;
  hasParking: boolean;
  wheelchairAccessible: boolean;
  accessibleToilet: boolean;
  rampAvailable: boolean;
  disabledParking: boolean;
}

export interface AdminPlaceFormLabels {
  nameLabel: string;
  slugLabel: string;
  descriptionIdLabel: string;
  descriptionEnLabel: string;
  addressLabel: string;
  districtLabel: string;
  districtAll: string;
  categoryLabel: string;
  categoryAll: string;
  latitudeLabel: string;
  longitudeLabel: string;
  isHalalLabel: string;
  hasParkingLabel: string;
  accessibilityTitle: string;
  wheelchairLabel: string;
  accessibleToiletLabel: string;
  rampLabel: string;
  disabledParkingLabel: string;
  submitLabel: string;
  errorMessage: string;
}

const EMPTY_VALUES: AdminPlaceFormValues = {
  slug: "",
  name: "",
  descriptionId: "",
  descriptionEn: "",
  address: "",
  districtSlug: "",
  categorySlug: "",
  latitude: "",
  longitude: "",
  isHalal: false,
  hasParking: false,
  wheelchairAccessible: false,
  accessibleToilet: false,
  rampAvailable: false,
  disabledParking: false,
};

const INPUT_CLASS =
  "mt-1 block w-full rounded border border-gray-400 bg-white px-3 py-2 text-base text-gray-900";
const TEXTAREA_CLASS = `${INPUT_CLASS} min-h-24`;
const BUTTON_CLASS =
  "mt-4 rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-60";

interface PlaceFormState {
  slug: string;
  name: string;
  descriptionId: string;
  descriptionEn: string;
  address: string;
  districtSlug: string;
  categorySlug: string;
  latitude: string;
  longitude: string;
  isHalal: boolean;
  hasParking: boolean;
  wheelchairAccessible: boolean;
  accessibleToilet: boolean;
  rampAvailable: boolean;
  disabledParking: boolean;
}

type PlaceFormPatch = Partial<PlaceFormState>;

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

function TextField(props: {
  id: string;
  label: string;
  value: string;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="mt-4 block text-sm font-medium text-gray-800">
        {props.label}
      </label>
      <input
        id={props.id}
        name={props.id}
        type="text"
        required={props.required ?? false}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className={INPUT_CLASS}
      />
    </div>
  );
}

function SelectField(props: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: AdminPlaceFormOption[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="mt-4 block text-sm font-medium text-gray-800">
        {props.label}
      </label>
      <select
        id={props.id}
        name={props.id}
        required
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className={INPUT_CLASS}
      >
        <option value="">{props.placeholder}</option>
        {props.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function FlagCheckbox(props: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="mt-2 flex items-center gap-2">
      <input
        id={props.id}
        name={props.id}
        type="checkbox"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
        className="h-5 w-5"
      />
      <label htmlFor={props.id} className="text-base text-gray-800">
        {props.label}
      </label>
    </div>
  );
}

function PlaceCoreFields(props: {
  state: PlaceFormState;
  districts: AdminPlaceFormOption[];
  categories: AdminPlaceFormOption[];
  labels: AdminPlaceFormLabels;
  onPatch: (patch: PlaceFormPatch) => void;
}) {
  const { labels, state, onPatch } = props;
  return (
    <>
      <TextField id="place-name" label={labels.nameLabel} value={state.name} required onChange={(name) => onPatch({ name })} />
      <TextField id="place-slug" label={labels.slugLabel} value={state.slug} required onChange={(slug) => onPatch({ slug })} />
      <label htmlFor="place-description-id" className="mt-4 block text-sm font-medium text-gray-800">
        {labels.descriptionIdLabel}
      </label>
      <textarea
        id="place-description-id"
        name="place-description-id"
        required
        value={state.descriptionId}
        onChange={(e) => onPatch({ descriptionId: e.target.value })}
        className={TEXTAREA_CLASS}
      />
      <label htmlFor="place-description-en" className="mt-4 block text-sm font-medium text-gray-800">
        {labels.descriptionEnLabel}
      </label>
      <textarea
        id="place-description-en"
        name="place-description-en"
        value={state.descriptionEn}
        onChange={(e) => onPatch({ descriptionEn: e.target.value })}
        className={TEXTAREA_CLASS}
      />
      <TextField id="place-address" label={labels.addressLabel} value={state.address} required onChange={(address) => onPatch({ address })} />
      <div className="grid gap-2 sm:grid-cols-2">
        <SelectField
          id="place-district"
          label={labels.districtLabel}
          placeholder={labels.districtAll}
          value={state.districtSlug}
          options={props.districts}
          onChange={(districtSlug) => onPatch({ districtSlug })}
        />
        <SelectField
          id="place-category"
          label={labels.categoryLabel}
          placeholder={labels.categoryAll}
          value={state.categorySlug}
          options={props.categories}
          onChange={(categorySlug) => onPatch({ categorySlug })}
        />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <TextField id="place-latitude" label={labels.latitudeLabel} value={state.latitude} onChange={(latitude) => onPatch({ latitude })} />
        <TextField id="place-longitude" label={labels.longitudeLabel} value={state.longitude} onChange={(longitude) => onPatch({ longitude })} />
      </div>
      <FlagCheckbox id="place-halal" label={labels.isHalalLabel} checked={state.isHalal} onChange={(isHalal) => onPatch({ isHalal })} />
      <FlagCheckbox id="place-parking" label={labels.hasParkingLabel} checked={state.hasParking} onChange={(hasParking) => onPatch({ hasParking })} />
    </>
  );
}

function PlaceAccessibilityFields(props: {
  state: PlaceFormState;
  labels: AdminPlaceFormLabels;
  onPatch: (patch: PlaceFormPatch) => void;
}) {
  const { labels, state, onPatch } = props;
  return (
    <>
      <h2 className="mt-6 text-lg font-semibold text-gray-900">{labels.accessibilityTitle}</h2>
      <FlagCheckbox id="place-wheelchair" label={labels.wheelchairLabel} checked={state.wheelchairAccessible} onChange={(wheelchairAccessible) => onPatch({ wheelchairAccessible })} />
      <FlagCheckbox id="place-toilet" label={labels.accessibleToiletLabel} checked={state.accessibleToilet} onChange={(accessibleToilet) => onPatch({ accessibleToilet })} />
      <FlagCheckbox id="place-ramp" label={labels.rampLabel} checked={state.rampAvailable} onChange={(rampAvailable) => onPatch({ rampAvailable })} />
      <FlagCheckbox id="place-disabled-parking" label={labels.disabledParkingLabel} checked={state.disabledParking} onChange={(disabledParking) => onPatch({ disabledParking })} />
    </>
  );
}

export function AdminPlaceForm({
  locale,
  placeId,
  initial,
  districts,
  categories,
  labels,
}: {
  locale: string;
  placeId?: string;
  initial?: AdminPlaceFormValues;
  districts: AdminPlaceFormOption[];
  categories: AdminPlaceFormOption[];
  labels: AdminPlaceFormLabels;
}) {
  const router = useRouter();
  const [state, setState] = useState<PlaceFormState>(initial ?? EMPTY_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onPatch(patch: PlaceFormPatch) {
    setState((previous) => ({ ...previous, ...patch }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const response = await fetch(
        placeId ? `/api/admin/places/${placeId}` : "/api/admin/places",
        {
          method: placeId ? "PATCH" : "POST",
          headers: {
            "content-type": "application/json",
            "idempotency-key": makeIdempotencyKey(),
          },
          body: JSON.stringify({
            slug: state.slug,
            name: state.name,
            descriptionId: state.descriptionId,
            descriptionEn: state.descriptionEn.trim() ? state.descriptionEn : undefined,
            address: state.address,
            districtSlug: state.districtSlug,
            categorySlug: state.categorySlug,
            latitude: optionalNumberText(state.latitude),
            longitude: optionalNumberText(state.longitude),
            isHalal: state.isHalal,
            hasParking: state.hasParking,
            accessibility: {
              wheelchairAccessible: state.wheelchairAccessible,
              accessibleToilet: state.accessibleToilet,
              rampAvailable: state.rampAvailable,
              disabledParking: state.disabledParking,
            },
          }),
        }
      );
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
    <form onSubmit={onSubmit} className="mt-6 rounded border border-gray-300 bg-white p-4">
      <PlaceCoreFields
        state={state}
        districts={districts}
        categories={categories}
        labels={labels}
        onPatch={onPatch}
      />
      <PlaceAccessibilityFields state={state} labels={labels} onPatch={onPatch} />
      <FieldError message={error} />
      <button type="submit" className={BUTTON_CLASS} disabled={busy}>
        {labels.submitLabel}
      </button>
    </form>
  );
}
