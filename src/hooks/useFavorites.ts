"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "favorites";
const FAVORITES_CHANGED_EVENT = "favorites-changed";

function readFavorites(): number[] {
  try {
    const storedValue = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

    if (!Array.isArray(storedValue)) {
      return [];
    }

    return [
      ...new Set(
        storedValue.filter(
          (movieId): movieId is number =>
            typeof movieId === "number" && Number.isInteger(movieId),
        ),
      ),
    ];
  } catch {
    return [];
  }
}

function writeFavorites(movieIds: number[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movieIds));
  window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const syncFavorites = () => setFavorites(readFavorites());
    const initialSync = window.setTimeout(syncFavorites, 0);

    window.addEventListener("storage", syncFavorites);
    window.addEventListener(FAVORITES_CHANGED_EVENT, syncFavorites);

    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("storage", syncFavorites);
      window.removeEventListener(FAVORITES_CHANGED_EVENT, syncFavorites);
    };
  }, []);

  function addFavorite(movieId: number) {
    const currentFavorites = readFavorites();

    if (!currentFavorites.includes(movieId)) {
      writeFavorites([...currentFavorites, movieId]);
    }
  }

  function removeFavorite(movieId: number) {
    writeFavorites(readFavorites().filter((id) => id !== movieId));
  }

  function isFavorite(movieId: number) {
    return favorites.includes(movieId);
  }

  return { addFavorite, removeFavorite, isFavorite };
}
