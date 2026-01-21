import type { FlatRow } from './types'
import { buildTree } from './utils'
import { useTreeState } from '../../hooks/useTreeState'
import TreeRow from './TreeRow'

type Props = {
  data: FlatRow[]
}

export default function TreeTable({ data }: Props) {
  const treeData = buildTree(data)
  const { visibleRows, toggleNode } = useTreeState(treeData)

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
              Category / Item
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
              Rate
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
              Quantity
            </th>
          </tr>
        </thead>

        <tbody>
          {visibleRows.map(row => (
            <TreeRow
              key={row.id}
              row={row}
              onToggle={toggleNode}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
