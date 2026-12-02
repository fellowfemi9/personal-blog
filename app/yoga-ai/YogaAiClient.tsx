"use client";

import { useState, useRef } from "react";
import PageHeader from "@/app/components/PageHeader";
import AiToolPaused from "@/app/components/AiToolPaused";

// ── Pre-built sequences ──────────────────────────────────────────────────────

const SEQUENCES = [
  {
    id: "morning-energy",
    emoji: "☀️",
    title: "Morning Energy Flow",
    duration: "15 min",
    level: "All levels",
    accent: "#fbbf24",
    accentFaint: "rgba(251,191,36,",
    goal: "Energy Boost",
    poses: [
      { name: "Balasana (Child's Pose)", duration: "1 min", cue: "Breathe into your lower back" },
      { name: "Marjaryasana-Bitilasana (Cat-Cow)", duration: "1 min", cue: "Sync breath with movement", image: "/yoga/cat-cow.jpeg" },
      { name: "Adho Mukha Svanasana (Downward Dog)", duration: "1 min", cue: "Press heels toward the floor", image: "/yoga/downward-dog.jpeg" },
      { name: "Anjaneyasana (Low Lunge)", duration: "45 sec each side", cue: "Lift your chest tall" },
      { name: "Virabhadrasana II (Warrior II)", duration: "1 min each side", cue: "Gaze past your front fingers", image: "/yoga/warrior-2.jpeg" },
      { name: "Utthita Trikonasana (Triangle)", duration: "45 sec each side", cue: "Stack your hips open" },
      { name: "Surya Namaskar (Sun Salutation)", duration: "3 rounds", cue: "One breath per movement" },
      { name: "Tadasana (Mountain Pose)", duration: "30 sec", cue: "Feel the ground under your feet" },
    ],
    breath: "Ujjayi breath throughout — inhale and exhale through the nose with a soft ocean sound.",
    closing: "Finish in Savasana for 2 minutes. Let your body absorb the energy you've created.",
    tip: "Practice on an empty stomach for maximum vitality.",
  },
  {
    id: "stress-melt",
    emoji: "🌿",
    title: "Stress Melt & Release",
    duration: "20 min",
    level: "All levels",
    accent: "#34d399",
    accentFaint: "rgba(52,211,153,",
    goal: "Stress Relief",
    poses: [
      { name: "Sukhasana (Easy Seat)", duration: "2 min", cue: "Close your eyes. Lengthen your spine." },
      { name: "Seated neck rolls", duration: "1 min", cue: "Move slowly, release tension" },
      { name: "Paschimottanasana (Seated Forward Fold)", duration: "2 min", cue: "Let gravity do the work" },
      { name: "Supta Baddha Konasana (Reclined Butterfly)", duration: "3 min", cue: "Arms wide, heart open" },
      { name: "Viparita Karani (Legs-Up-the-Wall)", duration: "3 min", cue: "Calm the nervous system", image: "/yoga/legs-up-wall.jpeg" },
      { name: "Supine Spinal Twist", duration: "2 min each side", cue: "Exhale deeper into the twist" },
      { name: "Balasana (Child's Pose)", duration: "2 min", cue: "Feel held by the earth" },
    ],
    breath: "4-7-8 breathing: inhale 4 counts, hold 7, exhale 8. Activates the parasympathetic system.",
    closing: "Savasana for 3 minutes. Visualise stress leaving your body with each exhale.",
    tip: "Do this in the evening — even 20 minutes reshapes how you sleep.",
  },
  {
    id: "hip-opening",
    emoji: "🤸",
    title: "Deep Hip Opening",
    duration: "25 min",
    level: "Beginner–Intermediate",
    accent: "#a78bfa",
    accentFaint: "rgba(167,139,250,",
    goal: "Flexibility",
    poses: [
      { name: "Malasana (Garland / Squat)", duration: "2 min", cue: "Press elbows into inner knees" },
      { name: "Lizard Pose (Low Lunge variation)", duration: "2 min each side", cue: "Sink your hips forward and down" },
      { name: "Eka Pada Rajakapotasana (Pigeon Prep)", duration: "3 min each side", cue: "Square your hips to the mat", image: "/yoga/pigeon.jpeg" },
      { name: "Baddha Konasana (Butterfly)", duration: "2 min", cue: "Lean forward for a deeper fold" },
      { name: "Agnistambhasana (Fire Log)", duration: "2 min each side", cue: "Flex your feet to protect knees" },
      { name: "Happy Baby (Ananda Balasana)", duration: "2 min", cue: "Rock gently side to side" },
      { name: "Supine Hip Circles", duration: "1 min each side", cue: "Draw big circles with your knee" },
    ],
    breath: "Natural breath with long exhales. When you hit resistance — breathe into it, don't push through it.",
    closing: "Savasana for 3 minutes. Notice how spacious your hips feel.",
    tip: "Consistency beats intensity — 5 minutes daily opens hips faster than one long session weekly.",
  },
  {
    id: "back-relief",
    emoji: "🔙",
    title: "Back Pain Relief",
    duration: "20 min",
    level: "Beginner",
    accent: "#60a5fa",
    accentFaint: "rgba(96,165,250,",
    goal: "Back Pain Relief",
    poses: [
      { name: "Supta Pawanmuktasana (Knee-to-Chest)", duration: "1 min each side", cue: "Press your lower back into the mat" },
      { name: "Marjaryasana-Bitilasana (Cat-Cow)", duration: "2 min", cue: "Slow and controlled — feel each vertebra", image: "/yoga/cat-cow.jpeg" },
      { name: "Bitilasana (Cow Pose hold)", duration: "1 min", cue: "Breathe into your belly" },
      { name: "Setu Bandhasana (Bridge Pose)", duration: "1 min × 3", cue: "Press through your feet, not your neck" },
      { name: "Supta Matsyendrasana (Supine Twist)", duration: "2 min each side", cue: "Keep both shoulders down" },
      { name: "Balasana (Child's Pose)", duration: "3 min", cue: "Let your spine lengthen" },
      { name: "Legs-Up-the-Wall", duration: "3 min", cue: "Decompress the lumbar spine", image: "/yoga/legs-up-wall.jpeg" },
    ],
    breath: "Box breathing: 4 counts in, 4 hold, 4 out, 4 hold. Reduces pain signals.",
    closing: "Savasana 3 min with knees bent, feet flat. This keeps the lower back neutral.",
    tip: "Avoid deep forward folds if you have a herniated disc — Child's Pose is your friend instead.",
  },
  {
    id: "sleep-wind-down",
    emoji: "😴",
    title: "Sleep Wind-Down",
    duration: "15 min",
    level: "All levels",
    accent: "#818cf8",
    accentFaint: "rgba(129,140,248,",
    goal: "Better Sleep",
    poses: [
      { name: "Virasana (Hero's Pose)", duration: "1 min", cue: "Sit tall, close your eyes, arrive" },
      { name: "Paschimottanasana (Forward Fold)", duration: "2 min", cue: "Let your head hang heavy" },
      { name: "Supta Baddha Konasana (Reclined Butterfly)", duration: "3 min", cue: "Place hands on belly, feel it rise" },
      { name: "Legs-Up-the-Wall", duration: "3 min", cue: "Cool the nervous system", image: "/yoga/legs-up-wall.jpeg" },
      { name: "Supine Spinal Twist", duration: "2 min each side", cue: "Exhale into surrender" },
      { name: "Balasana (Child's Pose)", duration: "2 min", cue: "Turn inward, soften your face" },
    ],
    breath: "Extended exhale: inhale 4 counts, exhale 8 counts. Triggers the sleep response.",
    closing: "Savasana for 5 minutes minimum. No phone. Let your eyes stay closed.",
    tip: "Do this in dim light or candlelight — bright screens right before reset the practice.",
  },
  {
    id: "weight-loss",
    emoji: "🔥",
    title: "Weight Loss Flow",
    duration: "30 min",
    level: "Beginner–Intermediate",
    accent: "#f97316",
    accentFaint: "rgba(249,115,22,",
    goal: "Weight Loss",
    poses: [
      { name: "Surya Namaskar A (Sun Salutation A)", duration: "5 rounds", cue: "Keep your core engaged through every transition" },
      { name: "Surya Namaskar B (Sun Salutation B)", duration: "3 rounds", cue: "Add Warrior I — feel the heart rate rise" },
      { name: "Virabhadrasana I (Warrior I)", duration: "1 min each side", cue: "Drive the back heel down, lift the chest", image: "/yoga/warrior-1.jpeg" },
      { name: "Virabhadrasana III (Warrior III)", duration: "45 sec each side", cue: "Flex the lifted foot, squeeze your glutes" },
      { name: "Utkatasana (Chair Pose)", duration: "1 min × 3", cue: "Thighs parallel to the floor, weight in your heels" },
      { name: "Navasana (Boat Pose)", duration: "30 sec × 4", cue: "Keep your spine long, not rounded" },
      { name: "Kumbhakasana (Plank Hold)", duration: "45 sec × 3", cue: "Hips level, draw navel to spine" },
      { name: "Chaturanga Dandasana (Low Plank)", duration: "10 reps", cue: "Elbows hug the ribs — not splayed" },
      { name: "Viparita Virabhadrasana (Reverse Warrior)", duration: "45 sec each side", cue: "Reach back and lengthen your waist" },
      { name: "Malasana (Garland Squat)", duration: "1 min", cue: "Ground down, breathe into the belly" },
    ],
    breath: "Power Ujjayi — strong nasal breath that matches movement speed. Breathe harder = burn more.",
    closing: "Savasana 3 min. Your metabolism stays elevated for up to 2 hours after a dynamic yoga session.",
    tip: "Consistency over intensity — 5 sessions per week of moderate yoga outperforms 2 brutal ones.",
  },
  {
    id: "muscle-toning",
    emoji: "💎",
    title: "Muscle Toning & Sculpt",
    duration: "30 min",
    level: "Intermediate",
    accent: "#2dd4bf",
    accentFaint: "rgba(45,212,191,",
    goal: "Muscle Toning",
    poses: [
      { name: "Kumbhakasana (Plank)", duration: "1 min", cue: "Build your foundation — core and quads firing" },
      { name: "Vasisthasana (Side Plank)", duration: "45 sec each side", cue: "Stack hips, reach top arm to sky" },
      { name: "Chaturanga Dandasana (Low Plank) pulses", duration: "15 reps × 3", cue: "Half-way down and up — this tones the triceps" },
      { name: "Virabhadrasana II (Warrior II) hold", duration: "2 min each side", cue: "Front thigh parallel — hold and feel the burn", image: "/yoga/warrior-2.jpeg" },
      { name: "Virabhadrasana III (Warrior III) pulses", duration: "20 pulses each side", cue: "Micro-lift the back leg — glute activation" },
      { name: "Utkatasana (Chair Pose) pulses", duration: "20 pulses × 3", cue: "Stay low, keep your weight back" },
      { name: "Navasana (Boat) to Low Boat", duration: "15 reps × 3", cue: "Lower legs to hover, then return — deep core" },
      { name: "Setu Bandhasana (Bridge) with leg lifts", duration: "15 reps each side", cue: "Hips stay level — one leg at a time" },
      { name: "Anjaneyasana with back knee lifts", duration: "15 reps each side", cue: "Lift and lower the back knee — inner thigh fire" },
      { name: "Dolphin Pose (Ardha Pincha)", duration: "1 min", cue: "Shoulders away from ears, core braced" },
    ],
    breath: "Rhythmic Ujjayi — exhale on the effort (the hard part), inhale on the release.",
    closing: "Supine stretches for 4 min: figure-four, spinal twist each side. Let the muscles recover.",
    tip: "Yoga tones through time-under-tension — long holds beat fast reps. Go slow, go deep.",
  },
  {
    id: "hormone-balance",
    emoji: "🌸",
    title: "Hormonal Balance Flow",
    duration: "30 min",
    level: "All levels",
    accent: "#f472b6",
    accentFaint: "rgba(244,114,182,",
    goal: "Hormonal Balance",
    poses: [
      { name: "Sukhasana — Nadi Shodhana breathing", duration: "3 min", cue: "Alternate nostril breathing to balance ida & pingala" },
      { name: "Baddha Konasana (Butterfly)", duration: "2 min", cue: "Stimulates ovaries and uterus", image: "/yoga/goddess.jpeg" },
      { name: "Malasana (Garland Squat)", duration: "2 min", cue: "Opens the pelvic floor" },
      { name: "Setu Bandhasana (Bridge)", duration: "1.5 min × 3", cue: "Stimulates the thyroid gland" },
      { name: "Viparita Karani (Legs-Up-the-Wall)", duration: "5 min", cue: "Balances cortisol, calms adrenals" },
      { name: "Salamba Sarvangasana (Supported Shoulder Stand)", duration: "2 min", cue: "Thyroid and parathyroid activation" },
      { name: "Matsyasana (Fish Pose)", duration: "1 min", cue: "Counter-pose to shoulder stand" },
      { name: "Supta Baddha Konasana", duration: "3 min", cue: "Groin and reproductive organ support" },
    ],
    breath: "Nadi Shodhana (alternate nostril) throughout seated poses, Ujjayi for standing.",
    closing: "Savasana 5 min with a bolster under your knees. Rest is part of the practice.",
    tip: "Best practiced in the follicular phase (days 1–14) for energy building, or restorative in the luteal phase.",
  },
];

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
