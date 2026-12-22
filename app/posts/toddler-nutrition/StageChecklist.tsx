"use client";

// Ticks and weight stay in component state; nothing is saved or sent.
import { useEffect, useState } from "react";
import { STAGES, stageGrams } from "@/lib/toddlerStages";

const pct = (r: [number, number]) => `${Math.round(r[0] * 100)}–${Math.round(r[1] * 100)}%`;

export default function StageChecklist() {
  const [stageId, setStageId] = useState(STAGES[0].id);
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [done, setDone] = useState<Record<string, boolean>>({});
  // Sidebar links (#6-9mo, #12-24mo, …) pick the age.
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (STAGES.some((x) => x.id === id)) setStageId(id);
    };
    const t = setTimeout(sync, 0);
    window.addEventListener("hashchange", sync);
    return () => { clearTimeout(t); window.removeEventListener("hashchange", sync); };
  }, []);
  const s = STAGES.find((x) => x.id === stageId)!;
  const kg = unit === "kg" ? Number(weight) : Number(weight) / 2.2046;
  const valid = weight.trim() !== "" && kg >= 5 && kg <= 25;
  const grams = valid ? stageGrams(s, kg) : null;
  const ticked = s.checklist.filter((c) => done[s.id + c]).length;

  const rows: [string, [number, number], string][] = [["Fat", s.fat, "fat"], ["Carbs", s.carbs, "carbs"], ["Protein", s.protein, "protein"]];

  return (
    <div className="space-y-5">
      <div role="group" aria-label="Age" className="flex flex-wrap gap-2">
        {STAGES.map((x) => (
          <button key={x.id} id={x.id} type="button" aria-pressed={x.id === stageId} onClick={() => setStageId(x.id)}
            className={`scroll-mt-20 min-h-10 rounded-full px-4 text-sm font-bold border ${x.id === stageId ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-orange-200 text-orange-800"}`}>
            {x.label}
          </button>
        ))}
      </div>

      <section className="rounded-2xl bg-white border border-orange-100 p-5">
        <h2 className="font-black text-gray-900 mb-3">Macros for the day · {s.label}</h2>
        <div className="flex flex-wrap items-end gap-2 mb-4">
          <label className="text-sm font-semibold text-gray-800">Weight (optional)
            <input inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={unit === "lb" ? "e.g. 20" : "e.g. 9"}
              className="mt-1 block w-32 min-h-10 rounded-xl border border-orange-200 px-3" />
          </label>
          <button type="button" onClick={() => setUnit(unit === "lb" ? "kg" : "lb")} className="min-h-10 rounded-xl border border-orange-200 px-3 text-sm font-bold text-orange-800">{unit}</button>
        </div>
        {weight.trim() !== "" && !valid && <p className="text-sm text-amber-800 mb-3">Check the weight and the lb/kg setting.</p>}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-orange-50 p-3">
            <p className="text-xs font-bold uppercase text-orange-700">Energy</p>
            <p className="font-black text-gray-900">{grams ? `${grams.kcal[0]}–${grams.kcal[1]} kcal` : `${s.kcalPerKg[0]}–${s.kcalPerKg[1]} kcal/kg`}</p>
          </div>
          {rows.map(([label, r, key]) => (
            <div key={label} className="rounded-xl bg-orange-50 p-3">
              <p className="text-xs font-bold uppercase text-orange-700">{label}</p>
              <p className="font-black text-gray-900">{grams ? `${grams[key as "fat"][0]}–${grams[key as "fat"][1]} g` : pct(r)}</p>
              <p className="text-xs text-gray-600">{grams ? `${pct(r)} of calories` : "of calories"}{key === "protein" ? ` · at least ${s.proteinMinG} g` : ""}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-600 mt-3">{s.note}</p>
        <p className="text-xs text-gray-500 mt-1">{s.dri}</p>
      </section>

      <section className="rounded-2xl bg-white border border-orange-100 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-black text-gray-900">Today&apos;s checklist</h2>
          <span className="text-xs font-bold text-orange-700" aria-live="polite">{ticked}/{s.checklist.length}</span>
        </div>
        <ul className="space-y-2">
          {s.checklist.map((c) => (
            <li key={c}>
              <label className="flex items-start gap-3 text-sm text-gray-800 cursor-pointer">
                <input type="checkbox" className="mt-0.5 h-5 w-5 accent-orange-500" checked={!!done[s.id + c]}
                  onChange={(e) => setDone({ ...done, [s.id + c]: e.target.checked })} />
                <span className={done[s.id + c] ? "line-through text-gray-400" : ""}>{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
