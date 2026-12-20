"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

/** Small data hook with a stable reload function and no client-side filtering. */
export function useApi(path, { auth = false, immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(immediate && path));
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!path) {
      setLoading(false);
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await api(path, { auth });
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [path, auth]);

  useEffect(() => {
    if (!immediate || !path) return undefined;
    const controller = new AbortController();
    // The request starts after the effect body, so state updates stay async.
    Promise.resolve().then(() => {
      if (controller.signal.aborted) return;
      api(path, { auth, signal: controller.signal })
        .then((result) => { if (!controller.signal.aborted) setData(result); })
        .catch((err) => { if (!controller.signal.aborted) setError(err); })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    });
    return () => controller.abort();
  }, [path, auth, immediate]);

  return { data, loading, error, reload: load, setData };
}
