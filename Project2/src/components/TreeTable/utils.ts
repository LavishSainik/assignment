import type { FlatRow, TreeNode } from './types'

/**
 * Normalizes empty or missing values
 */
const normalize = (value?: string): string =>
  value && value.trim() ? value.trim() : 'Uncategorized'

/**
 * Builds a hierarchical tree from flat rows
 */
export function buildTree(rows: FlatRow[]): TreeNode[] {
  const rootMap = new Map<string, TreeNode>()

  for (const row of rows) {
    const category = normalize(row.category)
    const sub1 = normalize(row.subCategory1)
    const sub2 = normalize(row.subCategory2)

    // LEVEL 0: Category
    let categoryNode = rootMap.get(category)
    if (!categoryNode) {
      categoryNode = {
        id: `cat:${category}`,
        label: category,
        level: 0,
        quantity: 0,
        rate: 0,
        children: []
      }
      rootMap.set(category, categoryNode)
    }

    // LEVEL 1: Sub Category 1
    let sub1Node = categoryNode.children!.find(
      child => child.label === sub1
    )
    if (!sub1Node) {
      sub1Node = {
        id: `sub1:${category}/${sub1}`,
        label: sub1,
        level: 1,
        quantity: 0,
        rate: 0,
        children: []
      }
      categoryNode.children!.push(sub1Node)
    }

    // LEVEL 2: Sub Category 2
    let sub2Node = sub1Node.children!.find(
      child => child.label === sub2
    )
    if (!sub2Node) {
      sub2Node = {
        id: `sub2:${category}/${sub1}/${sub2}`,
        label: sub2,
        level: 2,
        quantity: 0,
        rate: 0,
        children: []
      }
      sub1Node.children!.push(sub2Node)
    }

    // LEVEL 3: Item (Leaf Node)
    const itemNode: TreeNode = {
      id: `item:${category}/${sub1}/${sub2}/${row.itemCode}`,
      label: `${row.itemCode} - ${row.description}`,
      level: 3,
      quantity: row.quantity,
      rate: row.rate
    }

    sub2Node.children!.push(itemNode)
  }

  return calculateAggregates(Array.from(rootMap.values()))
}

/**
 * Recursively calculates quantity sum and weighted rate
 */
function calculateAggregates(nodes: TreeNode[]): TreeNode[] {
  return nodes.map(node => {
    if (!node.children || node.children.length === 0) {
      return node
    }

    const children = calculateAggregates(node.children)

    let totalQuantity = 0
    let weightedRateSum = 0

    for (const child of children) {
      totalQuantity += child.quantity
      weightedRateSum += child.rate * child.quantity
    }

    return {
      ...node,
      children,
      quantity: totalQuantity,
      rate: totalQuantity ? weightedRateSum / totalQuantity : 0
    }
  })
}
