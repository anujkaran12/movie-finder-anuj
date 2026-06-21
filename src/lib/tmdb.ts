import "server-only";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};

export type TmdbMovieResponse = {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
};

export type TmdbMovieDetails = TmdbMovie & {
  runtime: number | null;
  genres: {
    id: number;
    name: string;
  }[];
};

type TmdbError = Error & {
  status?: number;
};

type TmdbErrorResponse = {
  status_message?: string;
};

type TmdbAuth =
  | {
      kind: "access-token";
      value: string;
    }
  | {
      kind: "api-key";
      value: string;
    };

function getTmdbAuth(): TmdbAuth {
  const accessToken = process.env.TMDB_ACCESS_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim();

  if (accessToken) {
    return { kind: "access-token", value: accessToken };
  }

  if (apiKey) {
    if (apiKey.split(".").length === 3) {
      throw new Error("INVALID_TMDB_API_KEY");
    }

    return { kind: "api-key", value: apiKey };
  }

  throw new Error("MISSING_TMDB_AUTH");
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {},
): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set("language", "en-US");

  const auth = getTmdbAuth();
  const headers = new Headers({ accept: "application/json" });

  if (auth.kind === "access-token") {
    headers.set("Authorization", `Bearer ${auth.value}`);
  } else {
    url.searchParams.set("api_key", auth.value);
  }

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  let response: Response;

  try {
    response = await fetch(url, {
      headers,
      cache: "no-store",
    });
  } catch {
    const error: TmdbError = new Error(
      `Unable to reach TMDB for ${endpoint}. Check your internet connection and try again.`,
    );
    error.status = 502;
    throw error;
  }

  if (!response.ok) {
    let tmdbMessage = "";

    try {
      const body = (await response.json()) as TmdbErrorResponse;
      tmdbMessage = body.status_message ?? "";
    } catch {
      // Use the HTTP status fallback when TMDB does not return JSON.
    }

    const error: TmdbError = new Error(
      tmdbMessage ||
        `TMDB request failed for ${endpoint} with status ${response.status}`,
    );
    error.status = response.status;
    throw error;
  }

  return response.json() as Promise<T>;
}

export function discoverMovies(page: number) {
  return tmdbFetch<TmdbMovieResponse>("/discover/movie", {
    page: String(page),
    include_adult: "false",
    include_video: "false",
    sort_by: "popularity.desc",
  });
}

export function searchMovies(query: string, page: number) {
  return tmdbFetch<TmdbMovieResponse>("/search/movie", {
    query,
    page: String(page),
    include_adult: "false",
  });
}

export function getMovieDetails(id: string) {
  return tmdbFetch<TmdbMovieDetails>(`/movie/${id}`);
}
