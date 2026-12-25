import { useState, useEffect } from "react";
export function useCounter() {
  const [n, set] = useState(0);
  return [n, () => set((x) => x + 1)];
}
export function useToggle() {
  const [on, set] = useState(false);
  return [on, () => set((x) => !x)];
}
export function useLocalStorage(key, initial) {
  const [value, set] = useState(() => {
    try {
      const item = JSON.parse(localStorage.getItem(key));
      return item != null &&
        typeof item === typeof initial &&
        Array.isArray(item) === Array.isArray(initial)
        ? item
        : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Keep in-memory changes in private mode. */
    }
  }, [key, value]);
  return [value, set];
}
export function useDebounce(value, delay = 400) {
  const [result, set] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => set(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return result;
}
function measure() {
  return { width: window.innerWidth, height: window.innerHeight };
}
export function useWindowSize() {
  const [size, set] = useState(measure);
  useEffect(() => {
    function update() {
      set(measure());
    }
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}
export function useFetch(url, retry = 0) {
  const [result, set] = useState({});
  useEffect(() => {
    const controller = new AbortController();
    set({});
    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw Error("HTTP " + res.status);
        const data = await res.json();
        if (!controller.signal.aborted) set({ data });
      } catch (e) {
        if (!controller.signal.aborted) set({ error: e.message });
      }
    }
    load();
    return () => controller.abort();
  }, [url, retry]);
  return result;
}
