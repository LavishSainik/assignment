import { useMemo } from "react";
import type { TableRow } from "../types/tables";

export function useHeatmap(rows: TableRow[]) {
  return useMemo(() => {
    return rows.map(row => {
      const validRates = row.suppliers
        .map(s => s.rate)
        .filter((r): r is number => r !== null);

      const minRate =
        validRates.length > 0 ? Math.min(...validRates) : 0;
      const maxRate =
        validRates.length > 0 ? Math.max(...validRates) : 0;

      return {
        ...row,
        minRate,
        maxRate,
      };
    });
  }, [rows]);
}
