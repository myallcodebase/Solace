"use client";

import type { Advocate } from "../types";

type Props = {
  advocates: Advocate[];
  isLoading?: boolean;
  onClearSearch?: () => void;
};

export function AdvocateTable({ advocates, isLoading, onClearSearch }: Props) {
  return (
    <table className="min-w-full divide-y divide-slate-200 text-sm">
      <caption className="sr-only">Solace advocates directory</caption>
      <thead className="bg-slate-50">
        <tr>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            First Name
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            Last Name
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            City
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            Degree
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            Specialties
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            Years of Experience
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left font-semibold text-slate-700"
          >
            Phone Number
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <tr key={`skeleton-${i}`} className="animate-pulse">
              <td className="px-4 py-3">
                <div className="h-4 w-24 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-28 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-20 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-24 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-32 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-10 rounded bg-slate-200" />
              </td>
              <td className="px-4 py-3">
                <div className="h-4 w-28 rounded bg-slate-200" />
              </td>
            </tr>
          ))}

        {!isLoading && advocates.length === 0 && (
          <tr>
            <td
              colSpan={7}
              className="px-4 py-10 text-center text-sm text-slate-600"
            >
              <div className="mx-auto max-w-md">
                <p className="font-medium">No matches</p>
                <p className="mt-1 text-slate-500">
                  Try a different search term or reset the search.
                </p>
                {onClearSearch ? (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="mt-4 inline-flex items-center rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Clear search
                  </button>
                ) : null}
              </div>
            </td>
          </tr>
        )}

        {!isLoading &&
          advocates.map((advocate) => {
            const baseKey =
              advocate.id ??
              `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;
            return (
              <tr key={baseKey} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700">
                  {advocate.firstName}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {advocate.lastName}
                </td>
                <td className="px-4 py-3 text-slate-700">{advocate.city}</td>
                <td className="px-4 py-3 text-slate-700">{advocate.degree}</td>
                <td className="px-4 py-3 text-slate-700">
                  <ul className="flex flex-wrap gap-1">
                    {advocate.specialties.map((s, i) => (
                      <li
                        key={`${baseKey}-${s}-${i}`}
                        className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {advocate.yearsOfExperience}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {advocate.phoneNumber}
                </td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
}
