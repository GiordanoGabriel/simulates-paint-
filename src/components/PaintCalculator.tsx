// Calculadora de rendimento

"use client";

import { useState } from "react";
import { calculatePaintEstimate, formatNumberBR } from "@/utils/paintCalculator";

export function PaintCalculator() {
  const [width, setWidth] = useState(4);
  const [height, setHeight] = useState(2.7);
  const [coats, setCoats] = useState(2);

  const { areaM2, liters, yieldPerLiter } = calculatePaintEstimate(
    width,
    height,
    coats
  );

  return (
    <div className="mt-5">
      <h2 className="font-display text-[17px] font-semibold mb-2.5">
        Quanta tinta vou precisar?
      </h2>
      <div className="flex flex-wrap gap-2 items-center">
        <label className="text-[13px] text-[var(--mute)] flex items-center gap-2">
          Largura (m)
          <input
            type="number"
            min={1}
            step={0.1}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-[74px] p-1.5 border border-[var(--line)] rounded-lg bg-[var(--panel)] text-[var(--ink)]"
          />
        </label>
        <label className="text-[13px] text-[var(--mute)] flex items-center gap-2">
          Altura (m)
          <input
            type="number"
            min={1}
            step={0.1}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-[74px] p-1.5 border border-[var(--line)] rounded-lg bg-[var(--panel)] text-[var(--ink)]"
          />
        </label>
        <label className="text-[13px] text-[var(--mute)] flex items-center gap-2">
          Demãos
          <input
            type="number"
            min={1}
            max={4}
            value={coats}
            onChange={(e) => setCoats(Number(e.target.value))}
            className="w-[74px] p-1.5 border border-[var(--line)] rounded-lg bg-[var(--panel)] text-[var(--ink)]"
          />
        </label>
      </div>

      <div
        data-testid="paint-estimate-output"
        className="text-sm mt-2.5 p-2.5 border border-dashed border-[var(--line)] rounded-lg"
      >
        Área da parede: <b>{formatNumberBR(areaM2)} m²</b>
        <br />
        Tinta estimada: <b>{formatNumberBR(liters)} litros</b> (rendimento médio
        de {yieldPerLiter} m² por litro em cada demão). Confira o rendimento na
        lata.
      </div>
    </div>
  );
}