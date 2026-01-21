export const REQUIRED_HEADERS = [
    "Item Code",
    "Material",
    "Quantity",
    "Estimated Rate",
    "Supplier 1 (Rate)",
    "Supplier 2 (Rate)",
    "Supplier 3 (Rate)",
    "Supplier 4 (Rate)",
    "Supplier 5 (Rate)",
]

export const SUPPLIER_HEADERS = REQUIRED_HEADERS.filter(h =>
  h.includes("Supplier")
);