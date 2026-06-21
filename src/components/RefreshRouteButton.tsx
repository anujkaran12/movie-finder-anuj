"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";

type RefreshRouteButtonProps = {
  label?: string;
};

export default function RefreshRouteButton({
  label = "Try again",
}: RefreshRouteButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 focus:outline-none focus:ring-4 focus:ring-white/15"
    >
      <RefreshCw aria-hidden="true" className="h-4 w-4" />
      {label}
    </button>
  );
}
