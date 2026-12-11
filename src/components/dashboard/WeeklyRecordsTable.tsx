import { formatInteger, safeString } from "@/lib/format";
import type { WeeklyRecord } from "@/lib/sheets/types";

interface WeeklyRecordsTableProps {
  records: WeeklyRecord[];
}

function formatCellValue(value: string | number | null): string {
  if (value === null || value === "") {
    return "—";
  }
  if (typeof value === "number") {
    return formatInteger(value);
  }
  return safeString(value);
}

export function WeeklyRecordsTable({ records }: WeeklyRecordsTableProps) {
  const columns = [
    ...new Set(records.flatMap((record) => Object.keys(record))),
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-neutral-200 text-neutral-600">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-2 py-2 font-medium whitespace-nowrap">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-neutral-100 align-top last:border-0"
            >
              {columns.map((column) => (
                <td key={column} className="px-2 py-2 text-neutral-700 whitespace-nowrap">
                  {formatCellValue(record[column] ?? null)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}