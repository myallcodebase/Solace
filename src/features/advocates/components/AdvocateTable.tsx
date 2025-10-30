"use client";

import type { Advocate } from "../types";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
  TableCaption,
} from "../../../components/ui/Table";
import { Badge } from "../../../components/ui/Badge";
import { formatPhone } from "../../../lib/format";
import { Skeleton } from "../../../components/ui/Skeleton";

type Props = {
  advocates: Advocate[];
  isLoading?: boolean;
  onClearSearch?: () => void;
};

export function AdvocateTable({ advocates, isLoading, onClearSearch }: Props) {
  return (
    <Table>
      <TableCaption>Solace advocates directory</TableCaption>
      <TableHead>
        <TableRow>
          <TableHeaderCell>First Name</TableHeaderCell>
          <TableHeaderCell>Last Name</TableHeaderCell>
          <TableHeaderCell>City</TableHeaderCell>
          <TableHeaderCell>Degree</TableHeaderCell>
          <TableHeaderCell>Specialties</TableHeaderCell>
          <TableHeaderCell>Years of Experience</TableHeaderCell>
          <TableHeaderCell>Phone Number</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <TableRow key={`skeleton-${i}`} className="animate-pulse">
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-28" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-20" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-24" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-32" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-10" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-28" />
              </TableCell>
            </TableRow>
          ))}

        {!isLoading && advocates.length === 0 && (
          <TableRow>
            <TableCell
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
            </TableCell>
          </TableRow>
        )}

        {!isLoading &&
          advocates.map((advocate) => {
            const baseKey =
              advocate.id ??
              `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;
            return (
              <TableRow key={baseKey} className="hover:bg-slate-50">
                <TableCell className="text-slate-700">
                  {advocate.firstName}
                </TableCell>
                <TableCell className="text-slate-700">
                  {advocate.lastName}
                </TableCell>
                <TableCell className="text-slate-700">
                  {advocate.city}
                </TableCell>
                <TableCell className="text-slate-700">
                  {advocate.degree}
                </TableCell>
                <TableCell className="text-slate-700">
                  <ul className="flex flex-wrap gap-1">
                    {advocate.specialties.map((s, i) => (
                      <li key={`${baseKey}-${s}-${i}`}>
                        <Badge variant="sky">{s}</Badge>
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell className="text-slate-700">
                  {advocate.yearsOfExperience}
                </TableCell>
                <TableCell className="text-slate-700">
                  {formatPhone(advocate.phoneNumber)}
                </TableCell>
              </TableRow>
            );
          })}
      </TableBody>
    </Table>
  );
}
