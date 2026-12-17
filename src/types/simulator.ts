// Interfaces e tipos globais

export type ColorFamily = "Neutras" | "Quentes" | "Frias";
export type FamilyFilter = "Todas" | ColorFamily;
export type ToolMode = "add" | "del";

export interface PaintColor {
  id: string;
  name: string;
  code: string;
  hex: string;
  family: ColorFamily;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface PaintEstimate {
  areaM2: number;
  liters: number;
  coats: number;
  yieldPerLiter: number;
}