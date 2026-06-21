import { Suspense } from "react";
import MovieBrowser from "@/components/MovieBrowser";
import MovieGridSkeleton from "@/components/MovieGridSkeleton";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-10 sm:px-8 lg:px-10">
      <header className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-zinc-400">
          Movie Finder
        </p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Find your next great watch.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-zinc-400">
          Browse what&apos;s popular or search TMDB&apos;s movie collection.
        </p>
      </header>

      <div className="flex-1">
        <Suspense
          fallback={
            <section className="mt-[5.5rem]">
              <MovieGridSkeleton />
            </section>
          }
        >
          <MovieBrowser />
        </Suspense>
      </div>

      <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm text-zinc-500">
        Built for Jeevan - Anuj Karan
      </footer>
    </main>
  );
}
