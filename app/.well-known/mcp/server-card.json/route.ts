// MCP server card for discovery (proposed .well-known convention, SEP-1649).
import { SERVER_INFO, SUPPORTED_PROTOCOL_VERSIONS, TOOLS, PROMPTS, INSTRUCTIONS } from "@/lib/mcp";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/guides";

export const dynamic = "force-static";

export function GET() {
  const card = {
    version: "1.0",
    protocolVersion: SUPPORTED_PROTOCOL_VERSIONS[0],
    serverInfo: SERVER_INFO,
    description: SITE_DESCRIPTION,
    documentationUrl: absoluteUrl("/agents"),
    transport: { type: "streamable-http", endpoint: absoluteUrl("/mcp") },
    authentication: { required: false, schemes: [] },
    capabilities: { tools: { listChanged: false }, resources: { listChanged: false }, prompts: { listChanged: false } },
    instructions: INSTRUCTIONS,
    tools: TOOLS.map(({ name, title, description }) => ({ name, title, description })),
    prompts: PROMPTS.map(({ name, title, description }) => ({ name, title, description })),
  };
  return Response.json(card, { headers: { "Access-Control-Allow-Origin": "*" } });
}
