import { hexToRgb } from "@/utils/color";

describe("hexToRgb", () => {
  it("deve converter cor hexadecimal válida para RGB", () => {
    expect(hexToRgb("#c0654a")).toEqual({ r: 192, g: 101, b: 74 });
    expect(hexToRgb("ffffff")).toEqual({ r: 255, g: 255, b: 255 });
  });

  it("deve lançar erro para hexadecimal inválido", () => {
    expect(() => hexToRgb("#fff")).toThrow("Cor hexadecimal inválida");
  });
});