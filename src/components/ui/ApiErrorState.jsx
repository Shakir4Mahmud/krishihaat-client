"use client";

import { RefreshCw, WifiOff } from "lucide-react";

/** A calm, on-brand fallback for failed public data requests. */
export function ApiErrorState({ title = "The fields are quiet right now", message, onRetry }) {
  return (
    <div role="status" aria-live="polite" className="surface status-note px-6 py-10 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
        <WifiOff size={22} />
      </span>
      <p className="eyebrow mt-5">Connection note</p>
      <h3 className="mt-2 font-display text-xl text-forest">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {message || "We could not reach the harvest service. It may still be waking up."}
      </p>
      {onRetry && (
        <button type="button" className="btn-secondary mt-6" onClick={onRetry}>
          <RefreshCw size={15} /> Try again
        </button>
      )}
    </div>
  );
}
