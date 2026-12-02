// ASK_AI_ENABLED gate on /api/ask (ADR-015). Fully offline: the Anthropic SDK, rate limiter,
// and retrieval modules are replaced with counting stubs, so no network or API key is used.
import { test, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import * as nodeModule from "node:module";

type Calls = { providerInit: number; stream: { max_tokens: number }[]; rateLimit: number; retrieve: number };
const g = globalThis as unknown as { __askCalls: Calls };

const STUBS: Record<string, string> = {
  "@anthropic-ai/sdk": `
    export default class Anthropic {
      constructor() { globalThis.__askCalls.providerInit++; }
      messages = { stream: (params) => {
        globalThis.__askCalls.stream.push(params);
        return {
          async *[Symbol.asyncIterator]() { yield { type: "content_block_delta", delta: { type: "text_delta", text: "stub answer" } }; },
          finalMessage: async () => ({ usage: { input_tokens: 1, output_tokens: 1 }, stop_reason: "end_turn" }),
          abort() {},
        };
      } };
    }`,
  "@/lib/rateLimit": `
    export const LIMIT = 20;
    export async function checkRateLimit() {
      globalThis.__askCalls.rateLimit++;
      return { success: true, limit: 20, remaining: 19, reset: Date.now() + 1000, backend: "memory" };
    }`,
  "@/lib/retrieval": `
    export const INSTRUCTIONS = "stub instructions";
    export function retrieve() {
      globalThis.__askCalls.retrieve++;
      return { sources: [{ id: 5, title: "Traveling with a Newborn", url: "/posts/traveling-with-a-newborn" }], context: "stub" };
    }`,
};

const root = new URL("../", import.meta.url);
let POST: (req: Request) => Promise<Response>;

before(async () => {
  const { registerHooks } = nodeModule as unknown as {
    registerHooks: (h: { resolve: (s: string, c: unknown, next: (s: string, c: unknown) => unknown) => unknown }) => void;
  };
  registerHooks({
    resolve(specifier, context, next) {
      if (STUBS[specifier]) return { url: `data:text/javascript,${encodeURIComponent(STUBS[specifier])}`, shortCircuit: true };
      if (specifier.startsWith("@/")) return { url: new URL(`${specifier.slice(2)}.ts`, root).href, shortCircuit: true };
      return next(specifier, context);
    },
  });
  ({ POST } = await import("../app/api/ask/route.ts"));
});

beforeEach(() => {
  g.__askCalls = { providerInit: 0, stream: [], rateLimit: 0, retrieve: 0 };
  delete process.env.ASK_AI_ENABLED;
  delete process.env.ANTHROPIC_API_KEY;
});

function ask(body: unknown = { question: "What should I pack for a flight?" }) {
  return new Request("http://localhost:3000/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json", origin: "http://localhost:3000", host: "localhost:3000" },
    body: JSON.stringify(body),
  });
}

for (const value of [undefined, "", "false", "TRUE", "1", "yes", " true"]) {
  test(`ASK_AI_ENABLED=${JSON.stringify(value)} → fixed response, zero provider/rate-limit/retrieval calls`, async () => {
    if (value !== undefined) process.env.ASK_AI_ENABLED = value;
    const res = await POST(ask());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("X-Ask-Femi9"), "disabled");
    assert.match(await res.text(), /\/learn/);
    assert.deepEqual(g.__askCalls, { providerInit: 0, stream: [], rateLimit: 0, retrieve: 0 });
  });
}

test("disabled: even malformed requests get the fixed response without any work", async () => {
  const res = await POST(new Request("http://x/api/ask", { method: "POST", body: "not json" }));
  assert.equal(res.headers.get("X-Ask-Femi9"), "disabled");
  assert.equal(g.__askCalls.rateLimit + g.__askCalls.providerInit, 0);
});

test('ASK_AI_ENABLED="true" keeps rate limit, validation, and the 350-token cap (stubbed provider)', async () => {
  process.env.ASK_AI_ENABLED = "true";
  const tooLong = await POST(ask({ question: "x".repeat(301) }));
  assert.equal(tooLong.status, 400);
  assert.equal(g.__askCalls.providerInit, 0);

  const res = await POST(ask());
  assert.equal(res.status, 200);
  assert.match(await res.text(), /stub answer/);
  assert.equal(g.__askCalls.rateLimit, 2);
  assert.equal(g.__askCalls.providerInit, 1);
  assert.equal(g.__askCalls.stream[0].max_tokens, 350);
});
