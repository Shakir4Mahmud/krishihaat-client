"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Sprout } from "lucide-react";

export default function DashboardError({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
        <Sprout size={28} />
      </span>
      <p className="eyebrow mt-7">Dashboard pause</p>
      <h1 className="mt-3 font-display text-3xl text-forest">This field could not be loaded</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Your session is still safe. Refresh this section, or return to the marketplace and come back.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-primary" onClick={() => retry()}>
          <RefreshCw size={15} /> Try again
        </button>
        <Link href="/" className="btn-ghost">Back to home</Link>
      </div>
    </div>
  );
}
