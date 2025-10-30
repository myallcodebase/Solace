"use client";

import type { Advocate } from "../types";

type Props = {
  advocates: Advocate[];
};

export function AdvocateTable({ advocates }: Props) {
  return (
    <table className="w-full table-auto">
      <thead className="bg-gray-50">
        <tr>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            First Name
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            Last Name
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            City
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            Degree
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            Specialties
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            Years
          </th>
          <th
            scope="col"
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
          >
            Phone
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {advocates.map((advocate) => {
          const baseKey =
            advocate.id ??
            `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;
          return (
            <tr key={baseKey} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.firstName}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.lastName}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.city}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.degree}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                <div className="flex flex-wrap gap-1">
                  {advocate.specialties.map((s) => (
                    <span
                      key={`${baseKey}-${s}`}
                      className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.yearsOfExperience}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {advocate.phoneNumber}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
