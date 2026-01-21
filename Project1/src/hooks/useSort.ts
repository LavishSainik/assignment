import { useState, useMemo } from "react";
import type { TableRow } from "../types/tables";
import type { ColumnConfig } from "./useColumnState";

type SortState = {
  key: string | null;
  direction: "asc" | "desc" | null;
};

export function useSort(
  rows: (TableRow & { minRate: number; maxRate: number })[],
  columns: ColumnConfig[]
) {
  const [sort, setSort] = useState<SortState>({
    key: null,
    direction: null,
  });

  const sortedRows = useMemo(() => {
    if (!sort.key || !sort.direction) return rows;

    const column = columns.find(c => c.key === sort.key);
    if (!column) return rows;

    return [...rows].sort((a, b) => {
      let valA: string | number | null = null;
      let valB: string | number | null = null;

      // ✅ supplier column
      if (column.type === "supplier") {
        valA = a.suppliers.find(s => s.name === column.key)?.rate ?? null;
        valB = b.suppliers.find(s => s.name === column.key)?.rate ?? null;
      }
      // ✅ normal column
      else {
        valA = (a as any)[column.key];
        valB = (b as any)[column.key];
      }

      // Handle nulls
      if (valA === null) return 1;
      if (valB === null) return -1;

      if (typeof valA === "number" && typeof valB === "number") {
        return sort.direction === "asc" ? valA - valB : valB - valA;
      }

      return sort.direction === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
  }, [rows, sort, columns]);

  const toggleSort = (key: string) => {
    setSort(prev => {
      if (prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return { key: null, direction: null };
    });
  };

  return { sortedRows, sort, toggleSort };
}
