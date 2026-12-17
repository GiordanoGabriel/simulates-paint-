// Algoritmo puro de seleção de parede e pintura com sombras

import { RGB } from "@/types/simulator";

export function applyFloodFillMask(
  data: Uint8ClampedArray,
  mask: Uint8Array,
  width: number,
  height: number,
  startX: number,
  startY: number,
  tolerance: number,
  value: 0 | 1
): Uint8Array {
  const nextMask = new Uint8Array(mask);

  let r0 = 0;
  let g0 = 0;
  let b0 = 0;
  let count = 0;

  for (let j = -2; j <= 2; j++) {
    for (let i = -2; i <= 2; i++) {
      const x = startX + i;
      const y = startY + j;
      if (x < 0 || y < 0 || x >= width || y >= height) continue;
      const k = (y * width + x) * 4;
      r0 += data[k];
      g0 += data[k + 1];
      b0 += data[k + 2];
      count++;
    }
  }

  if (count === 0) return nextMask;

  r0 /= count;
  g0 /= count;
  b0 /= count;

  const l0 = (r0 + g0 + b0) / 3;
  const cr = r0 - l0;
  const cg = g0 - l0;
  const cb = b0 - l0;

  const seen = new Uint8Array(width * height);
  const startIndex = startY * width + startX;
  const stack = [startIndex];
  seen[startIndex] = 1;

  while (stack.length > 0) {
    const p = stack.pop()!;
    const k = p * 4;
    const l = (data[k] + data[k + 1] + data[k + 2]) / 3;

    const dc = Math.hypot(data[k] - l - cr, data[k + 1] - l - cg, data[k + 2] - l - cb);
    const dl = Math.abs(l - l0);

    if (dc * 1.6 + dl * 0.7 > tolerance) continue;

    nextMask[p] = value;

    const x = p % width;
    const y = (p - x) / width;

    if (x > 0 && !seen[p - 1]) {
      seen[p - 1] = 1;
      stack.push(p - 1);
    }
    if (x < width - 1 && !seen[p + 1]) {
      seen[p + 1] = 1;
      stack.push(p + 1);
    }
    if (y > 0 && !seen[p - width]) {
      seen[p - width] = 1;
      stack.push(p - width);
    }
    if (y < height - 1 && !seen[p + width]) {
      seen[p + width] = 1;
      stack.push(p + width);
    }
  }

  return nextMask;
}

export function buildTintedLayer(
  originalData: Uint8ClampedArray,
  mask: Uint8Array,
  width: number,
  height: number,
  targetRgb: RGB,
  alphaPercent: number
): Uint8ClampedArray | null {
  let sumLum = 0;
  let count = 0;
  const totalPixels = width * height;

  for (let p = 0; p < totalPixels; p++) {
    if (mask[p]) {
      const k = p * 4;
      sumLum +=
        originalData[k] * 0.299 +
        originalData[k + 1] * 0.587 +
        originalData[k + 2] * 0.114;
      count++;
    }
  }

  if (count === 0) return null;

  const avgLum = sumLum / count;
  const alpha = alphaPercent / 100;
  const out = new Uint8ClampedArray(totalPixels * 4);

  for (let p = 0; p < totalPixels; p++) {
    if (mask[p]) {
      const k = p * 4;
      const lum =
        originalData[k] * 0.299 +
        originalData[k + 1] * 0.587 +
        originalData[k + 2] * 0.114;
      const factor = Math.min(1.7, Math.max(0.25, lum / avgLum));

      out[k] = Math.min(255, targetRgb.r * factor);
      out[k + 1] = Math.min(255, targetRgb.g * factor);
      out[k + 2] = Math.min(255, targetRgb.b * factor);
      out[k + 3] = 255 * alpha;
    }
  }

  return out;
}