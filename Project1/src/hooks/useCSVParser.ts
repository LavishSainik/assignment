import Papa from "papaparse";
import type { TableRow } from "../types/tables";
import { validateHeaders } from "../utils/csvValidation";
import { SUPPLIER_HEADERS } from "../utils/constants";

export function useCSVParser() {
  const parseFile = (file: File): Promise<TableRow[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => {
          try {
            const data = result.data as Record<string, string>[];
            const headers = result.meta.fields || [];

            validateHeaders(headers);

            const rows: TableRow[] = data.map((row, index) => {
              const quantity = Number(row["Quantity"]);
              const estimatedRate = Number(row["Estimated Rate"]);

              if (isNaN(quantity) || isNaN(estimatedRate)) {
                throw new Error(
                  `Invalid numeric value at row ${index + 1}`
                );
              }

              return {
                itemCode: row["Item Code"],
                material: row["Material"],
                quantity,
                estimatedRate,
                suppliers: SUPPLIER_HEADERS.map(name => ({
                  name,
                  rate: row[name] === "" ? null : Number(row[name]),
                })),
              };
            });

            resolve(rows);
          } catch (err) {
            reject(err);
          }
        },
        error: (err) => reject(err),
      });
    });
  };

  return { parseFile };
}
