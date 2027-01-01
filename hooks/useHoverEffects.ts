import { useSyncExternalStore } from "react";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

/** True when the visitor uses a mouse and has not asked for reduced motion. */
export const useHoverEffects = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
