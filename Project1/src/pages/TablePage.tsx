import { useLocation, useNavigate } from "react-router-dom";
import Table from "../components/table/Table";
import { useHeatmap } from "../hooks/useHeatmap";
import { useSort } from "../hooks/useSort";
import { useColumnState } from "../hooks/useColumnState";
import type { TableRow } from "../types/tables";

export default function TablePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const data = state?.data as TableRow[] | undefined;

  if (!data || data.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <p className="mb-4 text-gray-600">
            No data found. Please upload a CSV file.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go to Upload
          </button>
        </div>
      </div>
    );
  }

  const rowsWithHeatmap = useHeatmap(data);
  const { columns, toggleVisibility } = useColumnState();
  const { sortedRows, sort, toggleSort } = useSort(rowsWithHeatmap, columns);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-1">
          Supplier Rate Comparison
        </h1>
        <p className="text-gray-600 mb-6">
          Compare supplier rates with heatmap visualization
        </p>

        <div className="bg-white rounded-xl shadow p-4">
          <Table
            rows={sortedRows}
            columns={columns}
            sort={sort}
            onSort={toggleSort}
            onToggleColumn={toggleVisibility}
          />
        </div>
      </div>
    </div>
  );
}
