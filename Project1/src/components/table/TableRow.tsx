import HeatmapCell from "./HeatmapCell";
import type { ColumnConfig } from "../../hooks/useColumnState";

type Props = {
  row: any;
  columns: ColumnConfig[];
};

export default function TableRow({ row, columns }: Props) {
  let leftOffset = 0;

  return (
    <tr className="border-b hover:bg-gray-50 transition">
      {columns.filter(c => c.visible).map(col => {
        const isFrozen = col.frozen;

        const style = isFrozen
          ? {
              position: "sticky" as const,
              left: leftOffset,
              background: "white",
              zIndex: 10,
            }
          : {};

        if (isFrozen) leftOffset += 160;

        if (col.type === "supplier") {
          const supplier = row.suppliers.find(
            (s: any) => s.name === col.key
          );

          return (
            <HeatmapCell
              key={col.key}
              rate={supplier?.rate ?? null}
              min={row.minRate}
              max={row.maxRate}
              estimatedRate={row.estimatedRate}
            />
          );
        }

        return (
          <td
            key={col.key}
            className={`px-3 py-2 ${
              col.type === "number" ? "text-right" : "text-left"
            }`}
            style={style}
          >
            {row[col.key]}
          </td>
        );
      })}
    </tr>
  );
}
