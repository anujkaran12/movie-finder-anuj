type EmptyStateProps = {
  query: string;
};

export default function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-16 text-center">
      <h3 className="text-xl font-semibold text-white">
        No results for &quot;{query}&quot;
      </h3>
      <p className="mt-2 text-zinc-400">
        Check the spelling or try a different movie title.
      </p>
    </div>
  );
}
