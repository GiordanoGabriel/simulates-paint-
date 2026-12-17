// Catálogo v1 (fácil de trocar por API no futuro)

import { FamilyFilter, PaintColor } from "@/types/simulator";

export const COLOR_FAMILIES: FamilyFilter[] = [
  "Todas",
  "Neutras",
  "Quentes",
  "Frias",
];

export const INITIAL_COLORS: PaintColor[] = [
  { id: "N-001", name: "Neve", code: "N-001", hex: "#f4f4f0", family: "Neutras" },
  { id: "N-014", name: "Algodão", code: "N-014", hex: "#e9e4d8", family: "Neutras" },
  { id: "N-027", name: "Areia Fina", code: "N-027", hex: "#d8cbb2", family: "Neutras" },
  { id: "N-040", name: "Concreto", code: "N-040", hex: "#a7a9a8", family: "Neutras" },
  { id: "N-066", name: "Grafite", code: "N-066", hex: "#4a4f55", family: "Neutras" },
  { id: "N-032", name: "Cinza Névoa", code: "N-032", hex: "#c9cdd0", family: "Neutras" },
  { id: "Q-102", name: "Pêssego Suave", code: "Q-102", hex: "#f2c9a8", family: "Quentes" },
  { id: "Q-118", name: "Terracota", code: "Q-118", hex: "#c0654a", family: "Quentes" },
  { id: "Q-131", name: "Mostarda", code: "Q-131", hex: "#d6a22e", family: "Quentes" },
  { id: "Q-105", name: "Amarelo Manteiga", code: "Q-105", hex: "#f2dc8c", family: "Quentes" },
  { id: "Q-140", name: "Rosé Antigo", code: "Q-140", hex: "#d9a1a1", family: "Quentes" },
  { id: "Q-177", name: "Vinho", code: "Q-177", hex: "#7a2c3a", family: "Quentes" },
  { id: "F-201", name: "Azul Céu", code: "F-201", hex: "#a9cbe3", family: "Frias" },
  { id: "F-228", name: "Azul Petróleo", code: "F-228", hex: "#1f5666", family: "Frias" },
  { id: "F-244", name: "Marinho", code: "F-244", hex: "#243a5e", family: "Frias" },
  { id: "F-260", name: "Verde Menta", code: "F-260", hex: "#b7dcc6", family: "Frias" },
  { id: "F-275", name: "Verde Oliva", code: "F-275", hex: "#6b7646", family: "Frias" },
  { id: "F-290", name: "Verde Floresta", code: "F-290", hex: "#2f5a45", family: "Frias" },
  { id: "F-310", name: "Lavanda", code: "F-310", hex: "#bfb3da", family: "Frias" },
  { id: "F-325", name: "Ameixa", code: "F-325", hex: "#5b3a63", family: "Frias" },
];