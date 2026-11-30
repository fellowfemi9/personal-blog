// IP rate limiting for /api/ask (R-01, ADR-005, ADR-012).
//
// Primary: Upstash Redis sliding window, shared across all serverless instances.
// Fallback: per-instance in-memory sliding window, used only when Redis isn't configured
// or is unreachable, so an outage never takes Ask Femi9 down. The Vercel Firewall rule
// on /api/ask remains as the platform-level backstop in both cases.

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const LIMIT = Number(process.env.ASK_RATE_LIMIT_PER_HOUR) || 10;
const WINDOW_MS = 60 * 60 * 1000;

export interface LimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number; // epoch ms when the window frees up
  backend: "upstash" | "memory";
}

const redisConfigured = Boolean(
  (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
    (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)
);

const ratelimit = redisConfigured
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(LIMIT, "1 h"),
      prefix: "femi9:ask",
      analytics: false,
    })
  : null;

// In-memory fallback (sliding log)
const hits = new Map<string, number[]>();

function memoryLimit(key: string): LimitResult {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const success = recent.length < LIMIT;
  if (success) recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return {
    success,
    limit: LIMIT,
    remaining: Math.max(0, LIMIT - recent.length),
    reset: (recent[0] ?? now) + WINDOW_MS,
    backend: "memory",
  };
}

export async function checkRateLimit(ip: string): Promise<LimitResult> {
  if (ratelimit) {
    try {
      const r = await ratelimit.limit(ip);
      return { success: r.success, limit: r.limit, remaining: r.remaining, reset: r.reset, backend: "upstash" };
    } catch {
      // Redis unreachable: degrade to per-instance limiting rather than failing the request.
    }
  }
  return memoryLimit(ip);
}
