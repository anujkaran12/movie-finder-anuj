"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

function getFriendlyMessage(message: string) {
  const normalizedMessage = message.toLowerCase();

  if (
    normalizedMessage.includes("tmdb credentials") ||
    normalizedMessage.includes("tmdb_access_token") ||
    normalizedMessage.includes("tmdb_api_key")
  ) {
    return "Movie data is not configured yet. Please check the TMDB API key in the environment file.";
  }

  if (
    normalizedMessage.includes("unable to reach tmdb") ||
    normalizedMessage.includes("fetch failed")
  ) {
    return "We could not connect to the movie service. Please check your internet connection and try again.";
  }

  return "Something went wrong while loading movies. Please try again in a moment.";
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  const friendlyMessage = getFriendlyMessage(message);

  return (
    <section
      role="alert"
      className="rounded-xl border border-red-300/15 bg-red-950/20 px-6 py-12 text-center shadow-lg shadow-black/20"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-200/15 bg-red-400/10 text-red-200">
        <AlertTriangle aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">
        Movies could not be loaded
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-300">
        {friendlyMessage}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex h-11 items-center justify-center gap-2 p-4 rounded-xl border border-white/10 bg-white text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 focus:outline-none focus:ring-4 focus:ring-white/15"
      >
        <RefreshCw aria-hidden="true" className="h-4 w-4" />
        Try again
      </button>
    </section>
  );
}
