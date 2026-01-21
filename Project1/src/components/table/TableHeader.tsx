import type { ColumnConfig } from "../../hooks/useColumnState";

type Props = {
  columns: ColumnConfig[];
  sort: { key: string | null; direction: "asc" | "desc" | null };
  onSort: (key: string) => void;
};

export default function TableHeader({ columns, sort, onSort }: Props) {
  let leftOffset = 0;

  return (
    <thead className="bg-gray-100 sticky top-0 z-20">
      <tr>
        {columns.filter(c => c.visible).map(col => {
          const isFrozen = col.frozen;
          const isSorted = sort.key === col.key;

          const style = isFrozen
            ? {
                position: "sticky" as const,
                left: leftOffset,
                zIndex: 30,
                background: "#f3f4f6",
              }
            : {};

          if (isFrozen) leftOffset += 160;

          return (
            <th
              key={col.key}
              onClick={() => onSort(col.key)}
              className="px-3 py-3 text-left font-semibold text-gray-700 cursor-pointer border-r hover:bg-gray-200 whitespace-nowrap"
              style={style}
            >
              <span className="flex items-center gap-1">
                {col.label}
                {isSorted && (
                  <span className="text-xs text-gray-500">
                    {sort.direction === "asc" ? "▲" : "▼"}
                  </span>
                )}
              </span>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
