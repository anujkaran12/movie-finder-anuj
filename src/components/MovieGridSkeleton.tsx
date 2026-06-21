export default function MovieGridSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-6"
      aria-label="Loading movies"
      aria-busy="true"
    >
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[2/3] rounded-xl bg-white/10 ring-1 ring-white/5" />
          <div className="mt-3 h-5 w-4/5 rounded bg-white/10" />
          <div className="mt-2 h-4 w-12 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );
}
