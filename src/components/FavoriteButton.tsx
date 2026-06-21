"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

type FavoriteButtonProps = {
  movieId: number;
  movieTitle: string;
  className?: string;
  showLabel?: boolean;
};

export default function FavoriteButton({
  movieId,
  movieTitle,
  className = "",
  showLabel = false,
}: FavoriteButtonProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(movieId);
  const action = favorited ? "Remove from favorites" : "Add to favorites";

  return (
    <button
      type="button"
      onClick={() =>
        favorited ? removeFavorite(movieId) : addFavorite(movieId)
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-black/85 text-white shadow-lg shadow-black/30 backdrop-blur transition hover:scale-105 hover:border-white/30 hover:bg-zinc-900 focus:outline-none focus:ring-4 focus:ring-white/15 ${className}`}
      aria-label={`${action}: ${movieTitle}`}
      aria-pressed={favorited}
      title={action}
    >
      <Heart
        aria-hidden="true"
        className={`h-5 w-5 ${
          favorited ? "fill-white text-white" : "text-zinc-300"
        }`}
      />
      {showLabel && (
        <span>{favorited ? "Favorited" : "Add to favorites"}</span>
      )}
    </button>
  );
}
