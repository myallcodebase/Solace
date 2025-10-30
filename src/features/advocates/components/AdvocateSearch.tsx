"use client";

import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { SearchIcon } from "../../../assets/icons";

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
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
