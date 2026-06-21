import { ArrowLeft, ArrowRight, MoveLeft, MoveRight } from "lucide-react";
import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  query: string;
};

function getHref(page: number, query: string) {
  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `/?${search}` : "/";
}

const linkStyles =
  "inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/10 flex justify-center items-center gap-2";

export default function Pagination({
  currentPage,
  totalPages,
  query,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const safePage = Math.min(currentPage, totalPages);

  return (
    <nav
      className="mt-12 flex items-center justify-between gap-4 border-t border-white/10 pt-6"
      aria-label="Movie results pagination"
    >
      {safePage > 1 ? (
        <Link href={getHref(safePage - 1, query)} className={linkStyles}>
          <ArrowLeft strokeWidth={1}/>
          Previous
        </Link>
      ) : (
        <span
          className={`${linkStyles} cursor-not-allowed opacity-40`}
          aria-disabled="true"
        >
          <ArrowLeft strokeWidth={1}/>
          Previous
        </span>
      )}

      <span className="hidden text-sm text-zinc-500 sm:inline">
        Page {safePage} of {totalPages}
      </span>

      {safePage < totalPages ? (
        <Link href={getHref(safePage + 1, query)} className={linkStyles}>
          Next
          <ArrowRight strokeWidth={1}/>
        </Link>
      ) : (
        <span
          className={`${linkStyles} cursor-not-allowed opacity-40`}
          aria-disabled="true"
        >
          Next
          <ArrowRight strokeWidth={1}/>
        </span>
      )}
    </nav>
  );
}
