"use client";

import { useMemo, useState, useEffect } from "react";
import type { Advocate } from "../features/advocates/types";
import { AdvocateTable } from "../features/advocates/components/AdvocateTable";
import { AdvocateSearch } from "../features/advocates/components/AdvocateSearch";
import { Alert } from "../components/ui/Alert";
import { Pagination } from "../components/ui/Pagination";
import { Select } from "../components/ui/Select";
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
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  // Delegate filtering & pagination to the server via query params
  const { data, isLoading, isError, error, refetch } = useAdvocatesQuery({
    q: searchTerm,
    page,
    pageSize,
  });

  const total = data?.total ?? 0;
  const paged = data?.data ?? [];

  // Reset to page 1 on search term changes (prevents empty pages)
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  const onReset = () => {
    setSearchTerm("");
    setPage(1);
  };
  const onPageChange = (p: number) => setPage(p);
  // Changing page size resets to the first page to stay within range
  const onPageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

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
            message={
              error instanceof Error
                ? error.message
                : "Failed to load advocates."
            }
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
        resultCount={total}
      />

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <label htmlFor="page-size" className="text-xs">
            Rows per page
          </label>
          <Select
            id="page-size"
            value={String(pageSize)}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </div>
        <Pagination
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={onPageChange}
          disabled={isLoading}
        />
      </div>

      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
        <AdvocateTable
          advocates={paged as Advocate[]}
          isLoading={isLoading}
          onClearSearch={onReset}
        />
      </div>

      <div className="mt-4 flex items-center justify-end">
        <Pagination
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={onPageChange}
          disabled={isLoading}
        />
      </div>
    </div>
  );
}
