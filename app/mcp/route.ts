// MCP Streamable HTTP endpoint (ADR-018). Stateless, read-only, JSON responses only:
// no sessions, no server-sent events, no model calls. Protocol logic is in lib/mcp.ts.
import { handleMcpMessage, SUPPORTED_PROTOCOL_VERSIONS, RPC } from "@/lib/mcp";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 64 * 1024;
const MAX_BATCH = 20;

// Public, read-only, credential-free data, so any origin may call it (browser-based
// MCP clients and inspectors need CORS). No cookies are read or set.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Max-Age": "86400",
};
const BASE = { ...CORS, "Cache-Control": "no-store" };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...BASE, "Content-Type": "application/json" } });
const rpcError = (code: number, message: string, status: number) =>
  json({ jsonrpc: "2.0", id: null, error: { code, message } }, status);

export async function POST(req: Request) {
  const version = req.headers.get("mcp-protocol-version");
  if (version && !SUPPORTED_PROTOCOL_VERSIONS.includes(version))
    return rpcError(RPC.INVALID_REQUEST, `Unsupported MCP-Protocol-Version. Supported: ${SUPPORTED_PROTOCOL_VERSIONS.join(", ")}`, 400);

  const declared = Number(req.headers.get("content-length"));
  if (declared > MAX_BODY_BYTES) return rpcError(RPC.INVALID_REQUEST, "Request too large", 413);
  const raw = await req.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return rpcError(RPC.INVALID_REQUEST, "Request too large", 413);

  let body: unknown;
  try { body = JSON.parse(raw); } catch { return rpcError(RPC.PARSE, "Parse error", 400); }

  if (Array.isArray(body)) {
    if (!body.length || body.length > MAX_BATCH) return rpcError(RPC.INVALID_REQUEST, "Invalid Request", 400);
    const out = body.map(handleMcpMessage).filter((r) => r !== null);
    return out.length ? json(out) : new Response(null, { status: 202, headers: BASE });
  }
  const res = handleMcpMessage(body);
  return res ? json(res) : new Response(null, { status: 202, headers: BASE });
}

// No server-initiated stream and no sessions to end.
const notAllowed = () => new Response("Method Not Allowed", { status: 405, headers: { ...BASE, Allow: "POST, OPTIONS" } });
export const GET = notAllowed;
export const DELETE = notAllowed;

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
