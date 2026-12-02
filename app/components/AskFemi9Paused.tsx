import Link from "next/link";

// Shown in place of the Ask Femi9 chat when ASK_AI_ENABLED is not "true" (ADR-015).
// Server component: no client JavaScript and no request to /api/ask.
export default function AskFemi9Paused() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16" aria-labelledby="ask-paused-heading">
      <div className="flex items-center gap-4 mb-8">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-violet-500 mb-1">Learn &amp; Play</p>
          <h2
            id="ask-paused-heading"
            className="text-3xl font-black text-gray-900"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Explore the guides your way
          </h2>
        </div>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #7C3AED40, transparent)" }} />
      </div>

      <div className="rounded-3xl bg-white border border-violet-100 shadow-sm p-6 sm:p-8">
        <p className="text-gray-700 leading-relaxed mb-6">
          Live AI answers are switched off for now. Try a one-minute quiz, sharpen your source-checking skills, or
          build a packing checklist. Every activity uses prepared content and runs in your browser.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/learn"
            className="inline-flex justify-center items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            Go to Learn &amp; Play <span aria-hidden>→</span>
          </Link>
          <Link
            href="#guides"
            className="inline-flex justify-center items-center rounded-full px-6 py-3 text-sm font-bold text-violet-700 border border-violet-200 hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            Browse the guides
          </Link>
        </div>
      </div>
    </section>
  );
}
