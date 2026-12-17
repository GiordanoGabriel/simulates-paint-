// Conversão Hex → RGB

import { RGB } from "@/types/simulator";

export function hexToRgb(hex: string): RGB {
  const cleanHex = hex.replace("#", "");
  if (cleanHex.length !== 6) {
    throw new Error(`Cor hexadecimal inválida: ${hex}`);
  }

  return {
    r: parseInt(cleanHex.slice(0, 2), 16),
    g: parseInt(cleanHex.slice(2, 4), 16),
    b: parseInt(cleanHex.slice(4, 6), 16),
  };
}