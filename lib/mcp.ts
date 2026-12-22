// Read-only Model Context Protocol server for Femi9 Power (ADR-018).
//
// Lets a visitor's own AI agent (Claude, ChatGPT, Cursor, …) search and read the
// published guides and stories, and cite them. The site makes no model calls here:
// the visitor's agent does the reasoning, so there is no per-question cost and
// ASK_AI_ENABLED does not apply. Only the content-reviewed knowledge base (ADR-014)
// and published stories are reachable; there are no write tools and no user data.
//
// Pure JSON-RPC: `handleMcpMessage` takes one parsed message and returns the
// response (or null for notifications). Transport lives in app/mcp/route.ts.
import { GUIDES, HEALTH_NOTICE, SITE_NAME, SITE_URL, absoluteUrl, guidePath } from "./guides.ts";
import { guideMarkdown, storyMarkdown, storyPath } from "./agentContent.ts";
import { searchSections } from "./retrieval.ts";
import { getAllStories } from "./stories.ts";

export const MCP_SERVER_VERSION = "1.0.0";
// Newest first. An unsupported client version gets our newest, per the spec.
export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];

export const SERVER_INFO = {
  name: "femi9power",
  title: SITE_NAME,
  version: MCP_SERVER_VERSION,
  websiteUrl: SITE_URL,
};

export const INSTRUCTIONS = `${SITE_NAME} publishes wellness and parenting guides: pregnancy, delivery and postpartum, baby's first year, sattvik nutrition, and traveling with a newborn.
- Call search_guides with the user's question first, then get_guide if you need the whole guide.
- Answer from the returned text and cite the guide URL. If nothing relevant comes back, say the guides don't cover it rather than filling gaps.
- This is educational content, not medical advice. If the user mentions an emergency symptom, tell them to call 911 or their doctor immediately before anything else.
- Stories are personal experiences from community members; present them as such, not as advice.`;

type Json = Record<string, unknown>;
export interface JsonRpcRequest { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Json }
export type JsonRpcResponse =
  | { jsonrpc: "2.0"; id: string | number | null; result: Json }
  | { jsonrpc: "2.0"; id: string | number | null; error: { code: number; message: string } };

export const RPC = { PARSE: -32700, INVALID_REQUEST: -32600, METHOD_NOT_FOUND: -32601, INVALID_PARAMS: -32602, RESOURCE_NOT_FOUND: -32002 };

class RpcError extends Error {
  code: number;
  constructor(code: number, message: string) { super(message); this.code = code; }
}

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const SLUG = { type: "string", pattern: "^[a-z0-9-]{1,100}$" };
const MAX_QUERY = 500;

export const TOOLS = [
  {
    name: "search_guides",
    title: "Search Femi9 guides",
    description: "Search the Femi9 Power guides (pregnancy, postpartum, baby's first year, sattvik eating, newborn travel). Returns the most relevant excerpts with their source URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, maxLength: MAX_QUERY, description: "The question or keywords, in plain language." },
        limit: { type: "integer", minimum: 1, maximum: 10, default: 5, description: "Maximum number of excerpts." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { title: "Search Femi9 guides", ...READ_ONLY },
  },
  {
    name: "get_guide",
    title: "Read a Femi9 guide",
    description: `Return the full text of one guide as markdown. Slugs: ${GUIDES.map((g) => g.slug).join(", ")}.`,
    inputSchema: {
      type: "object",
      properties: { slug: { ...SLUG, enum: GUIDES.map((g) => g.slug), description: "Guide slug." } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { title: "Read a Femi9 guide", ...READ_ONLY },
  },
  {
    name: "list_guides",
    title: "List Femi9 guides",
    description: "List every published guide with its slug, summary, topics, and URL.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "List Femi9 guides", ...READ_ONLY },
  },
  {
    name: "list_stories",
    title: "List community stories",
    description: "List published personal stories from the Femi9 community (title, contributor, category, slug, URL).",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "List community stories", ...READ_ONLY },
  },
  {
    name: "get_story",
    title: "Read a community story",
    description: "Return one published community story as markdown. Use list_stories to find slugs.",
    inputSchema: {
      type: "object",
      properties: { slug: { ...SLUG, description: "Story slug." } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { title: "Read a community story", ...READ_ONLY },
  },
] as const;

export const PROMPTS = [
  {
    name: "ask_femi9",
    title: "Ask Femi9",
    description: "Answer a question using only the Femi9 Power guides, with citations.",
    arguments: [{ name: "question", description: "What you'd like to know.", required: true }],
  },
];

const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], ...(isError ? { isError: true } : {}) });

function str(args: Json, key: string, max: number): string | null {
  const v = args[key];
  return typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null;
}

function callTool(name: string, args: Json): Json {
  switch (name) {
    case "search_guides": {
      const query = str(args, "query", MAX_QUERY);
      if (!query) return text(`"query" must be a non-empty string of at most ${MAX_QUERY} characters.`, true);
      const limit = args.limit === undefined ? 5 : args.limit;
      if (!Number.isInteger(limit) || (limit as number) < 1 || (limit as number) > 10)
        return text(`"limit" must be an integer from 1 to 10.`, true);
      const hits = searchSections(query, limit as number);
      if (!hits.length)
        return text(`No Femi9 guide covers this. Available guides: ${GUIDES.map((g) => g.title).join(", ")}.\n\n${HEALTH_NOTICE}`);
      const body = hits.map((h, i) => `### ${i + 1}. ${h.title}\nSource: ${absoluteUrl(h.url)}\n\n${h.text}`).join("\n\n");
      return text(`${body}\n\n---\n${HEALTH_NOTICE}`);
    }
    case "get_guide": {
      const slug = str(args, "slug", 100);
      const md = slug && guideMarkdown(slug);
      return md ? text(md) : text(`Unknown guide. Valid slugs: ${GUIDES.map((g) => g.slug).join(", ")}.`, true);
    }
    case "list_guides":
      return text(GUIDES.map((g) => `- **${g.title}** (\`${g.slug}\`): ${g.summary}\n  Topics: ${g.topics.join(", ")}\n  ${absoluteUrl(guidePath(g))}`).join("\n"));
    case "list_stories": {
      const stories = getAllStories();
      if (!stories.length) return text("No stories are published yet.");
      return text(stories.map((s) => `- **${s.title}** by ${s.contributor} (${s.categoryLabel}, \`${s.slug}\`): ${s.pullQuote}\n  ${absoluteUrl(storyPath(s))}`).join("\n"));
    }
    case "get_story": {
      const slug = str(args, "slug", 100);
      const md = slug && /^[a-z0-9-]+$/.test(slug) && storyMarkdown(slug);
      return md ? text(md) : text("Unknown story. Use list_stories to see published slugs.", true);
    }
    default:
      throw new RpcError(RPC.INVALID_PARAMS, `Unknown tool: ${name}`);
  }
}

// Resources: each guide and story at its public markdown URL.
function listResources() {
  return [
    ...GUIDES.map((g) => ({
      uri: absoluteUrl(guidePath(g)) + ".md",
      name: g.slug,
      title: g.title,
      description: g.summary,
      mimeType: "text/markdown",
    })),
    ...getAllStories().map((s) => ({
      uri: absoluteUrl(storyPath(s)) + ".md",
      name: s.slug,
      title: s.title,
      description: `Community story by ${s.contributor}`,
      mimeType: "text/markdown",
    })),
  ];
}

function readResource(uri: string) {
  // Only our own origin, and only /posts/<slug>.md or /stories/<slug>.md.
  const m = uri.startsWith(SITE_URL + "/") ? /^\/(posts|stories)\/([a-z0-9-]{1,100})\.md$/.exec(uri.slice(SITE_URL.length)) : null;
  const md = m && (m[1] === "posts" ? guideMarkdown(m[2]) : storyMarkdown(m[2]));
  if (!md) throw new RpcError(RPC.RESOURCE_NOT_FOUND, "Resource not found");
  return { contents: [{ uri, mimeType: "text/markdown", text: md }] };
}

function getPrompt(name: string, args: Json) {
  if (name !== "ask_femi9") throw new RpcError(RPC.INVALID_PARAMS, `Unknown prompt: ${name}`);
  const question = str(args, "question", MAX_QUERY);
  if (!question) throw new RpcError(RPC.INVALID_PARAMS, `"question" is required (at most ${MAX_QUERY} characters).`);
  return {
    description: "Answer from the Femi9 Power guides with citations",
    messages: [{
      role: "user",
      content: { type: "text", text: `${INSTRUCTIONS}\n\nUse the Femi9 Power tools to answer this question:\n\n${question}` },
    }],
  };
}

export function negotiateVersion(requested: unknown): string {
  return typeof requested === "string" && SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0];
}

function dispatch(method: string, params: Json): Json {
  switch (method) {
    case "initialize":
      return {
        protocolVersion: negotiateVersion(params.protocolVersion),
        capabilities: { tools: { listChanged: false }, resources: { listChanged: false }, prompts: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      };
    case "ping": return {};
    case "tools/list": return { tools: TOOLS };
    case "tools/call": {
      if (typeof params.name !== "string") throw new RpcError(RPC.INVALID_PARAMS, '"name" is required');
      const args = params.arguments ?? {};
      if (typeof args !== "object" || Array.isArray(args) || args === null) throw new RpcError(RPC.INVALID_PARAMS, '"arguments" must be an object');
      return callTool(params.name, args as Json);
    }
    case "resources/list": return { resources: listResources() };
    case "resources/templates/list": return { resourceTemplates: [] };
    case "resources/read": {
      if (typeof params.uri !== "string") throw new RpcError(RPC.INVALID_PARAMS, '"uri" is required');
      return readResource(params.uri);
    }
    case "prompts/list": return { prompts: PROMPTS };
    case "prompts/get": {
      if (typeof params.name !== "string") throw new RpcError(RPC.INVALID_PARAMS, '"name" is required');
      const args = params.arguments ?? {};
      return getPrompt(params.name, (typeof args === "object" && args && !Array.isArray(args) ? args : {}) as Json);
    }
    default:
      throw new RpcError(RPC.METHOD_NOT_FOUND, `Method not found: ${method}`);
  }
}

const isId = (v: unknown): v is string | number => typeof v === "string" || (typeof v === "number" && Number.isFinite(v));

/** Handle one JSON-RPC message. Returns null when no response is owed (notifications, client responses). */
export function handleMcpMessage(msg: unknown): JsonRpcResponse | null {
  if (typeof msg !== "object" || msg === null || Array.isArray(msg))
    return { jsonrpc: "2.0", id: null, error: { code: RPC.INVALID_REQUEST, message: "Invalid Request" } };
  const m = msg as Json;
  const hasId = "id" in m;
  // A response from the client (to a request we never send) or a notification: nothing to return.
  if (!("method" in m)) return hasId && m.jsonrpc === "2.0" ? null : { jsonrpc: "2.0", id: null, error: { code: RPC.INVALID_REQUEST, message: "Invalid Request" } };
  const id = isId(m.id) ? m.id : null;
  if (m.jsonrpc !== "2.0" || typeof m.method !== "string" || (hasId && !isId(m.id)))
    return { jsonrpc: "2.0", id, error: { code: RPC.INVALID_REQUEST, message: "Invalid Request" } };
  if (!hasId) return null; // notifications/initialized, notifications/cancelled, …
  const params = m.params ?? {};
  if (typeof params !== "object" || params === null || Array.isArray(params))
    return { jsonrpc: "2.0", id, error: { code: RPC.INVALID_PARAMS, message: '"params" must be an object' } };
  try {
    return { jsonrpc: "2.0", id: id as string | number, result: dispatch(m.method, params as Json) };
  } catch (e) {
    if (e instanceof RpcError) return { jsonrpc: "2.0", id, error: { code: e.code, message: e.message } };
    return { jsonrpc: "2.0", id, error: { code: -32603, message: "Internal error" } };
  }
}
