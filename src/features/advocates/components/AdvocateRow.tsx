"use client";

import type { Advocate } from "../types";
import { TableRow, TableCell } from "../../../components/ui/Table";
import { SpecialtiesList } from "./SpecialtiesList";
import { formatPhone } from "../../../lib/format";

type Props = {
  advocate: Advocate;
};

export function AdvocateRow({ advocate }: Props) {
  return (
    <TableRow className="hover:bg-slate-50">
      <TableCell className="text-slate-700">{advocate.firstName}</TableCell>
      <TableCell className="text-slate-700">{advocate.lastName}</TableCell>
      <TableCell className="text-slate-700">{advocate.city}</TableCell>
      <TableCell className="text-slate-700">{advocate.degree}</TableCell>
      <TableCell className="text-slate-700">
        <SpecialtiesList
          items={advocate.specialties}
          itemKeyPrefix={String(
            advocate.id ??
              `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`
          )}
        />
      </TableCell>
      <TableCell className="text-slate-700">
        {advocate.yearsOfExperience}
      </TableCell>
      <TableCell className="text-slate-700">
        {formatPhone(advocate.phoneNumber)}
      </TableCell>
    </TableRow>
  );
}
