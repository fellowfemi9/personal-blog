// Classifies LLM provider failures so users get a helpful message and operators get a
// distinct log event (R-01 / R-07). Capacity = spend cap reached, rate limited, or overloaded.

export type UpstreamKind = "capacity" | "other";

export function classifyUpstreamError(err: unknown): UpstreamKind {
  const e = err as { status?: number; message?: string; error?: { error?: { type?: string; message?: string } } };
  const status = e?.status;
  const type = e?.error?.error?.type ?? "";
  const msg = `${e?.message ?? ""} ${e?.error?.error?.message ?? ""}`.toLowerCase();

  if (status === 429 || status === 529 || status === 402) return "capacity";
  if (type === "rate_limit_error" || type === "overloaded_error") return "capacity";
  // Spend-limit / credit exhaustion can surface as a 400 invalid_request_error
  if (status === 400 && /(spend|usage|credit|billing|limit)/.test(msg)) return "capacity";
  return "other";
}

export const CAPACITY_MESSAGE =
  "Ask Femi9 is taking a quick breather due to high traffic today! You can still explore all the full wellness guides on the homepage.";

export const GENERIC_ERROR_MESSAGE = "Sorry — something went wrong. Please try again in a moment.";
