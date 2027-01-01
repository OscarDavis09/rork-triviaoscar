export type JsonStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

/** Read JSON from browser storage without allowing malformed or blocked storage to crash the app. */
export function readJsonSafely<T>(storage: Pick<JsonStorage, "getItem">, key: string, fallback: T): T {
  try {
    const raw = storage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Persist JSON and report failure when storage is unavailable or quota/security rules reject the write. */
export function writeJsonSafely(storage: Pick<JsonStorage, "setItem">, key: string, value: unknown): boolean {
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) return false;
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}
