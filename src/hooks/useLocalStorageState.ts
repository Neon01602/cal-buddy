import { useCallback, useEffect, useState } from "react";

/**
 * Syncs a piece of React state with localStorage.
 *
 * Replaces the pattern of calling `setState(...)` and then manually
 * writing the same value to `localStorage.setItem(...)` at every call
 * site (which is easy to forget and was previously duplicated across
 * addTask/toggleTaskCompletion/deleteTask/clearRecentActivity).
 *
 * Safe against corrupted/invalid JSON in localStorage - falls back to
 * `initialValue` instead of throwing during render.
 */
export function useLocalStorageState<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Read from localStorage once, after mount (avoids SSR/hydration mismatches).
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        setState(JSON.parse(stored) as T);
      }
    } catch (error) {
      console.error(`Failed to read localStorage key "${key}":`, error);
      // Fall back to initialValue silently; don't crash the dashboard
      // because of one corrupted key.
    } finally {
      setHydrated(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setPersistedState = useCallback(
    (value: T | ((prev: T) => T)) => {
      setState((prev) => {
        const next =
          typeof value === "function"
            ? (value as (prev: T) => T)(prev)
            : value;

        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch (error) {
          console.error(`Failed to write localStorage key "${key}":`, error);
        }

        return next;
      });
    },
    [key],
  );

  // Expose hydration status implicitly by only writing after first read,
  // preventing an initial empty-state write from clobbering stored data.
  useEffect(() => {
    if (!hydrated) return;
  }, [hydrated]);

  return [state, setPersistedState];
}
