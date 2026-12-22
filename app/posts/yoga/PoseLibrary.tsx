"use client";

import Image from "next/image";
import { useState } from "react";
import { POSES } from "@/lib/yogaPoses";

const LEVELS = ["all", "beginner", "intermediate", "advanced"] as const;
const AVOID: Record<string, string> = { back: "back", knee: "knee", shoulder: "shoulder", neck: "neck", wrist: "wrist", hip: "hip" };

export default function PoseLibrary() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("beginner");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const shown = POSES.filter((p) => level === "all" || p.level === level);
  return (
    <div>
      <div role="group" aria-label="Pose level" className="flex flex-wrap gap-2 mb-4">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)}
            className={`min-h-10 rounded-full px-4 text-sm font-bold border capitalize ${l === level ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-emerald-200 text-emerald-800"}`}>
            {l === "all" ? `All ${POSES.length}` : l}
          </button>
        ))}
      </div>
      {level === "advanced" && (
        <p className="mb-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-900">
          Advanced poses (inversions, arm balances, deep backbends) need a strong practice. Learn them with a qualified teacher, use a wall or spotter, and skip them during pregnancy.
        </p>
      )}
      <ul className="grid sm:grid-cols-2 gap-4">
        {shown.map((p) => (
          <li key={p.id} className="rounded-2xl bg-white border border-emerald-100 overflow-hidden">
            {p.image && (
              <div className="relative aspect-[4/3] bg-emerald-50">
                <Image src={p.image} alt={`${p.name} demonstrated`} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />
              </div>
            )}
            <label className="flex items-start gap-3 p-4 cursor-pointer">
              <input type="checkbox" className="mt-1 h-5 w-5 accent-emerald-600" checked={!!done[p.id]} onChange={(e) => setDone({ ...done, [p.id]: e.target.checked })} />
              <span className="text-sm">
                <span className={`block font-bold ${done[p.id] ? "line-through text-gray-400" : "text-gray-900"}`}>{p.name}</span>
                <span className="block text-xs text-gray-500 capitalize">{p.sanskrit} · {p.level} · hold {p.hold}s</span>
                <span className="block text-gray-700 mt-1">{p.cue}</span>
                <span className="block text-gray-500 text-xs mt-1">🌬️ {p.breath}</span>
                {p.note && <span className="block text-gray-500 text-xs mt-1">↪ {p.note}</span>}
                {p.avoid.length > 0 && <span className="block text-xs text-rose-700 mt-1">Skip with a {p.avoid.map((a) => AVOID[a] ?? a).join(", ")} injury</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
