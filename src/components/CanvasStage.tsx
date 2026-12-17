// Upload, canvas, demo e controles

"use client";

import { RefObject } from "react";
import { ToolMode } from "@/types/simulator";
import { ControlBar } from "./ControlBar";

interface CanvasStageProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  hasImage: boolean;
  mode: ToolMode;
  onModeChange: (mode: ToolMode) => void;
  tolerance: number;
  onToleranceChange: (value: number) => void;
  alpha: number;
  onAlphaChange: (value: number) => void;
  onHoldOriginal: (active: boolean) => void;
  onFileChange: (file: File | undefined) => void;
  onLoadDemo: () => void;
  onCanvasClick: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  onClear: () => void;
  onDownload: () => void;
}

export function CanvasStage({
  canvasRef,
  hasImage,
  mode,
  onModeChange,
  tolerance,
  onToleranceChange,
  alpha,
  onAlphaChange,
  onHoldOriginal,
  onFileChange,
  onLoadDemo,
  onCanvasClick,
  onClear,
  onDownload,
}: CanvasStageProps) {
  return (
    <section
      aria-label="Ambiente"
      className="bg-[var(--panel)] border border-[var(--line)] rounded-[10px] p-4"
    >
      <div className="relative min-h-[260px] flex items-center justify-center bg-[var(--bg)] rounded-lg overflow-hidden">
        {!hasImage && (
          <div className="text-center p-7 text-[var(--mute)]">
            <p className="mb-3">
              <b className="text-[var(--ink)]">Comece com a foto do ambiente</b>
              <br />
              Tire uma foto de frente para a parede, com boa luz.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <label className="font-semibold text-sm px-3 py-2 rounded-lg bg-[var(--btn)] text-[var(--btnt)] border border-[var(--btn)] cursor-pointer">
                Enviar foto
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => onFileChange(e.target.files?.[0])}
                />
              </label>
              <button
                type="button"
                onClick={onLoadDemo}
                className="font-semibold text-sm px-3 py-2 rounded-lg bg-[var(--panel)] text-[var(--ink)] border border-[var(--line)] cursor-pointer"
              >
                Usar ambiente de exemplo
              </button>
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          hidden={!hasImage}
          onClick={onCanvasClick}
          className="max-w-full h-auto block cursor-crosshair touch-manipulation"
        />
      </div>

      {hasImage && (
        <ControlBar
          mode={mode}
          onModeChange={onModeChange}
          tolerance={tolerance}
          onToleranceChange={onToleranceChange}
          alpha={alpha}
          onAlphaChange={onAlphaChange}
          onHoldOriginal={onHoldOriginal}
          onFileChange={onFileChange}
          onClear={onClear}
          onDownload={onDownload}
        />
      )}
    </section>
  );
}