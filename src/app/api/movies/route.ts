import type { NextRequest } from "next/server";
import { discoverMovies, searchMovies } from "@/lib/tmdb";
import type { TmdbMovieResponse } from "@/lib/tmdb";

const MOVIES_PER_PAGE = 12;
const TMDB_RESULTS_PER_PAGE = 20;
const TMDB_MAX_PAGE = 500;

type MovieFetcher = (page: number) => Promise<TmdbMovieResponse>;

function getPage(value: string | null) {
  const requestedPage = Number.parseInt(value ?? "1", 10);

  if (!Number.isFinite(requestedPage) || requestedPage < 1) {
    return 1;
  }

  return Math.min(requestedPage, TMDB_MAX_PAGE);
}

async function getMoviesForPage(fetchMovies: MovieFetcher, page: number) {
  const startIndex = (page - 1) * MOVIES_PER_PAGE;
  const tmdbPage = Math.floor(startIndex / TMDB_RESULTS_PER_PAGE) + 1;
  const startInTmdbPage = startIndex % TMDB_RESULTS_PER_PAGE;

  const response = await fetchMovies(tmdbPage);
  const movies = [...response.results];

  if (
    movies.length - startInTmdbPage < MOVIES_PER_PAGE &&
    tmdbPage < response.total_pages &&
    tmdbPage < TMDB_MAX_PAGE
  ) {
    const nextResponse = await fetchMovies(tmdbPage + 1);
    movies.push(...nextResponse.results);
  }

  const totalResults = Math.min(
    response.total_results,
    TMDB_MAX_PAGE * TMDB_RESULTS_PER_PAGE,
  );

  return {
    ...response,
    page,
    results: movies.slice(startInTmdbPage, startInTmdbPage + MOVIES_PER_PAGE),
    total_pages: Math.ceil(totalResults / MOVIES_PER_PAGE),
    total_results: totalResults,
  };
}

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("query") ?? "").trim();
  const page = getPage(request.nextUrl.searchParams.get("page"));

  try {
    const fetchMovies = query
      ? (tmdbPage: number) => searchMovies(query, tmdbPage)
      : discoverMovies;
    const response = await getMoviesForPage(fetchMovies, page);

    return Response.json(response);
  } catch (error) {
    const status =
      error instanceof Error &&
      "status" in error &&
      typeof error.status === "number"
        ? error.status
        : 500;
    const message =
      error instanceof Error && error.message === "MISSING_TMDB_AUTH"
        ? "TMDB credentials are missing. Add TMDB_ACCESS_TOKEN or TMDB_API_KEY to your .env file."
        : error instanceof Error && error.message === "INVALID_TMDB_API_KEY"
          ? "TMDB_API_KEY must be a v3 API key. Put Read Access Tokens in TMDB_ACCESS_TOKEN instead."
          : error instanceof Error
            ? error.message
            : "Unable to fetch movies from TMDB.";

    return Response.json({ error: message }, { status });
  }
}
