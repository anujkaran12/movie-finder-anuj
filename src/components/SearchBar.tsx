"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type SearchBarProps = {
  defaultValue: string;
};

export default function SearchBar({ defaultValue }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const normalizedQuery = query.trim();

    if (normalizedQuery === (searchParams.get("query") ?? "")) {
      return;
    }

    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (normalizedQuery) {
        params.set("query", normalizedQuery);
      } else {
        params.delete("query");
      }

      params.delete("page");
      const search = params.toString();
      router.replace(search ? `${pathname}?${search}` : pathname);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [pathname, query, router, searchParams]);

  return (
    <div className="relative w-full max-w-2xl">
      <label className="sr-only" htmlFor="movie-search">
        Search movies by title
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
      />
      <input
        id="movie-search"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for a movie..."
        className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-12 pr-12 text-white outline-none transition placeholder:text-zinc-500 focus:border-white/35 focus:bg-white/[0.07] focus:ring-4 focus:ring-white/10"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
