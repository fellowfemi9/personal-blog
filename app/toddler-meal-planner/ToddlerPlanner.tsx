"use client";

// Inputs stay in component state only: a child's age, weight, and height are never
// saved to storage or sent anywhere (ADR-019).
import Link from "next/link";
import { useState } from "react";
import {
  ALLERGENS, ALLERGEN_LABELS, AMDR, CM_PER_IN, LB_PER_KG, SLOTS, buildDayPlan, calcTargets,
  type Allergen, type DayPlan, type TargetResult,
} from "@/lib/toddlerPlanner";

const input = "min-h-11 w-full rounded-xl border border-emerald-200 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600";
const pct = (r: readonly [number, number]) => `${Math.round(r[0] * 100)}–${Math.round(r[1] * 100)}%`;
const fmt = (n: number) => n.toLocaleString("en-US");

function UnitToggle<T extends string>({ value, options, onChange, label }: { value: T; options: T[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-emerald-200 overflow-hidden text-xs font-bold">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
          className={`px-2.5 py-1 ${value === o ? "bg-emerald-600 text-white" : "bg-white text-emerald-700"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function TargetsCalculator() {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("lb");
  const [height, setHeight] = useState("");
  const [heightUnit, setHeightUnit] = useState<"in" | "cm">("in");
  const [result, setResult] = useState<TargetResult | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const w = Number(weight);
    const h = height.trim() === "" ? undefined : Number(height);
    setResult(calcTargets({
      ageMonths: age.trim() === "" ? NaN : Number(age),
      weightKg: weightUnit === "kg" ? w : w / LB_PER_KG,
      heightCm: h === undefined ? undefined : heightUnit === "cm" ? h : h * CM_PER_IN,
    }));
  }

  return (
    <div>
      <form onSubmit={submit} className="grid sm:grid-cols-3 gap-4">
        <label className="block text-sm font-semibold text-gray-800">
          Age (months)
          <input className={input + " mt-1"} inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 18" />
        </label>
        <div className="text-sm font-semibold text-gray-800">
          <div className="flex items-center justify-between">
            <label htmlFor="tp-weight">Weight</label>
            <UnitToggle label="Weight unit" value={weightUnit} options={["lb", "kg"]} onChange={setWeightUnit} />
          </div>
          <input id="tp-weight" className={input + " mt-1"} inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={weightUnit === "lb" ? "e.g. 24" : "e.g. 11"} />
        </div>
        <div className="text-sm font-semibold text-gray-800">
          <div className="flex items-center justify-between">
            <label htmlFor="tp-height">Height <span className="font-normal text-gray-500">(optional)</span></label>
            <UnitToggle label="Height unit" value={heightUnit} options={["in", "cm"]} onChange={setHeightUnit} />
          </div>
          <input id="tp-height" className={input + " mt-1"} inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} placeholder={heightUnit === "in" ? "e.g. 32" : "e.g. 81"} />
        </div>
        <button type="submit" className="sm:col-span-3 min-h-11 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Show daily ranges
        </button>
      </form>
      <p className="text-xs text-gray-500 mt-2">Nothing you enter is saved or sent anywhere. It stays on this page until you leave.</p>

      <div aria-live="polite" className="mt-5">
        {result?.kind === "invalid" && <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{result.message}</p>}
        {result?.kind === "infant" && (
          <p className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-sm text-sky-900">
            Under 12 months, there&apos;s no macro math to do. Breast milk or infant formula is designed to supply the right balance. When you start
            solids (around 6 months), focus on iron- and zinc-rich foods and follow your baby&apos;s cues. See the{" "}
            <Link className="underline" href="/posts/babys-first-year?tab=feeding">Baby&apos;s First Year feeding guide</Link>.
          </p>
        )}
        {result?.kind === "older" && (
          <p className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-sm text-sky-900">
            This planner covers ages 12–36 months. From age 4, the reference ranges change (for example, fat drops to 25–35% of calories), so ask your
            pediatrician or a registered dietitian for guidance.
          </p>
        )}
        {result?.kind === "ok" && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs font-bold tracking-widest uppercase text-emerald-700">Estimated energy</p>
              <p className="text-2xl font-black text-gray-900">{fmt(result.calories[0])}–{fmt(result.calories[1])} kcal a day</p>
              <p className="text-xs text-gray-600 mt-1">
                80–100 kcal per kg of body weight.
                {result.heightCalories !== undefined && <> The AAP height rule of thumb (about 40 kcal per inch) gives about {fmt(result.heightCalories)} kcal.</>}
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {([["Fat", "fat", AMDR.fat, "9 kcal/g"], ["Carbohydrates", "carbs", AMDR.carbs, "4 kcal/g"], ["Protein", "protein", AMDR.protein, "4 kcal/g"]] as const).map(([label, key, share, conv]) => (
                <div key={key} className="rounded-2xl bg-white border border-emerald-100 p-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-emerald-700">{label}</p>
                  <p className="text-xl font-black text-gray-900">{result.grams[key][0]}–{result.grams[key][1]} g</p>
                  <p className="text-xs text-gray-600">{pct(share)} of calories · {conv}{key === "protein" ? " · at least 13 g" : ""}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600">
              These are broad ranges for healthy toddlers, not daily targets to hit. You don&apos;t need to count or weigh food. A varied plate over a
              week matters more than any single day.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function MealPlanner() {
  const [excluded, setExcluded] = useState<Allergen[]>([]);
  // First render uses a fixed pick so server and client HTML match; "New day" shuffles.
  const [plan, setPlan] = useState<DayPlan>(() => buildDayPlan([], () => 0));

  function toggle(a: Allergen) {
    const next = excluded.includes(a) ? excluded.filter((x) => x !== a) : [...excluded, a];
    setExcluded(next);
    setPlan(buildDayPlan(next));
  }

  return (
    <div>
      <fieldset className="mb-4">
        <legend className="text-sm font-semibold text-gray-800 mb-2">Leave out</legend>
        <div className="flex flex-wrap gap-2">
          {ALLERGENS.map((a) => (
            <button key={a} type="button" aria-pressed={excluded.includes(a)} onClick={() => toggle(a)}
              className={`min-h-10 rounded-full border px-3 text-sm font-semibold transition ${excluded.includes(a) ? "bg-rose-600 border-rose-600 text-white" : "bg-white border-emerald-200 text-gray-700 hover:border-emerald-400"}`}>
              {excluded.includes(a) ? "✕ " : ""}{ALLERGEN_LABELS[a]}
            </button>
          ))}
        </div>
      </fieldset>

      <ol className="space-y-3" aria-live="polite">
        {SLOTS.map((slot) => {
          const m = plan[slot.id];
          return (
            <li key={slot.id} className="rounded-2xl bg-white border border-emerald-100 p-4">
              <p className="text-xs font-bold tracking-widest uppercase text-emerald-700"><span aria-hidden>{slot.emoji}</span> {slot.label}</p>
              {m ? (
                <>
                  <p className="font-black text-gray-900 mt-0.5">{m.name}</p>
                  <p className="text-sm text-gray-600">{m.how}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Good for: {m.focus.join(", ")}
                    {m.allergens.length > 0 && <> · Contains: {m.allergens.map((a) => ALLERGEN_LABELS[a].toLowerCase()).join(", ")}</>}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-600 mt-1">No prepared idea fits these choices. Ask your pediatrician or a registered dietitian for options.</p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap gap-3 mt-4 print:hidden">
        <button type="button" onClick={() => setPlan(buildDayPlan(excluded))} className="min-h-11 rounded-xl bg-emerald-600 px-5 text-white font-bold hover:bg-emerald-700">
          🔀 New day
        </button>
        <button type="button" onClick={() => window.print()} className="min-h-11 rounded-xl border border-emerald-300 bg-white px-5 font-bold text-emerald-800 hover:border-emerald-500">
          🖨️ Print this day
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-3">
        Ideas are vegetarian, with a few egg options. Check every ingredient label yourself. If your child has a diagnosed allergy, follow your allergist&apos;s plan.
      </p>
    </div>
  );
}
