import { applyFloodFillMask } from "@/utils/floodFill";

describe("applyFloodFillMask", () => {
  it("deve preencher pixels de mesma cor e respeitar borda diferente", () => {
    // Imagem 3x1: [branco, branco, preto]
    const data = new Uint8ClampedArray([
      255, 255, 255, 255,
      255, 255, 255, 255,
      0, 0, 0, 255,
    ]);
    const mask = new Uint8Array(3);

    const result = applyFloodFillMask(data, mask, 3, 1, 0, 0, 40, 1);

    expect(Array.from(result)).toEqual([1, 1, 0]);
  });
});