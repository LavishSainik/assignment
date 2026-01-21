import type { ColumnConfig } from "../../hooks/useColumnState";

type Props = {
  columns: ColumnConfig[];
  onToggle: (key: string) => void;
};

export default function ColumnControls({ columns, onToggle }: Props) {
  return (
    <div className="mb-4 bg-gray-50 border rounded-lg p-3">
      <p className="text-sm font-medium text-gray-700 mb-2">
        Show / Hide Columns
      </p>

      <div className="flex flex-wrap gap-4">
        {columns.map(col => (
          <label
            key={col.key}
            className="flex items-center gap-2 text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={col.visible}
              onChange={() => onToggle(col.key)}
              className="accent-blue-600"
            />
            {col.label}
          </label>
        ))}
      </div>
    </div>
  );
}
