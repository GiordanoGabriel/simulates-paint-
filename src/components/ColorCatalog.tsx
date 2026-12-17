// Filtro por família, grade de cores e cor selecionada

"use client";

import { COLOR_FAMILIES } from "@/data/colors";
import { FamilyFilter, PaintColor } from "@/types/simulator";

interface ColorCatalogProps {
  colors: PaintColor[];
  selectedColor: PaintColor | null;
  familyFilter: FamilyFilter;
  onFilterChange: (family: FamilyFilter) => void;
  onSelectColor: (color: PaintColor) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function ColorCatalog({
  colors,
  selectedColor,
  familyFilter,
  onFilterChange,
  onSelectColor,
  isFavorite,
  onToggleFavorite,
}: ColorCatalogProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span
          className="w-11 h-11 rounded-lg border border-[var(--line)] shrink-0"
          style={{ backgroundColor: selectedColor?.hex ?? "var(--line)" }}
        />
        <div>
          <b className="block font-display text-[17px]">
            {selectedColor ? selectedColor.name : "Nenhuma cor escolhida"}
          </b>
          <span className="text-[var(--mute)] text-[13px]">
            {selectedColor
              ? `Código ${selectedColor.code}`
              : "Escolha uma cor abaixo"}
          </span>
        </div>
      </div>

      <h2 className="font-display text-[17px] font-semibold mb-2.5">
        Catálogo de cores
      </h2>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {COLOR_FAMILIES.map((family) => (
          <button
            key={family}
            type="button"
            aria-pressed={familyFilter === family}
            onClick={() => onFilterChange(family)}
            className="px-2.5 py-1 text-sm font-medium rounded-lg border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] cursor-pointer aria-pressed:outline-2 aria-pressed:outline-[var(--ink)]"
          >
            {family}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5">
        {colors.map((color) => {
          const isSelected = selectedColor?.id === color.id;
          const fav = isFavorite(color.id);
          return (
            <div
              key={color.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => onSelectColor(color)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectColor(color);
                }
              }}
              className="relative border border-[var(--line)] rounded-lg overflow-hidden bg-[var(--panel)] cursor-pointer text-left aria-pressed:outline-[3px] aria-pressed:outline-[var(--ink)] aria-pressed:outline-offset-1"
            >
              <span
                className="block h-16"
                style={{ backgroundColor: color.hex }}
              />
              <span className="block px-2 py-1.5 text-xs leading-tight font-medium">
                {color.name}
                <small className="block text-[var(--mute)] font-normal">
                  {color.code}
                </small>
              </span>
              <button
                type="button"
                aria-label={`Favoritar ${color.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(color.id);
                }}
                className="absolute top-1 right-1 w-[26px] h-[26px] rounded-full bg-white/80 text-[#222] text-[15px] leading-[26px] text-center cursor-pointer"
              >
                {fav ? "♥" : "♡"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}