// Camada de abstração para buscar cores (v1 mock, v2 API)

import { INITIAL_COLORS } from "@/data/colors";
import { FamilyFilter, PaintColor } from "@/types/simulator";

export const colorCatalogService = {
  getAll(): PaintColor[] {
    return INITIAL_COLORS;
  },

  filterByFamily(family: FamilyFilter): PaintColor[] {
    if (family === "Todas") return INITIAL_COLORS;
    return INITIAL_COLORS.filter((color) => color.family === family);
  },
};