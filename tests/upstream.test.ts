import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyUpstreamError } from "../lib/upstream.ts";

test("spend cap / rate limit / overload are capacity errors", () => {
  assert.equal(classifyUpstreamError({ status: 429 }), "capacity");
  assert.equal(classifyUpstreamError({ status: 529 }), "capacity");
  assert.equal(classifyUpstreamError({ status: 400, error: { error: { type: "invalid_request_error", message: "You have reached your specified API usage limits." } } }), "capacity");
  assert.equal(classifyUpstreamError({ status: 400, message: "Your credit balance is too low" }), "capacity");
  assert.equal(classifyUpstreamError({ error: { error: { type: "overloaded_error" } } }), "capacity");
});

test("other failures are not mislabeled", () => {
  assert.equal(classifyUpstreamError({ status: 401 }), "other");
  assert.equal(classifyUpstreamError({ status: 400, message: "messages: field required" }), "other");
  assert.equal(classifyUpstreamError(new Error("network")), "other");
});
