import { TableRow, TableCell } from "./Table";
import { Skeleton } from "./Skeleton";

type Props = {
  rows?: number;
  columnWidths?: string[]; // tailwind width classes per column
};

export function TableSkeletonRows({
  rows = 6,
  columnWidths = ["w-24", "w-28", "w-20", "w-24", "w-32", "w-10", "w-28"],
}: Props) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={`skeleton-${i}`} className="animate-pulse">
          {columnWidths.map((w, idx) => (
            <TableCell key={`skeleton-cell-${i}-${idx}`}>
              <Skeleton className={`h-4 ${w}`} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
