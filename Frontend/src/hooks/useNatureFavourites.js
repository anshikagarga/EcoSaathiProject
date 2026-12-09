import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ecosathi_nature_favourites';

const readStoredFavourites = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
};

/**
 * Manages user-bookmarked nature categories in localStorage.
 * Note: This is local device persistence until a backend endpoint is added.
 */
export const useNatureFavourites = () => {
  const [favourites, setFavourites] = useState(readStoredFavourites);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
    } catch (error) {
      console.error('Unable to save nature favourites:', error);
    }
  }, [favourites]);

  const isFavourite = useCallback(
    (slug) => favourites.includes(slug),
    [favourites]
  );

  const toggleFavourite = useCallback((slug) => {
    setFavourites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const clearFavourites = useCallback(() => {
    setFavourites([]);
  }, []);

  return {
    favourites,
    isFavourite,
    toggleFavourite,
    clearFavourites,
  };
};
