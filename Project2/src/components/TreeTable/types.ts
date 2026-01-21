export type FlatRow = {
  category: string
  subCategory1: string
  subCategory2: string
  itemCode: string
  description: string
  quantity: number
  rate: number
}

export type TreeNode = {
  id: string                // unique & stable
  label: string             // display name
  level: number             // 0=Category, 1=SubCat1, 2=SubCat2, 3=Item
  quantity: number          // aggregated or leaf value
  rate: number              // weighted or leaf value
  children?: TreeNode[]     // recursive structure
}

