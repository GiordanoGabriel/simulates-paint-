// Cálculo de área e litros de tinta

import { PaintEstimate } from "@/types/simulator";

export const DEFAULT_YIELD_M2_PER_LITER = 10;

export function calculatePaintEstimate(
  width: number,
  height: number,
  coats: number,
  yieldPerLiter: number = DEFAULT_YIELD_M2_PER_LITER
): PaintEstimate {
  const safeWidth = Math.max(0, width || 0);
  const safeHeight = Math.max(0, height || 0);
  const safeCoats = Math.max(1, coats || 1);

  const areaM2 = safeWidth * safeHeight;
  const rawLiters = (areaM2 * safeCoats) / yieldPerLiter;
  const liters = Math.ceil(rawLiters * 10) / 10;

  return {
    areaM2,
    liters,
    coats: safeCoats,
    yieldPerLiter,
  };
}

export function formatNumberBR(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace(".", ",");
}