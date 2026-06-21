export default function LoadingMovie() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl animate-pulse px-5 py-10 sm:px-8 lg:px-10">
      <div className="h-5 w-32 rounded bg-white/10" />
      <div className="mt-10 grid gap-8 md:grid-cols-[minmax(240px,320px)_1fr] md:gap-12">
        <div className="aspect-[2/3] rounded-2xl bg-white/10" />
        <div className="self-center">
          <div className="h-4 w-28 rounded bg-white/10" />
          <div className="mt-5 h-12 w-3/4 rounded bg-white/10" />
          <div className="mt-6 h-5 w-52 rounded bg-white/10" />
          <div className="mt-12 h-5 w-24 rounded bg-white/10" />
          <div className="mt-4 h-28 rounded bg-white/10" />
        </div>
      </div>
    </main>
  );
}
