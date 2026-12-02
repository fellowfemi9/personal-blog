// Versioned browser storage for /learn activity progress. Only activity progress is saved,
// only on this device. Every function tolerates missing, corrupt, or unavailable storage.
// Reset removes a single activity key; it never wipes all of the site's storage.

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const STORAGE_KEYS = {
  oneMinute: "femi9.learn.quiz.one-minute",
  sourceDetective: "femi9.learn.quiz.source-detective",
  pack: "femi9.learn.pack",
} as const;

export const STORAGE_VERSION = 1;

/** Returns localStorage if it exists and accepts writes, otherwise null (private mode, disabled, SSR). */
export function getBrowserStore(): KeyValueStore | null {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    const probe = "femi9.learn.__probe__";
    s.setItem(probe, "1");
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

export function loadState<T>(
  store: KeyValueStore | null,
  key: string,
  isValid: (data: unknown) => data is T
): T | null {
  if (!store) return null;
  try {
    const raw = store.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v?: unknown; data?: unknown };
    if (parsed?.v !== STORAGE_VERSION || !isValid(parsed.data)) {
      store.removeItem(key); // stale or corrupt: drop only this activity's key
      return null;
    }
    return parsed.data;
  } catch {
    try { store.removeItem(key); } catch { /* storage unavailable */ }
    return null;
  }
}

export function saveState(store: KeyValueStore | null, key: string, data: unknown): boolean {
  if (!store) return false;
  try {
    store.setItem(key, JSON.stringify({ v: STORAGE_VERSION, data }));
    return true;
  } catch {
    return false; // quota exceeded or storage blocked
  }
}

export function resetState(store: KeyValueStore | null, key: string): void {
  if (!store) return;
  try { store.removeItem(key); } catch { /* storage unavailable */ }
}
