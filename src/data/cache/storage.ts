import { createMMKV } from 'react-native-mmkv';

import { CacheEntry } from './cachePolicy';

const storage = createMMKV({ id: 'wallet-cache' });

export function cacheGet<T>(key: string): CacheEntry<T> | null {
  const raw = storage.getString(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CacheEntry<T>;
  } catch {
    return null;
  }
}

export function cacheSet<T>(key: string, data: T): void {
  const entry: CacheEntry<T> = { data, cachedAt: Date.now() };
  storage.set(key, JSON.stringify(entry));
}

export function cacheDelete(key: string): void {
  storage.remove(key);
}
