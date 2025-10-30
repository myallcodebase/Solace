"use client";

import { useMemo, useState } from "react";
import type { Advocate } from "../features/advocates/types";
import { AdvocateTable } from "../features/advocates/components/AdvocateTable";
import { AdvocateSearch } from "../features/advocates/components/AdvocateSearch";
import { Alert } from "../components/ui/Alert";
import { useAdvocatesQuery } from "../features/advocates/queries";

function filterAdvocates(list: Advocate[], term: string): Advocate[] {
  const q = term.trim().toLowerCase();
  if (!q) return list;
  return list.filter((a) => {
    const candidates: string[] = [
      a.firstName,
      a.lastName,
      a.city,
      a.degree,
      String(a.yearsOfExperience),
      String(a.phoneNumber),
      ...a.specialties,
    ];
    return candidates.some((c) => c.toLowerCase().includes(q));
  });
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading, isError, error, refetch } = useAdvocatesQuery();

  const filtered = useMemo(
    () => filterAdvocates((data as Advocate[]) || [], searchTerm),
    [data, searchTerm]
  );

  const onReset = () => setSearchTerm("");

  return (
    <div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">
          Solace Advocates
        </h1>
        <p className="text-sm text-slate-600">
          Search and filter our directory of advocates.
        </p>
      </div>

      {isError ? (
        <div className="mt-4">
          <Alert
            variant="error"
            message={(error as Error)?.message || "Failed to load advocates."}
            actionLabel="Retry"
            onAction={() => refetch()}
          />
        </div>
      ) : null}

      <AdvocateSearch
        value={searchTerm}
        onChange={setSearchTerm}
        onReset={onReset}
        isLoading={isLoading}
        resultCount={filtered.length}
      />

      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
        <AdvocateTable
          advocates={filtered}
          isLoading={isLoading}
          onClearSearch={onReset}
        />
      </div>
    </div>
  );
}
