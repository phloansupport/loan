import { useCallback, useEffect, useRef, useState } from "react";

// Runs `loader` on mount and again whenever the serialized `deps` change.
// The deps are stringified so a freshly created array can never re-trigger it.
export function useZfQuery(loader, deps = []) {
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const result = await loaderRef.current();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const key = JSON.stringify(deps);

  useEffect(() => {
    refresh();
  }, [key, refresh]);

  return { data, loading, error, refresh };
}