"use client";

import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";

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
        <Input
          id="search-input"
          placeholder="Search by name, city, degree, specialty..."
          className="pl-10"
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
        <Button type="button" onClick={onReset} variant="outline">
          Reset Search
        </Button>
      </div>
    </div>
  );
}
