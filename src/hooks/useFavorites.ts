// Estado de cores favoritas (pronto para localStorage/DB)

import { useState, useCallback } from "react";

export function useFavorites(initialIds: string[] = []) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(initialIds);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds]
  );

  return { favoriteIds, toggleFavorite, isFavorite };
}