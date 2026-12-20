"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600">
        <AlertTriangle size={28} />
      </span>
      <p className="eyebrow mt-7">Something went wrong</p>
      <h1 className="mt-3 font-display text-3xl text-forest">We couldn&apos;t load this field</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        The request may have been interrupted. Try again, or head back to the marketplace.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button className="btn-primary" onClick={() => retry()}>Try again</button>
        <Link href="/" className="btn-ghost">Back to home</Link>
      </div>
    </div>
  );
}
