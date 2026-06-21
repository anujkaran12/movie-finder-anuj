import MovieCard from "@/components/MovieCard";
import type { TmdbMovie } from "@/lib/tmdb";

type MovieGridProps = {
  movies: TmdbMovie[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
