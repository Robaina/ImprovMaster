import { useCallback, useEffect, useState } from 'react';

/** Namespaced localStorage keys. */
export const STORAGE_KEYS = {
  theme: 'improv.theme',
  favorites: 'improv.favorites',
  alphabetSettings: 'improv.alphabet',
} as const;

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

/**
 * useState persisted to localStorage. Cross-component sync within the tab is
 * handled with a custom event so two mounted hooks on the same key agree.
 */
export function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readJSON(key, fallback));

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
        try {
          localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* storage full/unavailable — keep in-memory state */
        }
        window.dispatchEvent(new CustomEvent(`improv-storage:${key}`, { detail: resolved }));
        return resolved;
      });
    },
    [key],
  );

  useEffect(() => {
    const onLocal = (e: Event) => setValue((e as CustomEvent<T>).detail);
    const onOtherTab = (e: StorageEvent) => {
      if (e.key === key) setValue(readJSON(key, fallback));
    };
    window.addEventListener(`improv-storage:${key}`, onLocal);
    window.addEventListener('storage', onOtherTab);
    return () => {
      window.removeEventListener(`improv-storage:${key}`, onLocal);
      window.removeEventListener('storage', onOtherTab);
    };
    // fallback is intentionally not a dep: it is a constant per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, set] as const;
}

/* ---- Favorites ---------------------------------------------------------- */

export type Favorite = {
  id: string;
  /** Which feature produced it. */
  kind: 'title' | 'scene';
  /** Display text per language (favorites keep both so they survive a language switch). */
  text: { en: string; es: string };
  savedAt: number;
};

export function useFavorites() {
  const [favorites, setFavorites] = usePersistentState<Favorite[]>(STORAGE_KEYS.favorites, []);

  const add = useCallback(
    (fav: Omit<Favorite, 'id' | 'savedAt'>) => {
      const entry: Favorite = {
        ...fav,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        savedAt: Date.now(),
      };
      setFavorites((prev) => [entry, ...prev]);
      return entry.id;
    },
    [setFavorites],
  );

  const remove = useCallback(
    (id: string) => setFavorites((prev) => prev.filter((f) => f.id !== id)),
    [setFavorites],
  );

  return { favorites, add, remove };
}

/* ---- Theme -------------------------------------------------------------- */

export type Theme = 'dark' | 'light';

export function useTheme() {
  const [theme, setTheme] = usePersistentState<Theme>(STORAGE_KEYS.theme, 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#0f1016' : '#faf9f6');
  }, [theme]);

  return { theme, setTheme };
}
