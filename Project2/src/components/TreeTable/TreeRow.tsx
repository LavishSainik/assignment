import { ChevronDown, ChevronRight } from 'lucide-react'
import type { VisibleRow } from '../../hooks/useTreeState'

type Props = {
  row: VisibleRow
  onToggle: (id: string) => void
}

export default function TreeRow({ row, onToggle }: Props) {
  const indent = row.level * 20

  return (
    <tr className="group border-b last:border-b-0 hover:bg-gray-50 transition">
      {/* Tree column */}
      <td className="py-3 px-4">
        <div
          className="flex items-center relative"
          style={{ paddingLeft: indent }}
        >
          {/* Vertical guide line */}
          {row.level > 0 && (
            <span
              className="absolute left-0 top-0 bottom-0 w-px bg-gray-200"
              style={{ marginLeft: indent - 10 }}
            />
          )}

          {/* Expand / Collapse */}
          {row.hasChildren ? (
            <button
              onClick={() => onToggle(row.id)}
              className="mr-2 p-1 rounded hover:bg-gray-200 focus:outline-none"
              aria-label="Toggle Row"
            >
              {row.isExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
          ) : (
            <span className="mr-2 w-5" />
          )}

          {/* Label */}
          <span
            className={`text-sm ${
              row.level < 3
                ? 'font-semibold text-gray-800'
                : 'text-gray-700'
            }`}
          >
            {row.label}
          </span>
        </div>
      </td>

      {/* Rate */}
      <td className="py-3 px-4 text-right font-mono text-sm text-gray-700">
        ₹{row.rate.toFixed(2)}
      </td>

      {/* Quantity */}
      <td className="py-3 px-4 text-right font-mono text-sm text-gray-700">
        {row.quantity}
      </td>
    </tr>
  )
}
