"use client";

import { useState, useMemo } from "react";
import { FamilyFilter, PaintColor } from "@/types/simulator";
import { colorCatalogService } from "@/services/colorCatalogService";
import { useFavorites } from "@/hooks/useFavorites";
import { useColorSimulator } from "@/hooks/useColorSimulator";
import { CanvasStage } from "./CanvasStage";
import { ColorCatalog } from "./ColorCatalog";
import { FavoritesBar } from "./FavoritesBar";
import { PaintCalculator } from "./PaintCalculator";

export function SimulatorApp() {
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>("Todas");
  const [selectedColor, setSelectedColor] = useState<PaintColor | null>(null);

  const allColors = useMemo(() => colorCatalogService.getAll(), []);
  const filteredColors = useMemo(
    () => colorCatalogService.filterByFamily(familyFilter),
    [familyFilter]
  );

  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();
  const simulator = useColorSimulator(selectedColor);

  return (
    <main className="max-w-[1200px] mx-auto px-5 pt-3.5 pb-10 grid grid-cols-1 min-[860px]:grid-cols-[minmax(0,1.5fr)_minmax(300px,1fr)] gap-[18px]">
      <CanvasStage
        canvasRef={simulator.canvasRef}
        hasImage={simulator.hasImage}
        mode={simulator.mode}
        onModeChange={simulator.setMode}
        tolerance={simulator.tolerance}
        onToleranceChange={simulator.setTolerance}
        alpha={simulator.alpha}
        onAlphaChange={simulator.setAlpha}
        onHoldOriginal={simulator.setShowOriginal}
        onFileChange={simulator.handleFileChange}
        onLoadDemo={simulator.loadDemoRoom}
        onCanvasClick={simulator.handleCanvasClick}
        onClear={simulator.clearSelection}
        onDownload={simulator.downloadImage}
      />

      <aside
        aria-label="Catálogo"
        className="bg-[var(--panel)] border border-[var(--line)] rounded-[10px] p-4"
      >
        <ColorCatalog
          colors={filteredColors}
          selectedColor={selectedColor}
          familyFilter={familyFilter}
          onFilterChange={setFamilyFilter}
          onSelectColor={setSelectedColor}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
        <FavoritesBar
          colors={allColors}
          favoriteIds={favoriteIds}
          onSelect={setSelectedColor}
        />
        <PaintCalculator />
      </aside>
    </main>
  );
}