import { useEffect } from "react";
import { zfAutoSync } from "@/lib/server-fns";

const INTERVAL_MS = 60000;

/**
 * Pulls the PayMongo wallet once a minute while the console is open, so the
 * balance on screen never drifts. Direct API calls only — no integration credits.
 */
export default function useAutoSync() {
  useEffect(() => {
    let stopped = false;

    const tick = async () => {
      if (stopped || document.visibilityState === "hidden") return;
      try {
        await zfAutoSync();
      } catch {
        // A missed minute is not a failed payment; the next tick retries.
      }
    };

    const timer = setInterval(tick, INTERVAL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, []);
}