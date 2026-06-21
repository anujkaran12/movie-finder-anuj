"use client";

import { useEffect, useState } from "react";
import type { TmdbMovieResponse } from "@/lib/tmdb";

type MoviesState = {
  data: TmdbMovieResponse | null;
  error: string | null;
  isLoading: boolean;
};

type ErrorResponse = {
  error?: string;
};

export function useMovies(query: string, page: number) {
  const [state, setState] = useState<MoviesState>({
    data: null,
    error: null,
    isLoading: true,
  });
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovies() {
      setState((current) => ({
        ...current,
        error: null,
        isLoading: true,
      }));

      try {
        const params = new URLSearchParams({ page: String(page) });
        if (query) params.set("query", query);

        const response = await fetch(`/api/movies?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          const body = (await response.json()) as ErrorResponse;
          throw new Error(body.error || `Request failed (${response.status})`);
        }

        const data = (await response.json()) as TmdbMovieResponse;
        setState({ data, error: null, isLoading: false });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setState({
          data: null,
          error:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
          isLoading: false,
        });
      }
    }

    fetchMovies();
    return () => controller.abort();
  }, [page, query, retryCount]);

  function refetch() {
    setRetryCount((count) => count + 1);
  }

  return { ...state, refetch };
}
