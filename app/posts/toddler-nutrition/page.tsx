import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import { DisclaimerBanner } from "@/app/components/HealthDisclaimer";
import StageChecklist from "./StageChecklist";
import { ALLERGEN_INTRO as A } from "@/lib/toddlerStages";

export const metadata: Metadata = {
  title: "Baby & Toddler Nutrition, 6 Months to 3 Years | Femi9 Power",
  description: "A daily checklist and macronutrient guide from 6 months to 3 years.",
};

export default function ToddlerNutritionPage() {
  return (
    <div className="min-h-screen" style={{ background: "#fdf8f4" }}>
      <PageHeader title="Baby & Toddler Nutrition" accent="text-orange-400" />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>6 Months to 3 Years</h1>
          <p className="text-sm text-gray-600">Pick an age to see the day&apos;s macros and a checklist. Ranges are broad guides for healthy children, not targets to count.</p>
        </div>
        <DisclaimerBanner />
        <StageChecklist />
        <section id="allergens" className="scroll-mt-20 rounded-2xl bg-white border border-orange-100 p-5 space-y-4">
          <h2 className="font-black text-gray-900 text-lg">🥜 Introducing allergens (from about 6 months)</h2>
          <p className="text-sm text-gray-700">Introducing common allergens early, around 6 months and never before 4 months, once your baby is ready for solids, helps lower the risk of food allergy. Waiting doesn&apos;t help.</p>
          <div className="grid sm:grid-cols-3 gap-3">
            {A.risk.map((r) => (
              <div key={r.title} className="rounded-xl bg-orange-50 p-3">
                <p className="text-xs font-bold uppercase text-orange-700">{r.title}</p>
                <p className="text-sm text-gray-700 mt-1">{r.text}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm mb-2">How to do it</p>
            <ol className="space-y-2">
              {A.steps.map((st, i) => (
                <li key={st} className="flex gap-2 text-sm text-gray-700">
                  <span className="flex-shrink-0 h-5 w-5 rounded-full bg-orange-500 text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-gray-900 text-sm">Signs of a reaction (usually within minutes to 2 hours)</p>
            <p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900"><strong>Mild:</strong> {A.mild}</p>
            <p role="alert" className="rounded-xl bg-red-50 border border-red-300 p-3 text-sm text-red-900"><strong>🚨 Severe (anaphylaxis):</strong> {A.severe}</p>
          </div>
          <p className="text-xs text-gray-500">More detail: {A.sources}</p>
        </section>
        <p className="text-xs text-gray-500">
          Sources: National Academies Dietary Reference Intakes and AAP feeding guidance. Ask your pediatrician about your child&apos;s needs. For recipes and a day planner,
          see the <Link href="/toddler-meal-planner" className="underline">Toddler Meal Planner</Link>.
        </p>
      </main>
    </div>
  );
}
