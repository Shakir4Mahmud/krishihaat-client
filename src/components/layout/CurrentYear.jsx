"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Keeps the footer year current without reading the clock during prerender. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
