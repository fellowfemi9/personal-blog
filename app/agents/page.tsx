import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import { HEALTH_NOTICE, absoluteUrl } from "@/lib/guides";
import { TOOLS } from "@/lib/mcp";

export const metadata: Metadata = {
  title: "Use Femi9 with your AI agent | Femi9 Power",
  description: "Connect Claude, ChatGPT, Cursor, VS Code, or Claude Code to the Femi9 Power guides through a free, read-only MCP server.",
  alternates: { canonical: "/agents" },
};

const MCP_URL = absoluteUrl("/mcp");

const CLIENTS: { name: string; steps: string; code?: string }[] = [
  {
    name: "Claude (web, desktop, mobile)",
    steps: "Open Settings → Connectors → Add custom connector. Name it “Femi9 Power” and paste the server URL. No sign-in is needed.",
    code: MCP_URL,
  },
  {
    name: "ChatGPT",
    steps: "In Settings → Apps & Connectors, turn on developer mode under Advanced, then create a connector with the server URL and no authentication.",
    code: MCP_URL,
  },
  {
    name: "Claude Code",
    steps: "Run this in your terminal:",
    code: `claude mcp add --transport http femi9 ${MCP_URL}`,
  },
  {
    name: "Cursor",
    steps: "Add this to ~/.cursor/mcp.json:",
    code: JSON.stringify({ mcpServers: { femi9: { url: MCP_URL } } }, null, 2),
  },
  {
    name: "VS Code (Copilot agent mode)",
    steps: "Add this to .vscode/mcp.json:",
    code: JSON.stringify({ servers: { femi9: { type: "http", url: MCP_URL } } }, null, 2),
  },
];

const EXAMPLES = [
  "Using Femi9, what should I pack in my hospital bag?",
  "Ask Femi9 which vaccines are recommended during pregnancy, and cite the guide.",
  "Search the Femi9 guides for tips on flying with a newborn.",
  "What does Femi9 say about safe sleep for a baby?",
];

const card = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" };
const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

export default function AgentsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "linear-gradient(135deg, #0a0414 0%, #130828 50%, #0a0414 100%)" }}>
      <PageHeader title="Use Femi9 with your AI" accent="text-violet-300" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <section className="text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5" style={{ background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)" }}>
            🤖
          </div>
          <h1 className="text-white font-black text-2xl sm:text-3xl mb-3" style={serif}>Talk to Femi9 through your own AI agent</h1>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Femi9 Power runs a free <strong className="text-white/80">MCP server</strong>. Connect it once, and your assistant can
            search the guides and answer with links back to the source. It&apos;s read-only and needs no account. It only receives
            the search terms your assistant sends, and the site doesn&apos;t save them.
          </p>
        </section>

        <section className="rounded-2xl p-5 sm:p-6" style={card}>
          <p className="text-white/40 text-[10px] font-bold tracking-[0.25em] uppercase mb-2">Server URL</p>
          <code className="block text-violet-200 text-sm sm:text-base break-all">{MCP_URL}</code>
          <p className="text-white/40 text-xs mt-3">Streamable HTTP · no authentication · read-only</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-white font-black text-xl" style={serif}>Connect your assistant</h2>
          {CLIENTS.map((c) => (
            <div key={c.name} className="rounded-2xl p-5" style={card}>
              <h3 className="text-white font-bold mb-1">{c.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{c.steps}</p>
              {c.code && (
                <pre className="mt-3 rounded-xl p-3 text-xs sm:text-sm text-violet-100 overflow-x-auto" style={{ background: "rgba(0,0,0,0.35)" }}>
                  <code>{c.code}</code>
                </pre>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-white font-black text-xl" style={serif}>Try asking</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {EXAMPLES.map((e) => (
              <li key={e} className="rounded-xl p-4 text-white/70 text-sm" style={card}>“{e}”</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-white font-black text-xl" style={serif}>What your agent can do</h2>
          <ul className="space-y-2">
            {TOOLS.map((t) => (
              <li key={t.name} className="rounded-xl p-4" style={card}>
                <code className="text-violet-200 text-sm">{t.name}</code>
                <p className="text-white/60 text-sm mt-1">{t.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl p-5 text-sm text-white/60 leading-relaxed space-y-2" style={card}>
          <h2 className="text-white font-bold">For developers and crawlers</h2>
          <p>
            Every guide is also available as markdown: add <code className="text-violet-200">.md</code> to its URL or send{" "}
            <code className="text-violet-200">Accept: text/markdown</code>. See{" "}
            <a href="/llms.txt" className="text-violet-300 underline underline-offset-2">llms.txt</a>,{" "}
            <a href="/llms-full.txt" className="text-violet-300 underline underline-offset-2">llms-full.txt</a>, and the{" "}
            <a href="/.well-known/mcp/server-card.json" className="text-violet-300 underline underline-offset-2">MCP server card</a>.
          </p>
          <p>
            Agents only receive the reviewed guide content and published stories, as described on the{" "}
            <Link href="/security" className="text-violet-300 underline underline-offset-2">security page</Link>.
          </p>
        </section>

        <p className="text-white/40 text-xs leading-relaxed">{HEALTH_NOTICE}</p>
      </main>
    </div>
  );
}
