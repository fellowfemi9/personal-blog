"use client";

// Pose checklists; ticks stay in component state.
import { useEffect, useState } from "react";
import Image from "next/image";
import { SEQUENCES } from "@/lib/yogaSequences";

// Match a sequence pose to one of Femi9's own photos by keyword.
const PHOTO: [RegExp, string][] = [
  [/downward dog|adho mukha/i, "/yoga/poses/downward-facing-dog.jpg"],
  [/warrior iii|virabhadrasana iii/i, "/yoga/prenatal-warrior-3.jpeg"],
  [/warrior ii|virabhadrasana ii/i, "/yoga/warrior-2.jpeg"],
  [/warrior i|virabhadrasana i/i, "/yoga/warrior-1.jpeg"],
  [/cat-cow|marjaryasana/i, "/yoga/cat-cow.jpeg"],
  [/cow pose/i, "/yoga/poses/cat-pose.jpg"],
  [/pigeon/i, "/yoga/pigeon.jpeg"],
  [/legs-up-the-wall|viparita karani/i, "/yoga/legs-up-wall.jpeg"],
  [/low lunge|anjaneyasana/i, "/yoga/poses/low-lunge-with-chest-opener-or-modified-anjaneyasana.jpg"],
  [/forward fold|paschimottanasana/i, "/yoga/poses/forward-bend-with-knee-touching-the-head.jpg"],
  [/side bend/i, "/yoga/side-bend.jpeg"],
  [/goddess|malasana/i, "/yoga/goddess.jpeg"],
];
const photoFor = (name: string, own?: string) => own ?? PHOTO.find(([re]) => re.test(name))?.[1];

const LEVELS = ["Everyone", "Beginner", "Intermediate"] as const;

export default function YogaChecklist() {
  const [id, setId] = useState<string>(SEQUENCES[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("Everyone");
  const shown = SEQUENCES.filter((x) => level === "Everyone" || x.level === "All levels" || x.level.includes(level));
  useEffect(() => {
    const sync = () => { const h = window.location.hash.slice(1); if (SEQUENCES.some((s) => s.id === h)) setId(h); };
    const t = setTimeout(sync, 0);
    window.addEventListener("hashchange", sync);
    return () => { clearTimeout(t); window.removeEventListener("hashchange", sync); };
  }, []);
  const s = SEQUENCES.find((x) => x.id === id)!;
  const ticked = s.poses.filter((p) => done[s.id + p.name]).length;

  return (
    <div className="space-y-5">
      <div role="group" aria-label="Your level" className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-gray-700">Your level:</span>
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)}
            className={`min-h-9 rounded-lg px-3 text-xs font-bold border ${l === level ? "bg-gray-900 border-gray-900 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
            {l}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Sequence" className="flex flex-wrap gap-2">
        {shown.map((x) => (
          <button key={x.id} id={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
            className={`scroll-mt-20 min-h-10 rounded-full px-4 text-sm font-bold border ${x.id === id ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-emerald-200 text-emerald-800"}`}>
            {x.emoji} {x.title}
          </button>
        ))}
      </div>
      <section className="rounded-2xl bg-white border border-emerald-100 p-5">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h2 className="font-black text-gray-900 text-lg">{s.emoji} {s.title}</h2>
          <span className="text-xs font-bold text-emerald-700" aria-live="polite">{ticked}/{s.poses.length}</span>
        </div>
        <p className="text-xs text-gray-500 mb-4">{s.duration} · {s.level} · {s.goal}</p>
        <ol className="space-y-2">
          {s.poses.map((p, i) => (
            <li key={p.name}>
              <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-emerald-50 p-3">
                <input type="checkbox" className="mt-1 h-5 w-5 accent-emerald-600" checked={!!done[s.id + p.name]}
                  onChange={(e) => setDone({ ...done, [s.id + p.name]: e.target.checked })} />
                {photoFor(p.name, "image" in p ? (p.image as string) : undefined) && (
                  <span className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-emerald-50">
                    <Image src={photoFor(p.name, "image" in p ? (p.image as string) : undefined)!} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                )}
                <span className="flex-1 text-sm">
                  <span className={`font-bold ${done[s.id + p.name] ? "line-through text-gray-400" : "text-gray-900"}`}>{i + 1}. {p.name}</span>
                  <span className="text-gray-500"> · {p.duration}</span>
                  <span className="block text-gray-600">{p.cue}</span>
                </span>
              </label>
            </li>
          ))}
        </ol>
        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <p><strong>Breath:</strong> {s.breath}</p>
          <p><strong>Closing:</strong> {s.closing}</p>
          <p className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-amber-900">💡 {s.tip}</p>
        </div>
      </section>
    </div>
  );
}
