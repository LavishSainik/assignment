import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import ColumnControls from "./ColumnControls";
import type { ColumnConfig } from "../../hooks/useColumnState";

type Props = {
  rows: any[];
  columns: ColumnConfig[];
  sort: { key: string | null; direction: "asc" | "desc" | null };
  onSort: (key: string) => void;
  onToggleColumn: (key: string) => void;
};

export default function Table({
  rows,
  columns,
  sort,
  onSort,
  onToggleColumn,
}: Props) {
  return (
    <>
      <ColumnControls columns={columns} onToggle={onToggleColumn} />

      <div className="overflow-auto border rounded-lg">
        <table className="min-w-full border-collapse text-sm">
          <TableHeader
            columns={columns}
            sort={sort}
            onSort={onSort}
          />
          <tbody>
            {rows.map(row => (
              <TableRow
                key={row.itemCode}
                row={row}
                columns={columns}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
