import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "@/components/FavoriteButton";
import { getMovieDetails } from "@/lib/tmdb";
import { AlertTriangle, ChevronLeft, RefreshCw } from "lucide-react";

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

function getErrorStatus(error: unknown) {
  return error instanceof Error &&
    "status" in error &&
    typeof error.status === "number"
    ? error.status
    : null;
}

function getErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message.toLowerCase() : "";

  if (
    message.includes("tmdb credentials") ||
    message.includes("tmdb_access_token") ||
    message.includes("tmdb_api_key")
  ) {
    return "Movie data is not configured yet. Please check the TMDB API key in the environment file.";
  }

  if (message.includes("unable to reach tmdb") || message.includes("fetch failed")) {
    return "We could not connect to the movie service. Please check your internet connection and try again.";
  }

  return "Something went wrong while loading this movie. Please try again in a moment.";
}

export async function generateMetadata({
  params,
}: MoviePageProps): Promise<Metadata> {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    return { title: "Movie not found | Movie Finder" };
  }

  return {
    title: "Movie details | Movie Finder",
    description: "View movie details, rating, genres, and synopsis.",
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  let movie;

  try {
    movie = await getMovieDetails(id);
  } catch (error) {
    if (getErrorStatus(error) === 404) {
      notFound();
    }

    return (
      <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-5 py-10 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-white"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          Back to movies
        </Link>

        <section
          role="alert"
          className="mt-16 rounded-xl border border-red-300/15 bg-red-950/20 px-6 py-12 text-center shadow-lg shadow-black/20 sm:px-8"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-200/15 bg-red-400/10 text-red-200">
            <AlertTriangle aria-hidden="true" className="h-6 w-6" />
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-red-100/70">
            Movie details unavailable
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
            This movie could not be loaded
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-zinc-300 sm:text-base">
            {getErrorMessage(error)}
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`/movie/${id}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 focus:outline-none focus:ring-4 focus:ring-white/15"
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              Try again
            </a>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/10"
            >
              Browse movies
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const year = movie.release_date?.slice(0, 4) || "TBA";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "Runtime unavailable";

  return (
    <main className="relative min-h-screen overflow-hidden">
      {movie.backdrop_path && (
        <div className="absolute inset-x-0 top-0 h-[32rem] opacity-50 grayscale">
          <Image
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/80 to-black" />
        </div>
      )}

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-white"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          Back to movies
        </Link>

        <article className="mt-10 grid gap-8 md:grid-cols-[minmax(240px,320px)_1fr] md:gap-12">
          <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl shadow-black/50 ring-1 ring-white/10">
            {movie.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w780${movie.poster_path}`}
                alt={`${movie.title} poster`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-500">
                Poster unavailable
              </div>
            )}
          </div>

          <div className="self-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Movie details
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {movie.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
              <span>{year}</span>
              <span aria-hidden="true">/</span>
              <span>{runtime}</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-white">
                Rating {movie.vote_average.toFixed(1)}
              </span>
            </div>

            {movie.genres.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-zinc-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <FavoriteButton
              movieId={movie.id}
              movieTitle={movie.title}
              showLabel
              className="mt-7 h-12 px-5 font-semibold"
            />

            <section className="mt-9" aria-labelledby="synopsis-heading">
              <h2
                id="synopsis-heading"
                className="text-xl font-semibold text-white"
              >
                Synopsis
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-zinc-300 sm:text-lg">
                {movie.overview || "No synopsis is available for this movie."}
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
