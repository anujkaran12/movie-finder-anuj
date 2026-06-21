"use client";

import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import type { TmdbMovie } from "@/lib/tmdb";

type MovieCardProps = {
  movie: TmdbMovie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date?.slice(0, 4) || "TBA";
  const rating = movie.vote_average.toFixed(1);

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-zinc-900 shadow-lg shadow-black/30 ring-1 ring-white/10">
        <Link
          href={`/movie/${movie.id}`}
          prefetch={false}
          className="absolute inset-0"
          aria-label={`View details for ${movie.title}`}
        >
          {movie.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={`${movie.title} poster`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 17vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="flex h-full items-center justify-center px-4 text-center text-sm text-zinc-500">
              Poster unavailable
            </span>
          )}
        </Link>

        <FavoriteButton
          movieId={movie.id}
          movieTitle={movie.title}
          className="absolute left-2 top-2 z-10 h-9 w-9"
        />

        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full border border-white/10 bg-black/85 px-2 py-1 text-xs font-bold text-white backdrop-blur">
          <span className="text-zinc-300" aria-hidden="true">
            Rating
          </span>
          <span>{rating}</span>
          <span className="sr-only">out of 10</span>
        </div>
      </div>

      <div className="mt-3">
        <h3
          className="truncate font-semibold text-zinc-100"
          title={movie.title}
        >
          <Link
            href={`/movie/${movie.id}`}
            prefetch={false}
            className="transition hover:text-white"
          >
            {movie.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-zinc-500">{year}</p>
      </div>
    </article>
  );
}
