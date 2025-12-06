type CacheEntry<T> = { value: T; expiresAt: number };

const cache = new Map<string, CacheEntry<any>>();

export const cacheGet = <T>(key: string): T | null => {
  const e = cache.get(key);
  if (!e) return null;
  if (Date.now() > e.expiresAt) {
    cache.delete(key);
    return null;
  }
  return e.value as T;
};

export const cacheSet = <T>(key: string, value: T, ttlMs = 1000 * 60 * 60) => {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
};

// Simple in-memory rate limiter per tenant: counts requests in window
const rateMap = new Map<string, { count: number; resetAt: number }>();

export const allowRequest = (
  tenantId: string,
  limit = 50,
  windowMs = 1000 * 60 * 60,
) => {
  const now = Date.now();
  const entry = rateMap.get(tenantId);
  if (!entry || now > entry.resetAt) {
    rateMap.set(tenantId, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
};
