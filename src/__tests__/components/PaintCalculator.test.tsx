import { render, screen, fireEvent } from "@testing-library/react";
import { PaintCalculator } from "@/components/PaintCalculator";

describe("PaintCalculator", () => {
  it("deve renderizar o cálculo inicial padrão (4 x 2,7 x 2 demãos)", () => {
    render(<PaintCalculator />);
    const output = screen.getByTestId("paint-estimate-output");
    expect(output).toHaveTextContent("10,8 m²");
    expect(output).toHaveTextContent("2,2 litros");
  });

  it("deve atualizar a estimativa ao alterar largura", () => {
    render(<PaintCalculator />);
    const widthInput = screen.getByLabelText(/Largura/i);
    fireEvent.change(widthInput, { target: { value: "5" } });

    const output = screen.getByTestId("paint-estimate-output");
    expect(output).toHaveTextContent("13,5 m²");
    expect(output).toHaveTextContent("2,7 litros");
  });
});