"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

/** Small data hook with a stable reload function and no client-side filtering. */
export function useApi(path, { auth = false, immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(immediate));
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!path) return null;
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
    if (immediate) load();
  }, [immediate, load]);

  return { data, loading, error, reload: load, setData };
}
