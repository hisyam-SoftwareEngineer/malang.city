/**
 * MOD-02 (US-01, US-03, US-18): Filter pencarian tempat — server component,
 * plain <form method="get"> tanpa client JS agar ramah lansia (K2).
 * Semua teks UI diteruskan dari kamus via props labels.
 */
export interface FilterOption {
  value: string;
  label: string;
}
export interface PlaceFilterValues {
  q: string;
  district: string;
  category: string;
  isHalal: boolean;
  hasParking: boolean;
  wheelchairAccessible: boolean;
}
export interface PlaceFilterLabels {
  searchLabel: string;
  searchPlaceholder: string;
  districtLabel: string;
  districtAll: string;
  categoryLabel: string;
  categoryAll: string;
  halalLabel: string;
  parkingLabel: string;
  wheelchairLabel: string;
  applyButton: string;
  resetButton: string;
}
const FIELD_CLASS =
  "mt-1 block w-full rounded border border-gray-400 bg-white px-3 py-2 text-base text-gray-900";
function FilterSelect(props: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  value: string;
  options: FilterOption[];
}) {
  return (
    <div>
      <label htmlFor={props.id} className="block text-sm font-medium text-gray-800">
        {props.label}
      </label>
      <select id={props.id} name={props.name} defaultValue={props.value} className={FIELD_CLASS}>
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
function FilterCheckbox(props: { id: string; name: string; label: string; checked: boolean }) {
  return (
    <div className="mt-2 flex items-center gap-2">
      <input
        id={props.id}
        name={props.name}
        type="checkbox"
        defaultChecked={props.checked}
        className="h-5 w-5"
      />
      <label htmlFor={props.id} className="text-base text-gray-800">
        {props.label}
      </label>
    </div>
  );
}
function FilterCheckboxGroup(props: {
  values: PlaceFilterValues;
  labels: PlaceFilterLabels;
}) {
  const { values, labels } = props;
  return (
    <>
      <FilterCheckbox id="place-filter-halal" name="isHalal" label={labels.halalLabel} checked={values.isHalal} />
      <FilterCheckbox id="place-filter-parking" name="hasParking" label={labels.parkingLabel} checked={values.hasParking} />
      <FilterCheckbox
        id="place-filter-wheelchair"
        name="wheelchairAccessible"
        label={labels.wheelchairLabel}
        checked={values.wheelchairAccessible}
      />
    </>
  );
}
function FilterActions(props: { labels: PlaceFilterLabels }) {
  return (
    <div className="mt-4 flex gap-3">
      <button
        type="submit"
        className="rounded bg-blue-700 px-4 py-2 text-base font-semibold text-white hover:bg-blue-800"
      >
        {props.labels.applyButton}
      </button>
      <button
        type="reset"
        className="rounded border border-gray-500 px-4 py-2 text-base text-gray-800 hover:bg-gray-100"
      >
        {props.labels.resetButton}
      </button>
    </div>
  );
}
export function PlaceFilterForm(props: {
  locale: string;
  values: PlaceFilterValues;
  districts: FilterOption[];
  categories: FilterOption[];
  labels: PlaceFilterLabels;
}) {
  const { labels, values } = props;
  return (
    <form
      method="get"
      action={`/${props.locale}/places`}
      className="mt-6 rounded border border-gray-300 bg-white p-4"
    >
      <label htmlFor="place-filter-q" className="block text-sm font-medium text-gray-800">
        {labels.searchLabel}
      </label>
      <input
        id="place-filter-q"
        name="q"
        type="search"
        defaultValue={values.q}
        placeholder={labels.searchPlaceholder}
        className={FIELD_CLASS}
      />
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <FilterSelect
          id="place-filter-district"
          name="district"
          label={labels.districtLabel}
          placeholder={labels.districtAll}
          value={values.district}
          options={props.districts}
        />
        <FilterSelect
          id="place-filter-category"
          name="category"
          label={labels.categoryLabel}
          placeholder={labels.categoryAll}
          value={values.category}
          options={props.categories}
        />
      </div>
      <FilterCheckboxGroup values={values} labels={labels} />
      <FilterActions labels={labels} />
    </form>
  );
}
