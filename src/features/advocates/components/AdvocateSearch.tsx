"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onReset: () => void;
  isLoading?: boolean;
  resultCount?: number;
};

export function AdvocateSearch({
  value,
  onChange,
  onReset,
  isLoading,
  resultCount,
}: Props) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-md">
        <label htmlFor="search-input" className="sr-only">
          Search advocates
        </label>
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12.9 14.32a8 8 0 111.414-1.414l3.387 3.387a1 1 0 01-1.414 1.414l-3.387-3.387zM14 8a6 6 0 11-12 0 6 6 0 0112 0z"
            clipRule="evenodd"
          />
        </svg>
        <input
          id="search-input"
          placeholder="Search by name, city, degree, specialty..."
          className="w-full rounded-md border border-slate-300 bg-white px-10 py-2 text-sm outline-none ring-1 ring-transparent placeholder:text-slate-400 focus:border-sky-500 focus:ring-sky-200"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-600">
          {isLoading
            ? "Loading..."
            : `${resultCount ?? 0} result${
                (resultCount ?? 0) === 1 ? "" : "s"
              }`}
        </span>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset Search
        </button>
      </div>
    </div>
  );
}
