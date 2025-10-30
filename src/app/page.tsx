"use client";

import { useMemo, useState } from "react";
import type { Advocate } from "../features/advocates/types";
import { AdvocateTable } from "../features/advocates/components/AdvocateTable";
import { AdvocateSearch } from "../features/advocates/components/AdvocateSearch";
import { Spinner } from "../components/ui/Spinner";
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

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Solace Advocates</h1>
      <div className="mt-6 space-y-4">
        {isLoading ? <Spinner label="Loading advocates..." /> : null}
        {isError ? (
          <Alert
            variant="error"
            message={(error as Error)?.message || "Failed to load advocates."}
            actionLabel="Retry"
            onAction={() => refetch()}
          />
        ) : null}
        {!isLoading && !isError ? (
          <div className="space-y-6">
            <AdvocateSearch
              value={searchTerm}
              onChange={setSearchTerm}
              onReset={() => setSearchTerm("")}
            />
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
              <AdvocateTable advocates={filtered} />
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
