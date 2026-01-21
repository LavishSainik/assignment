import { getHeatmapColor } from "../../utils/heatmap";
import { getPercentageDifference } from "../../utils/percentage";

type Props = {
  rate: number | null;
  min: number;
  max: number;
  estimatedRate: number;
};

export default function HeatmapCell({
  rate,
  min,
  max,
  estimatedRate,
}: Props) {
  if (rate === null) {
    return (
      <td className="px-3 py-2 text-center text-gray-400">
        —
      </td>
    );
  }

  const bgColor = getHeatmapColor(rate, min, max);
  const diff = getPercentageDifference(rate, estimatedRate);

  return (
    <td
      className="px-3 py-2 text-right"
      style={{ backgroundColor: bgColor }}
    >
      <div className="font-semibold">{rate}</div>
      {diff !== null && (
        <div
          className={`text-xs ${
            diff > 0 ? "text-red-700" : "text-green-700"
          }`}
        >
          {diff > 0 ? "+" : ""}
          {diff.toFixed(1)}%
        </div>
      )}
    </td>
  );
}
