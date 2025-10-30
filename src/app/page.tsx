"use client";

import { useEffect, useMemo, useState } from "react";
import { getAdvocates } from "../features/advocates/api";
import type { Advocate } from "../features/advocates/types";
import { AdvocateTable } from "../features/advocates/components/AdvocateTable";
import { AdvocateSearch } from "../features/advocates/components/AdvocateSearch";
import { Spinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";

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
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getAdvocates()
      .then(setAdvocates)
      .catch((err) => {
        console.error("Failed to load advocates", err);
        setError("Failed to load advocates.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () => filterAdvocates(advocates, searchTerm),
    [advocates, searchTerm]
  );

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Solace Advocates</h1>
      <div className="mt-6 space-y-4">
        {loading ? <Spinner label="Loading advocates..." /> : null}
        {error ? (
          <Alert variant="error" message={error} actionLabel="Retry" onAction={load} />
        ) : null}
        {!loading && !error ? (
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
