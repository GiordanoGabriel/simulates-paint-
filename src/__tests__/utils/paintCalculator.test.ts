import { calculatePaintEstimate, formatNumberBR } from "@/utils/paintCalculator";

describe("calculatePaintEstimate", () => {
  it("deve calcular área e litros corretamente para 2 demãos", () => {
    const result = calculatePaintEstimate(4, 2.7, 2);
    expect(result.areaM2).toBeCloseTo(10.8);
    expect(result.liters).toBe(2.2);
  });

  it("deve tratar valores negativos como zero", () => {
    const result = calculatePaintEstimate(-5, 3, 2);
    expect(result.areaM2).toBe(0);
    expect(result.liters).toBe(0);
  });

  it("deve formatar número com vírgula no padrão BR", () => {
    expect(formatNumberBR(10.8)).toBe("10,8");
  });
});