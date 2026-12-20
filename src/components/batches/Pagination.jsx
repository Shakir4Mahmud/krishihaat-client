"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function Pagination({ page = 1, totalPages = 1, total = 0 }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  if (totalPages <= 1) return null;

  const goTo = (next) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(next));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (value) => value === 1 || value === totalPages || Math.abs(value - page) <= 1,
  );

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button className="btn-ghost !px-3 !py-2 disabled:opacity-40" disabled={page <= 1} onClick={() => goTo(page - 1)}>
        <ChevronLeft size={16} /> Previous
      </button>
      {pages.map((value, index) => (
        <span key={value} className="flex items-center gap-2">
          {index > 0 && value - pages[index - 1] > 1 && <span className="text-muted">…</span>}
          <button
            onClick={() => goTo(value)}
            className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
              value === page ? "bg-forest text-white" : "bg-white text-forest border border-line hover:border-leaf"
            }`}
          >
            {value}
          </button>
        </span>
      ))}
      <button className="btn-ghost !px-3 !py-2 disabled:opacity-40" disabled={page >= totalPages} onClick={() => goTo(page + 1)}>
        Next <ChevronRight size={16} />
      </button>
      <p className="w-full text-center text-xs text-muted">{total} harvest batches found</p>
    </nav>
  );
}
