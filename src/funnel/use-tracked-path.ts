import { useEffect, useState } from "react";
import { appendTrackingToPath, captureTrackingFromUrl } from "@/funnel/tracking";

/** Keep SSR and the first client render identical, then append stored UTMs. */
export function useTrackedPath() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    captureTrackingFromUrl();
    setHydrated(true);
  }, []);

  return (path: string) => (hydrated ? appendTrackingToPath(path) : path);
}
