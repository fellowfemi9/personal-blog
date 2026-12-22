// Offline tests for the read-only MCP server and agent-readable content (ADR-018).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handleMcpMessage, TOOLS, SUPPORTED_PROTOCOL_VERSIONS, RPC, type JsonRpcResponse } from "../lib/mcp.ts";
import { guideMarkdown, storyMarkdown, llmsTxt, llmsFullTxt } from "../lib/agentContent.ts";
import { GUIDES, HEALTH_NOTICE, SITE_URL } from "../lib/guides.ts";
import { searchSections, ALL_SOURCES } from "../lib/retrieval.ts";
import { getAllStories } from "../lib/stories.ts";

let nextId = 1;
const call = (method: string, params?: object) => handleMcpMessage({ jsonrpc: "2.0", id: nextId++, method, params });
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- loosely typed protocol results
const result = (r: JsonRpcResponse | null): Record<string, any> => {
  assert.ok(r && "result" in r, `expected result, got ${JSON.stringify(r)}`);
  return r.result;
};
const errorCode = (r: JsonRpcResponse | null) => {
  assert.ok(r && "error" in r, `expected error, got ${JSON.stringify(r)}`);
  return r.error.code;
};
const toolText = (name: string, args: object = {}) => {
  const res = result(call("tools/call", { name, arguments: args }));
  return { text: res.content[0].text as string, isError: res.isError === true };
};

test("initialize negotiates the protocol version and advertises read-only capabilities", () => {
  for (const v of SUPPORTED_PROTOCOL_VERSIONS) assert.equal(result(call("initialize", { protocolVersion: v })).protocolVersion, v);
  const r = result(call("initialize", { protocolVersion: "1999-01-01", capabilities: {}, clientInfo: { name: "t", version: "0" } }));
  assert.equal(r.protocolVersion, SUPPORTED_PROTOCOL_VERSIONS[0]);
  assert.equal(r.serverInfo.name, "femi9power");
  assert.deepEqual(Object.keys(r.capabilities).sort(), ["prompts", "resources", "tools"]);
  assert.match(r.instructions, /911/);
});

test("notifications and client responses get no reply", () => {
  assert.equal(handleMcpMessage({ jsonrpc: "2.0", method: "notifications/initialized" }), null);
  assert.equal(handleMcpMessage({ jsonrpc: "2.0", id: 7, result: {} }), null);
});

test("malformed messages and unknown methods return JSON-RPC errors", () => {
  assert.equal(errorCode(handleMcpMessage("nope")), RPC.INVALID_REQUEST);
  assert.equal(errorCode(handleMcpMessage({ jsonrpc: "1.0", id: 1, method: "ping" })), RPC.INVALID_REQUEST);
  assert.equal(errorCode(handleMcpMessage({ jsonrpc: "2.0", id: {}, method: "ping" })), RPC.INVALID_REQUEST);
  assert.equal(errorCode(handleMcpMessage({ jsonrpc: "2.0", id: 1, method: "ping", params: [] })), RPC.INVALID_PARAMS);
  assert.equal(errorCode(call("tools/delete")), RPC.METHOD_NOT_FOUND);
  assert.equal(errorCode(call("tools/call", { name: "write_post", arguments: {} })), RPC.INVALID_PARAMS);
  assert.deepEqual(result(call("ping")), {});
});

test("every tool is declared read-only with a closed input schema", () => {
  const listed = result(call("tools/list")).tools;
  assert.deepEqual(listed.map((t: { name: string }) => t.name), TOOLS.map((t) => t.name));
  for (const t of listed) {
    assert.equal(t.annotations.readOnlyHint, true, t.name);
    assert.equal(t.annotations.destructiveHint, false, t.name);
    assert.equal(t.inputSchema.additionalProperties, false, t.name);
  }
});

test("search_guides returns cited excerpts from the right guide, with the health notice", () => {
  const cases: [string, string][] = [
    ["What vaccines do I need while pregnant?", "/posts/hey-pregnant-mama"],
    ["What should I pack in my hospital bag?", "/posts/after-baby"],
    ["safe sleep for a newborn", "/posts/babys-first-year"],
    ["Can I fly with my baby, what about TSA?", "/posts/traveling-with-a-newborn"],
    ["sattvik cooking methods", "/posts/the-sattvik-way-of-eating"],
  ];
  for (const [q, url] of cases) {
    assert.equal(searchSections(q, 1)[0]?.url, url, q);
    const { text, isError } = toolText("search_guides", { query: q, limit: 3 });
    assert.equal(isError, false);
    assert.ok(text.split("\n").includes(`Source: ${SITE_URL}${url}`), q);
    assert.ok(text.endsWith(HEALTH_NOTICE), q);
  }
});

test("search_guides with no match says so instead of returning noise", () => {
  const { text, isError } = toolText("search_guides", { query: "quantum chromodynamics lattice" });
  assert.equal(isError, false);
  assert.match(text, /No Femi9 guide covers this/);
});

test("tool input is validated and errors are reported as tool errors", () => {
  assert.equal(toolText("search_guides", {}).isError, true);
  assert.equal(toolText("search_guides", { query: "   " }).isError, true);
  assert.equal(toolText("search_guides", { query: "x".repeat(501) }).isError, true);
  assert.equal(toolText("search_guides", { query: "sleep", limit: 0 }).isError, true);
  assert.equal(toolText("search_guides", { query: "sleep", limit: 2.5 }).isError, true);
  assert.equal(toolText("get_guide", { slug: "../../etc/passwd" }).isError, true);
  assert.equal(toolText("get_story", { slug: "../package" }).isError, true);
  assert.equal(errorCode(call("tools/call", { name: "get_guide", arguments: "slug" })), RPC.INVALID_PARAMS);
});

test("get_guide and list tools cover every published guide and story", () => {
  assert.equal(GUIDES.length, ALL_SOURCES.length);
  const list = toolText("list_guides").text;
  for (const g of GUIDES) {
    assert.ok(list.includes(g.slug));
    const { text } = toolText("get_guide", { slug: g.slug });
    assert.ok(text.startsWith(`# ${g.title}`));
    assert.match(text, /^## /m, `${g.slug} has headings`);
  }
  const stories = getAllStories();
  assert.ok(stories.length > 0);
  const storyList = toolText("list_stories").text;
  for (const s of stories) {
    assert.ok(storyList.includes(s.slug));
    assert.ok(toolText("get_story", { slug: s.slug }).text.startsWith(`# ${s.title}`));
  }
});

test("resources list and read the same markdown, and reject other URIs", () => {
  const resources = result(call("resources/list")).resources;
  assert.equal(resources.length, GUIDES.length + getAllStories().length);
  for (const r of resources) {
    const c = result(call("resources/read", { uri: r.uri })).contents[0];
    assert.equal(c.mimeType, "text/markdown");
    assert.ok(c.text.length > 100);
  }
  for (const uri of ["https://evil.example/posts/after-baby.md", "file:///etc/passwd", `${SITE_URL}/posts/nope.md`, "https://femi9power.com/posts/after-baby.md", `${SITE_URL}.evil.example/posts/after-baby.md`, `${SITE_URL}/posts/../stories/gypsy.md`])
    assert.equal(errorCode(call("resources/read", { uri })), RPC.RESOURCE_NOT_FOUND);
});

test("ask_femi9 prompt embeds the question and the safety instructions", () => {
  const r = result(call("prompts/get", { name: "ask_femi9", arguments: { question: "Is mango good for me?" } }));
  assert.match(r.messages[0].content.text, /Is mango good for me\?/);
  assert.match(r.messages[0].content.text, /911/);
  assert.equal(errorCode(call("prompts/get", { name: "ask_femi9", arguments: {} })), RPC.INVALID_PARAMS);
});

test("markdown, llms.txt and llms-full.txt are built only from the registry", () => {
  assert.equal(guideMarkdown("not-a-guide"), null);
  assert.equal(storyMarkdown("not-a-story"), null);
  const index = llmsTxt();
  assert.match(index, /^# Femi9 Power\n\n> /);
  const lines = index.split("\n");
  assert.ok(lines.some((l) => l.startsWith(`- [MCP server](${SITE_URL}/mcp):`)));
  for (const g of GUIDES) assert.ok(lines.some((l) => l.startsWith(`- [${g.title}](${SITE_URL}/posts/${g.slug}.md):`)), g.slug);
  const full = llmsFullTxt();
  for (const g of GUIDES) assert.ok(full.includes(`# ${g.title}`));
  assert.ok(!full.includes("You are the friendly"), "assistant system prompt must not leak into agent content");
});

test("the MCP server makes no network or model calls", () => {
  for (const f of ["lib/mcp.ts", "lib/agentContent.ts", "app/mcp/route.ts"]) {
    const src = readFileSync(f, "utf8");
    assert.doesNotMatch(src, /fetch\(|@anthropic-ai|aiGuard|process\.env/, f);
  }
});
