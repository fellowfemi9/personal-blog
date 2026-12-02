"use client";

import { useState, useRef } from "react";
import PageHeader from "@/app/components/PageHeader";
import AiToolPaused from "@/app/components/AiToolPaused";

type ActivityLevel = "sedentary" | "lightly_active" | "moderately_active" | "very_active" | "extra_active";
type Goal = "weight_loss" | "maintenance" | "muscle_gain";
type Gender = "female" | "male";

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string; desc: string }[] = [
  { value: "sedentary",          label: "Sedentary",          desc: "Little or no exercise" },
  { value: "lightly_active",     label: "Lightly Active",     desc: "1–3 days/week" },
  { value: "moderately_active",  label: "Moderately Active",  desc: "3–5 days/week" },
  { value: "very_active",        label: "Very Active",        desc: "6–7 days/week" },
  { value: "extra_active",       label: "Extra Active",       desc: "Athlete / physical job" },
];

const GOAL_OPTIONS: { value: Goal; label: string; emoji: string; desc: string }[] = [
  { value: "weight_loss",   label: "Lose Weight",       emoji: "🔥", desc: "–500 kcal/day deficit" },
  { value: "maintenance",   label: "Maintain Weight",   emoji: "⚖️", desc: "Stay at TDEE" },
  { value: "muscle_gain",   label: "Build Muscle",      emoji: "💪", desc: "+300 kcal/day surplus" },
];

function inputStyle(focused: boolean) {
  return {
    background: "rgba(255,255,255,0.06)",
    border: `1px solid ${focused ? "rgba(167,139,250,0.55)" : "rgba(255,255,255,0.10)"}`,
    transition: "border-color 0.15s",
  };
}

export default function FitAiClient({ aiEnabled }: { aiEnabled: boolean }) {
  const [weightKg, setWeightKg]   = useState("");
  const [heightCm, setHeightCm]   = useState("");
  const [age, setAge]             = useState("");
  const [gender, setGender]       = useState<Gender>("female");
  const [activity, setActivity]   = useState<ActivityLevel>("moderately_active");
  const [goal, setGoal]           = useState<Goal>("maintenance");
  const [dietary, setDietary]     = useState("");
  const [request, setRequest]     = useState("");

  const [loading, setLoading]     = useState(false);
  const [response, setResponse]   = useState("");
  const [error, setError]         = useState("");

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!weightKg || !heightCm || !age) return;

    setLoading(true);
    setResponse("");
    setError("");

    try {
      const res = await fetch("/api/fit-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weightKg: parseFloat(weightKg),
          heightCm: parseFloat(heightCm),
          age: parseInt(age),
          gender,
          activityLevel: activity,
          goal,
          dietaryRestrictions: dietary.trim(),
          request: request.trim(),
        }),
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

  const accent = "#a78bfa";
  const accentFaint = "rgba(167,139,250,";

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: "linear-gradient(135deg, #0a0414 0%, #130828 50%, #0a0414 100%)" }}
    >
      <PageHeader title="Femi9 Fit AI" accent="text-violet-400" />

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

        {/* Hero */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5"
            style={{ background: `${accentFaint}0.15)`, border: `1px solid ${accentFaint}0.3)` }}
          >
            🥗
          </div>
          <h1
            className="text-white font-black text-2xl sm:text-3xl mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Your Personal Nutrition Guide
          </h1>
          <p className="text-white/45 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
            Tell me about your body and goals — I&apos;ll calculate your targets and craft a recipe just for you.
          </p>
        </div>

        {!aiEnabled ? <AiToolPaused tool="Femi9 Fit AI" /> : (<>
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl p-6 sm:p-8 space-y-6"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >

          {/* Body stats row */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-3">
              Body Stats
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Weight (kg)", value: weightKg, set: setWeightKg, id: "weight", placeholder: "65" },
                { label: "Height (cm)", value: heightCm, set: setHeightCm, id: "height", placeholder: "165" },
                { label: "Age",         value: age,       set: setAge,       id: "age",    placeholder: "28" },
              ].map(({ label, value, set, id, placeholder }) => (
                <div key={id}>
                  <label className="block text-white/50 text-[10px] font-semibold tracking-widest uppercase mb-1.5">
                    {label}
                  </label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => set(e.target.value)}
                    placeholder={placeholder}
                    required
                    min={1}
                    className="w-full rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/20 outline-none"
                    style={inputStyle(focusedField === id)}
                    onFocus={() => setFocusedField(id)}
                    onBlur={() => setFocusedField(null)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-3">
              Gender
            </p>
            <div className="grid grid-cols-2 gap-3">
              {(["female", "male"] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className="py-2.5 rounded-xl text-sm font-semibold capitalize transition-all"
                  style={{
                    background: gender === g ? `${accentFaint}0.18)` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${gender === g ? `${accentFaint}0.45)` : "rgba(255,255,255,0.08)"}`,
                    color: gender === g ? accent : "rgba(255,255,255,0.45)",
                  }}
                >
                  {g === "female" ? "♀ Female" : "♂ Male"}
                </button>
              ))}
            </div>
          </div>

          {/* Activity level */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-3">
              Activity Level
            </p>
            <div className="space-y-2">
              {ACTIVITY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setActivity(opt.value)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all"
                  style={{
                    background: activity === opt.value ? `${accentFaint}0.12)` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activity === opt.value ? `${accentFaint}0.4)` : "rgba(255,255,255,0.07)"}`,
                  }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: activity === opt.value ? accent : "rgba(255,255,255,0.6)" }}
                  >
                    {opt.label}
                  </span>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-3">
              Your Goal
            </p>
            <div className="grid grid-cols-3 gap-2">
              {GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGoal(opt.value)}
                  className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all"
                  style={{
                    background: goal === opt.value ? `${accentFaint}0.14)` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${goal === opt.value ? `${accentFaint}0.4)` : "rgba(255,255,255,0.07)"}`,
                  }}
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <span
                    className="text-[11px] font-bold text-center leading-tight"
                    style={{ color: goal === opt.value ? accent : "rgba(255,255,255,0.55)" }}
                  >
                    {opt.label}
                  </span>
                  <span className="text-[9px] text-center" style={{ color: "rgba(255,255,255,0.25)" }}>
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Dietary restrictions */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-2">
              Dietary Restrictions <span className="text-white/25 normal-case tracking-normal font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="e.g. vegetarian, gluten-free, no dairy…"
              className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none"
              style={inputStyle(focusedField === "dietary")}
              onFocus={() => setFocusedField("dietary")}
              onBlur={() => setFocusedField(null)}
            />
          </div>

          {/* What they want */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-violet-400/70 mb-2">
              What would you like?
            </label>
            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              placeholder="e.g. a quick high-protein breakfast, a light lunch, a post-workout snack…"
              rows={3}
              className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none resize-none"
              style={inputStyle(focusedField === "request")}
              onFocus={() => setFocusedField("request")}
              onBlur={() => setFocusedField(null)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(90deg, #a78bfa, #8b5cf6)", color: "#fff" }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                </svg>
                Calculating your plan…
              </span>
            ) : (
              "Generate My Recipe ✨"
            )}
          </button>
        </form>
        <p className="mt-3 text-[11px] text-white/35 leading-relaxed">
          Your answers are sent to Anthropic&apos;s Claude API only to write this response. Femi9 Power doesn&apos;t save
          them. Please don&apos;t include names, contact details, or medical records. AI can make mistakes, and this isn&apos;t
          medical advice.
        </p>

        {/* Error */}
        {error && (
          <div
            className="mt-6 rounded-2xl p-5 text-sm text-rose-300"
            style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.2)" }}
          >
            {error}
          </div>
        )}

        {/* Response */}
        {response && (
          <div
            ref={responseRef}
            className="mt-6 rounded-2xl p-6 sm:p-8"
            style={{ background: "rgba(167,139,250,0.05)", border: "1px solid rgba(167,139,250,0.15)" }}
          >
            <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-violet-400/60 mb-4">
              Your Femi9 Fit Plan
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
        </>)}

      </div>

      <div className="h-20 md:h-0" />
    </div>
  );
}
