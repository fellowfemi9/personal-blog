import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import { RECIPE_BASICS } from "@/lib/toddlerPlanner";
import { RecipeBox } from "@/app/toddler-meal-planner/ToddlerPlanner";
import { FIT_RECIPES, SEED_CYCLING_NOTE } from "@/lib/familyRecipes";

export const metadata: Metadata = { title: "Recipes for the Family | Femi9 Power", description: "Simple, step-by-step Indian and vegetarian recipes with ingredient checklists and allergen filters." };

export default function RecipesGuide() {
  return (
    <div className="min-h-screen" style={{ background: "#f4f8f5" }}>
      <PageHeader title="Recipes for the Family" accent="text-emerald-400" />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Recipes for the Family</h1>
          <p className="text-sm text-gray-600">Femi9 Fit recipes for mom, and toddler-friendly Indian and vegetarian recipes. Open a recipe, tick off ingredients, and follow the steps.</p>
          <nav className="mt-4 flex flex-wrap justify-center gap-2 text-sm font-bold">{[["#fit", "💪 Femi9 Fit (for mom)"], ["#kids", "🧒 Toddler-friendly recipes"]].map(([h, l]) => <a key={h} href={h} className="min-h-10 inline-flex items-center rounded-full bg-white border border-emerald-200 px-4 text-emerald-800">{l}</a>)}</nav>
        </div>
        <section id="fit" className="scroll-mt-20 rounded-2xl bg-white border border-emerald-100 p-5 space-y-3">
          <h2 className="text-xl font-black text-gray-900">💪 Femi9 Fit: recipes for mom</h2>
          <p className="text-sm text-gray-700">Seed cycling snacks and high-protein, whole-food meals.</p>
          <p className="text-xs rounded-xl bg-amber-50 border border-amber-200 p-3 text-amber-900">{SEED_CYCLING_NOTE}</p>
          <RecipeBox ideas={FIT_RECIPES} />
        </section>
        <h2 id="kids" className="scroll-mt-20 text-xl font-black text-gray-900 pt-2">🧒 Toddler-Friendly Recipes</h2>
        <section className="rounded-2xl bg-white border border-emerald-100 p-5">
          <p className="font-bold text-gray-900 mb-2">Before you start</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">{RECIPE_BASICS.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section className="rounded-2xl bg-white border border-emerald-100 p-5"><RecipeBox /></section>
      </main>
    </div>
  );
}
