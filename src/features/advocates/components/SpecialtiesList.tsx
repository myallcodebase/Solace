"use client";

import { Badge } from "../../../components/ui/Badge";

type Props = {
  items: string[];
  itemKeyPrefix?: string;
};

export function SpecialtiesList({ items, itemKeyPrefix }: Props) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((text, idx) => (
        <li key={`${itemKeyPrefix ?? "spec"}-${text}-${idx}`}>
          <Badge variant="sky">{text}</Badge>
        </li>
      ))}
    </ul>
  );
}


