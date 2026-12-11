/**
 * Two-tier cache (in-memory Map + persistent localStorage with 24h TTL)
 * combined with in-flight Promise deduplication so hover-preloaded requests
 * seamlessly hand off to click navigation with zero duplicate fetches.
 */

const STORAGE_PREFIX = 'cc_v2_';
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_LOCAL_ENTRIES = 60;

const memoryCache = new Map();
const inflightRequests = new Map();

function hasStorage() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function getCached(key) {
  const mem = memoryCache.get(key);
  if (mem && Date.now() < mem.expiresAt) {
    return mem.data;
  }
  if (mem) memoryCache.delete(key);

  if (!hasStorage()) return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() >= parsed.expiresAt) {
      window.localStorage.removeItem(STORAGE_PREFIX + key);
      return null;
    }
    memoryCache.set(key, parsed);
    return parsed.data;
  } catch {
    return null;
  }
}

export function setCached(key, data, ttlMs = DEFAULT_TTL_MS) {
  const entry = {
    data,
    savedAt: Date.now(),
    expiresAt: Date.now() + ttlMs,
  };
  memoryCache.set(key, entry);

  if (!hasStorage()) return;

  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // Evict oldest cache entries on QuotaExceededError and retry once
    try {
      pruneOldestStorageEntries(15);
      window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(entry));
    } catch {
      // Fall back silently to memory cache
    }
  }
}

export function clearCacheByPrefix(prefix) {
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) memoryCache.delete(key);
  }
  if (!hasStorage()) return;
  try {
    const fullPrefix = STORAGE_PREFIX + prefix;
    const toRemove = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(fullPrefix)) toRemove.push(k);
    }
    toRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore storage errors
  }
}

function pruneOldestStorageEntries(countToRemove) {
  if (!hasStorage()) return;
  const entries = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k || !k.startsWith(STORAGE_PREFIX)) continue;
    try {
      const parsed = JSON.parse(window.localStorage.getItem(k) || '{}');
      entries.push({ key: k, savedAt: parsed.savedAt || 0 });
    } catch {
      entries.push({ key: k, savedAt: 0 });
    }
  }
  entries.sort((a, b) => a.savedAt - b.savedAt);
  const removeCount = Math.max(countToRemove, entries.length - MAX_LOCAL_ENTRIES);
  for (let i = 0; i < Math.min(removeCount, entries.length); i++) {
    window.localStorage.removeItem(entries[i].key);
  }
}

/**
 * Fetches with 2-tier caching and in-flight Promise deduplication.
 * If a preload is already running for `key`, callers share that exact Promise!
 */
export async function cachedFetch(key, fetcher, { forceRefresh = false, ttlMs = DEFAULT_TTL_MS } = {}) {
  if (!forceRefresh) {
    const hit = getCached(key);
    if (hit !== null) return hit;

    const existingPromise = inflightRequests.get(key);
    if (existingPromise) return existingPromise;
  }

  const promise = Promise.resolve()
    .then(() => fetcher())
    .then((result) => {
      if (result !== null && result !== undefined) {
        setCached(key, result, ttlMs);
      }
      return result;
    })
    .finally(() => {
      inflightRequests.delete(key);
    });

  inflightRequests.set(key, promise);
  return promise;
}
