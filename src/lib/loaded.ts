"use client";

import { useSyncExternalStore } from "react";

// A tiny shared flag: the intro animations wait until the preloader has lifted.
let loaded = false;
const listeners = new Set<() => void>();

export function markLoaded() {
  if (loaded) return;
  loaded = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useLoaded() {
  return useSyncExternalStore(
    subscribe,
    () => loaded,
    () => false,
  );
}

export function isLoaded() {
  return loaded;
}
