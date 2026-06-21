type ErrorStateProps = {
  message: string;
};

export default function ErrorState({ message }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-14 text-center"
    >
      <h3 className="text-xl font-semibold text-white">
        We couldn&apos;t load the movies
      </h3>
      <p className="mx-auto mt-2 max-w-lg text-zinc-300">{message}</p>
    </div>
  );
}
