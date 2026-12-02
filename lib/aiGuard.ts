// Shared request guard and streaming for the Fit AI and Yoga AI endpoints (ADR-016).
// Same order and controls as /api/ask: off switch → rate limit → same-site origin →
// body size → JSON parse. The provider client is created only after every check passes.
// /api/ask keeps its own reviewed implementation and is intentionally not refactored here.

import Anthropic from "@anthropic-ai/sdk";
import { isAskAiEnabled, AI_FEATURES_DISABLED_MESSAGE } from "@/lib/askConfig";
import { checkRateLimit, LIMIT } from "@/lib/rateLimit";
import { classifyUpstreamError, CAPACITY_MESSAGE, GENERIC_ERROR_MESSAGE } from "@/lib/upstream";

const MAX_BODY_BYTES = 2_000;

export type Svc = "api/fit-ai" | "api/yoga-ai";

export function logEvent(svc: Svc, event: string, data: Record<string, unknown> = {}) {
  // Metadata only: never logs user input, profile values, or full IPs (R-07).
  console.log(JSON.stringify({ ts: new Date().toISOString(), svc, event, ...data }));
}

function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

type GuardResult =
  | { ok: false; response: Response }
  | { ok: true; body: unknown; rlHeaders: Record<string, string> };

export async function guardAiRequest(req: Request, svc: Svc): Promise<GuardResult> {
  // ADR-015/016: checked before any other work, including rate-limit service calls.
  if (!isAskAiEnabled()) {
    logEvent(svc, "disabled");
    return {
      ok: false,
      response: new Response(AI_FEATURES_DISABLED_MESSAGE, {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Femi9-AI": "disabled" },
      }),
    };
  }

  // R-01: shares the per-IP hourly budget with Ask Femi9
  const rl = await checkRateLimit(clientIp(req));
  const rlHeaders = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rl.reset / 1000)),
  };
  if (!rl.success) {
    logEvent(svc, "rejected", { reason: "rate_limit", backend: rl.backend });
    return {
      ok: false,
      response: Response.json(
        { error: `You've reached the limit of ${LIMIT} AI requests per hour. Please browse the guides or check back shortly!` },
        { status: 429, headers: { ...rlHeaders, "Retry-After": String(Math.max(1, Math.ceil((rl.reset - Date.now()) / 1000))) } }
      ),
    };
  }

  if (!isAllowedOrigin(req)) {
    logEvent(svc, "rejected", { reason: "origin" });
    return { ok: false, response: new Response("Forbidden", { status: 403 }) };
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    logEvent(svc, "rejected", { reason: "body_too_large", bytes: raw.length });
    return { ok: false, response: new Response("Request too large", { status: 413 }) };
  }
  try {
    return { ok: true, body: JSON.parse(raw), rlHeaders };
  } catch {
    logEvent(svc, "rejected", { reason: "invalid_json" });
    return { ok: false, response: new Response("Invalid request", { status: 400 }) };
  }
}

let client: Anthropic | null = null;

interface StreamOptions {
  req: Request;
  svc: Svc;
  started: number;
  rlHeaders: Record<string, string>;
  params: Anthropic.MessageCreateParamsNonStreaming;
  disclaimer: string; // appended in code, not left to the model (R-11 pattern)
}

export function streamAnswer({ req, svc, started, rlHeaders, params, disclaimer }: StreamOptions): Response {
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const stream = client.messages.stream(params, { signal: req.signal });

  const readable = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      let outputChars = 0;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            outputChars += event.delta.text.length;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        controller.enqueue(encoder.encode(disclaimer));
        logEvent(svc, "answered", {
          ms: Date.now() - started,
          out_chars: outputChars,
          in_tokens: final.usage.input_tokens,
          out_tokens: final.usage.output_tokens,
          stop: final.stop_reason,
        });
      } catch (err) {
        const aborted = req.signal.aborted;
        const kind = aborted ? undefined : classifyUpstreamError(err);
        logEvent(svc, aborted ? "client_aborted" : kind === "capacity" ? "upstream_capacity" : "upstream_error", {
          ms: Date.now() - started,
          status: aborted ? undefined : (err as { status?: number })?.status,
        });
        // Never forward raw provider error text to the browser.
        if (!aborted) {
          const msg = kind === "capacity" ? CAPACITY_MESSAGE : GENERIC_ERROR_MESSAGE;
          controller.enqueue(encoder.encode(outputChars ? `\n\n${msg}` : msg));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...rlHeaders },
  });
}
