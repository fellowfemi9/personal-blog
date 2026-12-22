import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import { RECIPE_BASICS } from "@/lib/toddlerPlanner";
import { RecipeBox } from "@/app/toddler-meal-planner/ToddlerPlanner";

export const metadata: Metadata = { title: "Recipes | Femi9 Power", description: "Simple, step-by-step Indian and vegetarian recipes with ingredient checklists and allergen filters." };

export default function RecipesGuide() {
  return (
    <div className="min-h-screen" style={{ background: "#f4f8f5" }}>
      <PageHeader title="Recipes" accent="text-emerald-400" />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Recipes</h1>
          <p className="text-sm text-gray-600">Simple Indian and vegetarian dishes for the whole family, sized for little ones. Open a recipe, tick off ingredients, and follow the steps.</p>
        </div>
        <section className="rounded-2xl bg-white border border-emerald-100 p-5">
          <p className="font-bold text-gray-900 mb-2">Before you start</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">{RECIPE_BASICS.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section className="rounded-2xl bg-white border border-emerald-100 p-5"><RecipeBox /></section>
      </main>
    </div>
  );
}
