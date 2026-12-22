import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import { DisclaimerBanner } from "@/app/components/HealthDisclaimer";
import { CHOKING_HAZARDS, FEEDING_TIPS, REFERENCE_DRIS } from "@/lib/toddlerPlanner";
import { MealPlanner, TargetsCalculator } from "./ToddlerPlanner";

export const metadata: Metadata = {
  title: "Toddler Meal Planner | Femi9 Power",
  description: "Estimate daily energy and macronutrient ranges for toddlers aged 1–3 and build a day of simple vegetarian meals, with allergen filters.",
  alternates: { canonical: "/toddler-meal-planner" },
};

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

function Card({ id, emoji, title, children }: { id: string; emoji: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 rounded-3xl bg-white border border-emerald-100 shadow-sm p-5 sm:p-8 print:shadow-none print:border-0">
      <h2 id={`${id}-title`} className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-2" style={serif}>
        <span aria-hidden>{emoji}</span> {title}
      </h2>
      {children}
    </section>
  );
}

export default function ToddlerMealPlannerPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f4f8f5" }}>
      <div className="print:hidden"><PageHeader title="Toddler Meal Planner" accent="text-emerald-400" /></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <div className="text-center print:hidden">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3" style={serif}>Toddler Meal Planner</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            For ages 1–3. Get a rough idea of daily energy and macronutrient ranges, then plan a day of simple, toddler-safe meals. Everything here is
            prepared in advance from published reference values. Nothing is AI-generated.
          </p>
        </div>

        <div className="print:hidden"><DisclaimerBanner /></div>

        <div className="print:hidden">
          <Card id="ranges" emoji="🧮" title="Daily ranges">
            <TargetsCalculator />
          </Card>
        </div>

        <Card id="plan" emoji="🍽️" title="Plan a day">
          <MealPlanner />
        </Card>

        <div className="print:hidden space-y-8">
          <Card id="safety" emoji="⚠️" title="Choking safety">
            <p className="text-sm text-gray-700 leading-relaxed">{CHOKING_HAZARDS}</p>
          </Card>

          <Card id="tips" emoji="💡" title="Feeding tips">
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed list-disc pl-5">
              {FEEDING_TIPS.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Card>

          <Card id="reference" emoji="📊" title="Reference values, ages 1–3">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="text-xs uppercase tracking-wider text-emerald-700">
                    <th className="py-2 pr-3">Nutrient</th><th className="py-2 pr-3">Amount</th><th className="py-2">Where to find it</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-50 text-gray-700">
                  {REFERENCE_DRIS.map((r) => (
                    <tr key={r.nutrient}>
                      <td className="py-2 pr-3 font-semibold">{r.nutrient}</td>
                      <td className="py-2 pr-3 whitespace-nowrap">{r.amount}</td>
                      <td className="py-2">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              Sources: National Academies Dietary Reference Intakes (RDA, AI, and acceptable macronutrient distribution ranges for ages 1–3) and
              American Academy of Pediatrics feeding guidance. RDA and AI values describe healthy populations, not individual needs. Children with
              medical conditions, food allergies, restricted diets, or growth concerns should see a pediatrician or registered dietitian.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
