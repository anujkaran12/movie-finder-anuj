"use client";

import { useSearchParams } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import MovieGrid from "@/components/MovieGrid";
import MovieGridSkeleton from "@/components/MovieGridSkeleton";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import { useMovies } from "@/hooks/useMovies";

function getPage(value: string | null) {
  const page = Number.parseInt(value ?? "1", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

export default function MovieBrowser() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("query") ?? "").trim();
  const page = getPage(searchParams.get("page"));
  const { data, error, isLoading, refetch } = useMovies(query, page);
  const totalPages = data?.total_pages ?? 0;

  return (
    <>
      <SearchBar key={query} defaultValue={query} />

      <section className="mt-10" aria-labelledby="movies-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2
              id="movies-heading"
              className="text-2xl font-semibold text-white"
            >
              {query ? `Results for "${query}"` : "Discover movies"}
            </h2>
            {!isLoading && data && (
              <p className="mt-1 text-sm text-zinc-400">
                {data.total_results.toLocaleString()}{" "}
                {data.total_results === 1 ? "movie" : "movies"} found
              </p>
            )}
          </div>
          {!isLoading && totalPages > 0 && (
            <p className="shrink-0 text-sm text-zinc-400">
              Page {Math.min(page, totalPages)} of {totalPages}
            </p>
          )}
        </div>

        {isLoading ? (
          <MovieGridSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : query && data?.results.length === 0 ? (
          <EmptyState query={query} />
        ) : data ? (
          <MovieGrid movies={data.results} />
        ) : null}

        {!isLoading && !error && data && data.results.length > 0 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            query={query}
          />
        )}
      </section>
    </>
  );
}
