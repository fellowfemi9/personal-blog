"use client";

// One-click "Use Femi9 in your AI": copy the MCP URL or install it straight into an app.
import { useRef, useState } from "react";

const MCP_URL = "https://femi9power.vercel.app/mcp";
const VSCODE = `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: "femi9", type: "http", url: MCP_URL }))}`;

export default function ConnectAiButton({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const cursor = typeof window === "undefined" ? "#" : `cursor://anysphere.cursor-deeplink/mcp/install?name=femi9&config=${btoa(JSON.stringify({ url: MCP_URL }))}`;

  async function copy() {
    try { await navigator.clipboard.writeText(MCP_URL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: URL is shown */ }
  }
  const btn = "flex items-center justify-between gap-3 w-full min-h-12 rounded-xl border border-violet-200 bg-white px-4 text-sm font-bold text-gray-900 hover:border-violet-400";

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()}
        className={compact
          ? "w-full rounded-xl px-3 py-2 text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90"
          : "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-lg shadow-fuchsia-900/30 hover:scale-[1.02] transition"}>
        🤖 Ask Femi9 in your AI
      </button>
      <dialog ref={ref} className="m-auto w-[min(92vw,30rem)] rounded-3xl p-0 backdrop:bg-black/60" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <div className="p-6 space-y-4 text-left">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-gray-900">Connect Femi9 to your AI</h2>
              <p className="text-sm text-gray-600 mt-1">Free, no sign-in. Your assistant can then search the Femi9 guides and answer with links.</p>
            </div>
            <button type="button" aria-label="Close" onClick={() => ref.current?.close()} className="text-2xl leading-none text-gray-400 hover:text-gray-700">×</button>
          </div>
          <button type="button" onClick={copy} className={btn}>
            <span className="truncate font-mono text-xs text-violet-800">{MCP_URL}</span>
            <span className="flex-shrink-0 text-violet-700">{copied ? "✓ Copied" : "📋 Copy"}</span>
          </button>
          <div className="grid gap-2">
            <a href="https://claude.ai/settings/connectors" target="_blank" rel="noopener noreferrer" onClick={copy} className={btn}>
              <span>Claude: copy the URL and open Connectors</span><span aria-hidden>↗</span>
            </a>
            <a href={VSCODE} className={btn}><span>Add to VS Code (one click)</span><span aria-hidden>⚡</span></a>
            <a href={cursor} className={btn}><span>Add to Cursor (one click)</span><span aria-hidden>⚡</span></a>
          </div>
          <p className="text-xs text-gray-500">In Claude, choose <strong>Add custom connector</strong>, paste the URL, then ask: <em>&ldquo;Using Femi9, what goes in a hospital bag?&rdquo;</em></p>
          <a href="/agents" className="block text-sm font-bold text-violet-700 underline underline-offset-2">All setup options →</a>
        </div>
      </dialog>
    </>
  );
}
