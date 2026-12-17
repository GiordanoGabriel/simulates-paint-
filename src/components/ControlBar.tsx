// Botões de ação (pintar, remover, limpar, sliders)

"use client";

import { ToolMode } from "@/types/simulator";

interface ControlBarProps {
  mode: ToolMode;
  onModeChange: (mode: ToolMode) => void;
  tolerance: number;
  onToleranceChange: (value: number) => void;
  alpha: number;
  onAlphaChange: (value: number) => void;
  onHoldOriginal: (active: boolean) => void;
  onFileChange: (file: File | undefined) => void;
  onClear: () => void;
  onDownload: () => void;
}

export function ControlBar({
  mode,
  onModeChange,
  tolerance,
  onToleranceChange,
  alpha,
  onAlphaChange,
  onHoldOriginal,
  onFileChange,
  onClear,
  onDownload,
}: ControlBarProps) {
  return (
    <>
      <div className="flex flex-wrap gap-2 items-center mt-3">
        <button
          type="button"
          aria-pressed={mode === "add"}
          onClick={() => onModeChange("add")}
          className="font-semibold text-sm px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer aria-pressed:outline-2 aria-pressed:outline-[var(--ink)]"
        >
          Pintar área
        </button>
        <button
          type="button"
          aria-pressed={mode === "del"}
          onClick={() => onModeChange("del")}
          className="font-semibold text-sm px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer aria-pressed:outline-2 aria-pressed:outline-[var(--ink)]"
        >
          Remover área
        </button>
        <button
          type="button"
          onClick={onClear}
          className="font-semibold text-sm px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer"
        >
          Limpar seleção
        </button>
        <button
          type="button"
          onPointerDown={() => onHoldOriginal(true)}
          onPointerUp={() => onHoldOriginal(false)}
          onPointerLeave={() => onHoldOriginal(false)}
          onPointerCancel={() => onHoldOriginal(false)}
          className="font-semibold text-sm px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer"
        >
          Ver original
        </button>
      </div>

      <div className="flex flex-wrap gap-4 items-center mt-3">
        <label className="text-[13px] text-[var(--mute)] flex items-center gap-2">
          Precisão da seleção
          <input
            type="range"
            min={10}
            max={90}
            value={tolerance}
            onChange={(e) => onToleranceChange(Number(e.target.value))}
            className="w-[130px]"
          />
        </label>
        <label className="text-[13px] text-[var(--mute)] flex items-center gap-2">
          Intensidade
          <input
            type="range"
            min={30}
            max={100}
            value={alpha}
            onChange={(e) => onAlphaChange(Number(e.target.value))}
            className="w-[130px]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2 items-center mt-3">
        <label className="font-semibold text-sm px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer">
          Trocar foto
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => onFileChange(e.target.files?.[0])}
          />
        </label>
        <button
          type="button"
          onClick={onDownload}
          className="font-semibold text-sm px-3 py-2 rounded-lg bg-[var(--btn)] text-[var(--btnt)] border border-[var(--btn)] cursor-pointer"
        >
          Baixar imagem
        </button>
      </div>

      <p className="text-[var(--mute)] text-[13px] mt-2.5">
        Toque em uma parede para selecionar. Se a cor vazar para o teto ou
        móveis, diminua a precisão. Se sobrar parede sem pintar, aumente e toque
        de novo.
      </p>
    </>
  );
}