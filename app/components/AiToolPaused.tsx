import Link from "next/link";

// Dark-theme notice shown in place of an AI tool's form while live AI is off (ADR-016).
export default function AiToolPaused({ tool, extra }: { tool: string; extra?: string }) {
  return (
    <div
      className="rounded-2xl p-6 sm:p-8 text-center"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <p className="text-white font-bold text-lg mb-2">{tool} is taking a break</p>
      <p className="text-white/55 text-sm leading-relaxed mb-6">
        Live AI tools are switched off right now.{extra ? ` ${extra}` : ""} In the meantime, try the quizzes and
        packing checklist, or read the guides.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/learn" className="btn-primary">Go to Learn &amp; Play <span aria-hidden>→</span></Link>
        <Link href="/#guides" className="inline-flex items-center justify-center rounded-full px-5 py-2.5 min-h-11 text-sm font-bold text-white/80 border border-white/20 hover:bg-white/5">
          Browse the guides
        </Link>
      </div>
    </div>
  );
}
