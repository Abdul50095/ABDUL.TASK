import { useEffect, useState } from "react";

/**
 * Custom hook that behaves like useState but persists the value to
 * localStorage, and reads any existing value back out on first render.
 *
 * @param {string} key - localStorage key to read/write
 * @param {*} initialValue - fallback value if nothing is stored yet
 * @returns {[*, Function]} [value, setValue] — same shape as useState
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.warn(`useLocalStorage: couldn't read "${key}" — using default.`, err);
      return initialValue;
    }
  });

  // Whenever the value changes, write it back to localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`useLocalStorage: couldn't write "${key}".`, err);
    }
  }, [key, value]);

  return [value, setValue];
}
