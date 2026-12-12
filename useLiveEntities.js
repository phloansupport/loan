import { useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";

// Re-runs `onChange` whenever one of the named entities changes, so a balance or
// ledger written by a webhook shows up on screen without a manual refresh.
export function useLiveEntities(names, onChange) {
  const handlerRef = useRef(onChange);
  handlerRef.current = onChange;

  const key = names.join(",");

  useEffect(() => {
    if (!key) return undefined;
    let timer = null;
    const bump = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => handlerRef.current?.(), 300);
    };
    const unsubscribes = key
      .split(",")
      .filter(Boolean)
      .map((name) => base44.entities[name]?.subscribe?.(bump))
      .filter(Boolean);

    return () => {
      if (timer) clearTimeout(timer);
      unsubscribes.forEach((off) => {
        try {
          off();
        } catch {
          // Already detached.
        }
      });
    };
  }, [key]);
}