"use client";
import { useMemo, useSyncExternalStore } from "react";
import { defaultTrip, normalizeTrip, type Trip } from "@/lib/trip";
const KEY = "wvw-trip-v1";
const DEFAULT = JSON.stringify(defaultTrip);
let memory: string | null = null;
const listeners = new Set<() => void>();
function snapshot() {
  if (memory !== null) return memory;
  try {
    return window.localStorage.getItem(KEY) ?? DEFAULT;
  } catch {
    return DEFAULT;
  }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const sync = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) {
      memory = null;
      listener();
    }
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
  };
}
function parse(value: string) {
  try {
    return normalizeTrip(JSON.parse(value));
  } catch {
    return normalizeTrip(null);
  }
}
export function updateTrip(change: Partial<Trip> | ((current: Trip) => Trip)) {
  const current = parse(snapshot());
  const next = normalizeTrip(
    typeof change === "function" ? change(current) : { ...current, ...change },
  );
  memory = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    /* Keep this tab usable when storage is blocked. */
  }
  for (const listener of listeners) listener();
}
export function useTrip() {
  const value = useSyncExternalStore(subscribe, snapshot, () => DEFAULT);
  return useMemo(() => parse(value), [value]);
}
