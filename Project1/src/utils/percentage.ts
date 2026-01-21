export function getPercentageDifference(
  supplierRate: number,
  estimatedRate: number
): number | null {
  if (estimatedRate === 0) return null;

  return ((supplierRate - estimatedRate) / estimatedRate) * 100;
}
