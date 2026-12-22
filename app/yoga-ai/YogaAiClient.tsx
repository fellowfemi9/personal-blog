"use client";

import { useState, useRef } from "react";
import PageHeader from "@/app/components/PageHeader";
import AiToolPaused from "@/app/components/AiToolPaused";

// ── Pre-built sequences ──────────────────────────────────────────────────────

import { SEQUENCES } from "@/lib/yogaSequences";

// ── AI form config ────────────────────────────────────────────────────────────

const GOALS = [
  { value: "Stress Relief",        emoji: "🌿", desc: "Calm the nervous system" },
  { value: "Back Pain Relief",     emoji: "🔙", desc: "Release tension & strengthen" },
  { value: "Flexibility",          emoji: "🤸", desc: "Open & lengthen muscles" },
  { value: "Strength & Tone",      emoji: "💪", desc: "Build functional power" },
  { value: "Better Sleep",         emoji: "😴", desc: "Wind down & restore" },
  { value: "Energy Boost",         emoji: "✨", desc: "Awaken & invigorate" },
  { value: "Hormonal Balance",     emoji: "🌸", desc: "Support your cycle" },
  { value: "Postpartum Recovery",  emoji: "👶", desc: "Gentle return to movement" },
  { value: "Anxiety & Mental Calm",emoji: "💜", desc: "Ground & centre the mind" },
  { value: "Weight Loss",          emoji: "🔥", desc: "Burn & energise" },
  { value: "Muscle Toning",        emoji: "💎", desc: "Sculpt & strengthen" },
];

const EXPERIENCE = [
  { value: "Beginner",     desc: "New to yoga or returning after a long break" },
  { value: "Intermediate", desc: "Comfortable with basic poses, some experience" },
  { value: "Advanced",     desc: "Regular practice, familiar with complex poses" },
];

const DURATIONS = ["10 minutes", "20 minutes", "30 minutes", "45 minutes", "60 minutes"];

function inputStyle(focused: boolean) {
  return {
    background: "rgba(255,255,255,0.06)",
    border: `1px solid ${focused ? "rgba(52,211,153,0.55)" : "rgba(255,255,255,0.10)"}`,
    transition: "border-color 0.15s",
  };
}

const accent = "#34d399";
const accentFaint = "rgba(52,211,153,";

// ── Sequence card ─────────────────────────────────────────────────────────────

function SequenceCard({ seq }: { seq: typeof SEQUENCES[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all"
      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${seq.accentFaint}0.2)` }}
    >
      <button
        className="w-full flex items-center gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((o) => !o)}
      >
        <span
          className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `${seq.accentFaint}0.14)` }}
        >
          {seq.emoji}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm leading-tight">{seq.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-semibold" style={{ color: seq.accent }}>{seq.duration}</span>
            <span className="text-white/20 text-[10px]">·</span>
            <span className="text-white/35 text-[10px]">{seq.level}</span>
          </div>
        </div>
        <svg
          viewBox="0 0 10 6" fill="none"
          className="w-3 h-3 flex-shrink-0 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", color: "rgba(255,255,255,0.3)" }}
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-6 space-y-5" style={{ borderTop: `1px solid ${seq.accentFaint}0.12)` }}>

          {/* Pose list */}
          <div className="pt-4 space-y-2">
            <p className="text-[9px] font-bold tracking-[0.25em] uppercase mb-3" style={{ color: `${seq.accent}99` }}>
              Sequence
            </p>
            {seq.poses.map((p, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"
                  style={{ background: `${seq.accentFaint}0.15)`, color: seq.accent }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-white/80 text-sm font-semibold leading-tight">{p.name}</p>
                  <p className="text-white/35 text-xs mt-0.5">{p.duration} · <span className="italic">{p.cue}</span></p>
                </div>
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                    style={{ border: `1px solid ${seq.accentFaint}0.2)` }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Breath */}
          <div
            className="rounded-xl px-4 py-3"
            style={{ background: `${seq.accentFaint}0.07)`, border: `1px solid ${seq.accentFaint}0.15)` }}
          >
            <p className="text-[9px] font-bold tracking-[0.25em] uppercase mb-1.5" style={{ color: `${seq.accent}99` }}>Breathwork</p>
            <p className="text-white/60 text-xs leading-relaxed">{seq.breath}</p>
          </div>

          {/* Closing */}
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] uppercase mb-1.5 text-white/30">Closing</p>
            <p className="text-white/55 text-xs leading-relaxed">{seq.closing}</p>
          </div>

          {/* Tip */}
          <div
            className="rounded-xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-[9px] font-bold tracking-[0.25em] uppercase mb-1.5 text-white/30">Pro Tip</p>
            <p className="text-white/50 text-xs leading-relaxed">{seq.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function YogaAiClient({ aiEnabled }: { aiEnabled: boolean }) {
  const [tab, setTab] = useState<"library" | "ai">("library");

  const [goal, setGoal]               = useState("");
  const [experience, setExperience]   = useState("");
  const [duration, setDuration]       = useState("20 minutes");
  const [limitations, setLimitations] = useState("");
  const [request, setRequest]         = useState("");

  const [loading, setLoading]   = useState(false);
  const [response, setResponse] = useState("");
  const [error, setError]       = useState("");

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!goal || !experience) return;

    setLoading(true);
    setResponse("");
    setError("");

    try {
      const res = await fetch("/api/yoga-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, experience, duration, limitations: limitations.trim(), request: request.trim() }),
      });

      if (!res.ok || !res.body) {
        // Show the server's safe, fixed messages (validation, rate limit, AI switched off).
        let msg = "";
        if (res.status === 429) {
          msg = await res.json().then((d: { error?: unknown }) => (typeof d?.error === "string" ? d.error : "")).catch(() => "");
        } else if (res.status === 400 || res.status === 503) {
          msg = await res.text().catch(() => "");
        }
        setError(msg || "Something went wrong. Please try again.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setResponse(text);
        responseRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const ready = !!goal && !!experience;

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: "linear-gradient(135deg, #0a0414 0%, #0d1f18 50%, #0a0414 100%)" }}
    >
      <PageHeader title="Femi9 Yoga AI" accent="text-emerald-400" />

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

        {/* Hero */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5"
            style={{ background: `${accentFaint}0.15)`, border: `1px solid ${accentFaint}0.3)` }}
          >
            🧘
          </div>
          <h1
            className="text-white font-black text-2xl sm:text-3xl mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Your Personal Yoga Guide
          </h1>
          <p className="text-white/45 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
            Browse curated sequences or let AI build one just for you.
          </p>
        </div>

        {/* Tab switcher */}
        <div
          className="grid grid-cols-2 gap-1 rounded-xl p-1 mb-8"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          {(["library", "ai"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="py-2.5 rounded-lg text-sm font-bold transition-all"
              style={{
                background: tab === t ? `${accentFaint}0.18)` : "transparent",
                color: tab === t ? accent : "rgba(255,255,255,0.4)",
                border: tab === t ? `1px solid ${accentFaint}0.35)` : "1px solid transparent",
              }}
            >
              {t === "library" ? "🗂 Sequence Library" : "✨ AI Generator"}
            </button>
          ))}
        </div>

        {/* ── LIBRARY TAB ── */}
        {tab === "library" && (
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/30 mb-4">
              6 curated sequences — tap to expand
            </p>
            {SEQUENCES.map((seq) => (
              <SequenceCard key={seq.id} seq={seq} />
            ))}
          </div>
        )}

        {/* ── AI TAB ── */}
        {tab === "ai" && !aiEnabled && (
          <AiToolPaused tool="Femi9 Yoga AI" extra="The curated Sequence Library tab still works." />
        )}
        {tab === "ai" && aiEnabled && (
          <>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-6 sm:p-8 space-y-7"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {/* Goal */}
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400/70 mb-3">
                  What does your body need today?
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {GOALS.map((g) => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setGoal(g.value)}
                      className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-center transition-all"
                      style={{
                        background: goal === g.value ? `${accentFaint}0.12)` : "rgba(255,255,255,0.03)",
                        border: `1px solid ${goal === g.value ? `${accentFaint}0.4)` : "rgba(255,255,255,0.07)"}`,
                      }}
                    >
                      <span className="text-xl">{g.emoji}</span>
                      <span className="text-[10px] font-bold leading-tight" style={{ color: goal === g.value ? accent : "rgba(255,255,255,0.6)" }}>
                        {g.value}
                      </span>
                      <span className="text-[9px] leading-tight" style={{ color: "rgba(255,255,255,0.25)" }}>
                        {g.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400/70 mb-3">
                  Your Experience Level
                </p>
                <div className="space-y-2">
                  {EXPERIENCE.map((e) => (
                    <button
                      key={e.value}
                      type="button"
                      onClick={() => setExperience(e.value)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all"
                      style={{
                        background: experience === e.value ? `${accentFaint}0.10)` : "rgba(255,255,255,0.03)",
                        border: `1px solid ${experience === e.value ? `${accentFaint}0.4)` : "rgba(255,255,255,0.07)"}`,
                      }}
                    >
                      <span className="text-sm font-semibold" style={{ color: experience === e.value ? accent : "rgba(255,255,255,0.6)" }}>
                        {e.value}
                      </span>
                      <span className="text-xs text-right max-w-[55%]" style={{ color: "rgba(255,255,255,0.28)" }}>
                        {e.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400/70 mb-3">
                  Time Available
                </p>
                <div className="flex flex-wrap gap-2">
                  {DURATIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                      style={{
                        background: duration === d ? `${accentFaint}0.14)` : "rgba(255,255,255,0.04)",
                        border: `1px solid ${duration === d ? `${accentFaint}0.4)` : "rgba(255,255,255,0.08)"}`,
                        color: duration === d ? accent : "rgba(255,255,255,0.45)",
                      }}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Limitations */}
              <div>
                <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400/70 mb-2">
                  Injuries or Limitations{" "}
                  <span className="text-white/25 normal-case tracking-normal font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={limitations}
                  onChange={(e) => setLimitations(e.target.value)}
                  placeholder="e.g. knee injury, lower back pain, wrist issues, postpartum…"
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none"
                  style={inputStyle(focusedField === "limitations")}
                  onFocus={() => setFocusedField("limitations")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              {/* Custom request */}
              <div>
                <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400/70 mb-2">
                  Anything specific?{" "}
                  <span className="text-white/25 normal-case tracking-normal font-normal">(optional)</span>
                </label>
                <textarea
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  placeholder="e.g. focus on hips and hamstrings, include breathing exercises, make it very gentle…"
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none resize-none"
                  style={inputStyle(focusedField === "request")}
                  onFocus={() => setFocusedField("request")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <button
                type="submit"
                disabled={!ready || loading}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(90deg, #34d399, #10b981)", color: "#fff" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                    </svg>
                    Creating your sequence…
                  </span>
                ) : !ready ? (
                  "Choose your goal & level to begin"
                ) : (
                  "Create My Yoga Sequence 🧘"
                )}
              </button>
            </form>
            <p className="mt-3 text-[11px] text-white/35 leading-relaxed">
              Your answers are sent to Anthropic&apos;s Claude API only to write this response. Femi9 Power doesn&apos;t save
              them. Please don&apos;t include names, contact details, or medical records. AI can make mistakes, and this isn&apos;t
              medical advice.
            </p>

            {error && (
              <div
                className="mt-6 rounded-2xl p-5 text-sm text-rose-300"
                style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.2)" }}
              >
                {error}
              </div>
            )}

            {response && (
              <div
                ref={responseRef}
                className="mt-6 rounded-2xl p-6 sm:p-8"
                style={{ background: `${accentFaint}0.04)`, border: `1px solid ${accentFaint}0.15)` }}
              >
                <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-emerald-400/60 mb-4">
                  Your Femi9 Yoga Sequence
                </p>
                <div className="text-white/75 text-sm leading-relaxed whitespace-pre-wrap">
                  {response}
                  {loading && (
                    <span
                      className="inline-block w-1.5 h-4 ml-0.5 align-middle animate-pulse rounded-sm"
                      style={{ background: accent }}
                    />
                  )}
                </div>
              </div>
            )}
          </>
        )}

      </div>

      <div className="h-20 md:h-0" />
    </div>
  );
}
