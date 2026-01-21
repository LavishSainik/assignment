import { useState } from "react";
import { SUPPLIER_HEADERS } from "../utils/constants";

export type ColumnConfig = {
  key: string;
  label: string;
  type: "text" | "number" | "supplier";
  visible: boolean;
  frozen: boolean;
};

export function useColumnState() {
  const [columns, setColumns] = useState<ColumnConfig[]>([
    { key: "itemCode", label: "Item Code", type: "text", visible: true, frozen: false },
    { key: "material", label: "Material", type: "text", visible: true, frozen: false },
    { key: "quantity", label: "Quantity", type: "number", visible: true, frozen: false },
    { key: "estimatedRate", label: "Estimated Rate", type: "number", visible: true, frozen: false },
    ...SUPPLIER_HEADERS.map(h => ({
      key: h,
      label: h,
      type: "supplier" as const,
      visible: true,
      frozen: false,
    })),
  ]);

  const toggleVisibility = (key: string) => {
    setColumns(cols =>
      cols.map(c =>
        c.key === key ? { ...c, visible: !c.visible } : c
      )
    );
  };

  const freezeUntil = (key: string) => {
    let freeze = true;
    setColumns(cols =>
      cols.map(c => {
        if (c.key === key) freeze = false;
        return { ...c, frozen: freeze };
      })
    );
  };

  return { columns, toggleVisibility, freezeUntil };
}
