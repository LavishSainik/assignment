import { useCallback, useMemo, useState } from 'react'
import type { TreeNode } from '../components/TreeTable/types'

/**
 * Row shape used by the table after flattening
 */
export type VisibleRow = TreeNode & {
  isExpanded: boolean
  hasChildren: boolean
}

/**
 * Manages expand/collapse state and flattens tree for rendering
 */
export function useTreeState(treeData: TreeNode[]) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  /**
   * Toggle expand/collapse for a node
   */
  const toggleNode = useCallback((id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  /**
   * Recursively flatten the tree based on expanded state
   */
  const flattenTree = useCallback(
    (nodes: TreeNode[], result: VisibleRow[]) => {
      for (const node of nodes) {
        const hasChildren = !!node.children?.length
        const isExpanded = expandedIds.has(node.id)

        result.push({
          ...node,
          isExpanded,
          hasChildren
        })

        if (hasChildren && isExpanded) {
          flattenTree(node.children!, result)
        }
      }
    },
    [expandedIds]
  )

  /**
   * Memoized list of visible rows for the table
   */
  const visibleRows = useMemo(() => {
    const result: VisibleRow[] = []
    flattenTree(treeData, result)
    return result
  }, [treeData, flattenTree])

  return {
    visibleRows,
    expandedIds,
    toggleNode
  }
}
