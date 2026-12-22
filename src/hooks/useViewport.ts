import { useSyncExternalStore } from "react";

/** À garder identique aux media queries des fichiers CSS. */
const MOBILE_QUERY = "(max-width: 950px)";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

export function useViewport() {
  const width = useSyncExternalStore(subscribe, () => window.innerWidth);
  const height = useSyncExternalStore(subscribe, () => window.innerHeight);
  const isMobile = useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE_QUERY).matches);
  return { width, height, isMobile };
}
