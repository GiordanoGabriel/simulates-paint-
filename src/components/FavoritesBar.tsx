// Lista de favoritas

"use client";

import { PaintColor } from "@/types/simulator";

interface FavoritesBarProps {
  colors: PaintColor[];
  favoriteIds: string[];
  onSelect: (color: PaintColor) => void;
}

export function FavoritesBar({
  colors,
  favoriteIds,
  onSelect,
}: FavoritesBarProps) {
  const favorites = colors.filter((c) => favoriteIds.includes(c.id));

  return (
    <div className="mt-5">
      <h2 className="font-display text-[17px] font-semibold mb-2.5">
        Minhas favoritas
      </h2>
      <div className="flex gap-1.5 flex-wrap min-h-[30px]">
        {favorites.length === 0 ? (
          <span className="text-[13px] text-[var(--mute)]">
            Toque no coração de uma cor para guardar.
          </span>
        ) : (
          favorites.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelect(color)}
              title={color.name}
              aria-label={color.name}
              style={{ backgroundColor: color.hex }}
              className="w-[34px] h-[34px] rounded-md border border-[var(--line)] cursor-pointer"
            />
          ))
        )}
      </div>
    </div>
  );
}