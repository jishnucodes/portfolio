"use client";

import { useSyncExternalStore } from "react";

function subscribeMediaQuery(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function useFinePointer(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery("(hover: hover) and (pointer: fine)", cb),
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false
  );
}

export function useReducedMotionPref(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery("(prefers-reduced-motion: reduce)", cb),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}
