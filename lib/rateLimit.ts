// Best-effort, per-instance sliding-window rate limiter.
// Defense-in-depth only: serverless instances don't share memory, so the
// primary control is a Vercel Firewall rate-limit rule on /api/ask
// (see docs/security/README.md, R-01).

const WINDOW_MS = 60_000;
const MAX_REQUESTS = Number(process.env.ASK_RATE_LIMIT_PER_MIN) || 8;
const hits = new Map<string, number[]>();

export function rateLimit(key: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  // Prevent unbounded memory growth
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return { ok: true, retryAfter: 0 };
}
