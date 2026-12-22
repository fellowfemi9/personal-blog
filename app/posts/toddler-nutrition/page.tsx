import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import { DisclaimerBanner } from "@/app/components/HealthDisclaimer";
import StageChecklist from "./StageChecklist";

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
        <p className="text-xs text-gray-500">
          Sources: National Academies Dietary Reference Intakes and AAP feeding guidance. Ask your pediatrician about your child&apos;s needs. For recipes and a day planner,
          see the <Link href="/toddler-meal-planner" className="underline">Toddler Meal Planner</Link>.
        </p>
      </main>
    </div>
  );
}
