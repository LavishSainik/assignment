type RGB = { r: number; g: number; b: number };

const GREEN: RGB = { r: 34, g: 197, b: 94 };   // tailwind green-500
const YELLOW: RGB = { r: 234, g: 179, b: 8 };  // tailwind yellow-500
const RED: RGB = { r: 239, g: 68, b: 68 };     // tailwind red-500

function interpolate(a: RGB, b: RGB, factor: number): RGB {
  return {
    r: Math.round(a.r + (b.r - a.r) * factor),
    g: Math.round(a.g + (b.g - a.g) * factor),
    b: Math.round(a.b + (b.b - a.b) * factor),
  };
}

export function getHeatmapColor(
  value: number,
  min: number,
  max: number
): string {
  if (min === max) {
    return "rgb(220, 252, 231)"; // neutral green
  }

  const normalized = (value - min) / (max - min);

  let color: RGB;
  if (normalized <= 0.5) {
    color = interpolate(GREEN, YELLOW, normalized * 2);
  } else {
    color = interpolate(YELLOW, RED, (normalized - 0.5) * 2);
  }

  return `rgb(${color.r}, ${color.g}, ${color.b})`;
}
