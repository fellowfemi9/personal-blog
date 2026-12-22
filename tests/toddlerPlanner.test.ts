// Toddler Meal Planner (ADR-019): reference math, meal-idea safety, allergen filtering.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALLERGENS, MEAL_IDEAS, RECIPE_SOURCES, SLOTS, availableIdeas, buildDayPlan, calcTargets, type Allergen, type MealIdea } from "../lib/toddlerPlanner.ts";

const fullText = (m: MealIdea) => [m.how, ...m.recipe.ingredients, ...m.recipe.steps].join(" \n ");

test("12–36 months: weight-based energy and DRI macro ranges", () => {
  const r = calcTargets({ ageMonths: 18, weightKg: 11 });
  assert.equal(r.kind, "ok");
  if (r.kind !== "ok") return;
  assert.deepEqual(r.calories, [880, 1100]);
  assert.deepEqual(r.grams.fat, [Math.round(880 * 0.3 / 9), Math.round(1100 * 0.4 / 9)]);
  assert.deepEqual(r.grams.carbs, [Math.round(880 * 0.45 / 4), Math.round(1100 * 0.65 / 4)]);
  assert.equal(r.grams.protein[0], 13, "protein never below the 13 g RDA");
  assert.equal(r.grams.protein[1], Math.round(1100 * 0.2 / 4));
  assert.equal(r.heightCalories, undefined);
});

test("height rule of thumb is ~40 kcal per inch", () => {
  const r = calcTargets({ ageMonths: 24, weightKg: 12, heightCm: 34 * 2.54 });
  assert.equal(r.kind === "ok" && r.heightCalories, 1360);
});

test("ages outside 12–36 months and implausible inputs never get numbers", () => {
  assert.equal(calcTargets({ ageMonths: 6, weightKg: 7 }).kind, "infant");
  assert.equal(calcTargets({ ageMonths: 11.9, weightKg: 9 }).kind, "infant");
  assert.equal(calcTargets({ ageMonths: 37, weightKg: 15 }).kind, "older");
  assert.equal(calcTargets({ ageMonths: NaN, weightKg: 10 }).kind, "invalid");
  assert.equal(calcTargets({ ageMonths: 18, weightKg: 26 }).kind, "invalid", "pounds typed as kg");
  assert.equal(calcTargets({ ageMonths: 18, weightKg: 0 }).kind, "invalid");
  assert.equal(calcTargets({ ageMonths: 18, weightKg: 11, heightCm: 32 }).kind, "invalid", "inches typed as cm");
});

test("every meal slot has an option under any allergen exclusion, even all of them", () => {
  const sets: Allergen[][] = [[], ...ALLERGENS.map((a) => [a]), [...ALLERGENS]];
  for (const ex of sets) {
    for (const slot of SLOTS) assert.ok(availableIdeas(ex, slot.pool).length > 0, `${slot.id} without ${ex.join(",")}`);
    const plan = buildDayPlan(ex, () => 0.5);
    for (const slot of SLOTS) {
      const m = plan[slot.id];
      assert.ok(m);
      assert.ok(!m.allergens.some((a) => ex.includes(a)), `${m.id} contains excluded allergen`);
    }
  }
});

test("lunch and dinner differ when there's a choice", () => {
  for (const r of [0, 0.3, 0.99]) {
    const p = buildDayPlan([], () => r);
    assert.notEqual(p.lunch?.id, p.dinner?.id);
  }
});

test("meal ideas and recipes declare the allergens their ingredients imply", () => {
  const hints: [Allergen, RegExp][] = [
    ["dairy", /\bmilk|yogurt|cheese|paneer|ghee|\bcurd/i],
    ["egg", /\begg/i],
    ["gluten", /wheat|semolina|sooji|daliya|\boats\b|pasta|roti|paratha|toast|bread|tortilla|atta/i],
    ["nuts", /peanut|almond|cashew|nut butter/i],
    ["sesame", /hummus|sesame|tahini/i],
    ["soy", /tofu|\bsoy/i],
  ];
  for (const m of MEAL_IDEAS)
    for (const [a, re] of hints) if (re.test(fullText(m))) assert.ok(m.allergens.includes(a), `${m.id} should list ${a}`);
});

test("every idea has an easy-to-follow recipe", () => {
  const ids = new Set<string>();
  for (const m of MEAL_IDEAS) {
    assert.ok(!ids.has(m.id), `duplicate id ${m.id}`);
    ids.add(m.id);
    const r = m.recipe;
    assert.ok(r.minutes > 0 && r.minutes <= 45, `${m.id} time`);
    assert.ok(r.makes.length > 0, m.id);
    assert.ok(r.ingredients.length >= 1 && r.ingredients.length <= 8, `${m.id} ingredient count`);
    assert.ok(r.steps.length >= 1 && r.steps.length <= 6, `${m.id} step count`);
    for (const st of r.steps) assert.ok(st.length <= 180, `${m.id} step too long: ${st}`);
    for (const src of r.inspiredBy ?? []) assert.ok(src in RECIPE_SOURCES, `${m.id} unknown source ${src}`);
  }
});

test("recipes have no added sugar, jaggery, honey, or unsafe nut/seed forms", () => {
  for (const m of MEAL_IDEAS) {
    const ing = m.recipe.ingredients.join(" ");
    assert.doesNotMatch(ing, /sugar|jaggery|honey|syrup|chikki/i, m.id);
    assert.doesNotMatch(fullText(m), /whole (grape|nut|peanut|cashew|almond)|pomegranate|popcorn|hot dog|candy|marshmallow/i, m.id);
    if (/\bpeanuts\b/i.test(ing)) assert.match(ing, /powder/i, `${m.id}: peanuts must be powdered`);
    if (/grape/i.test(fullText(m))) assert.match(fullText(m), /quarter/i, m.id);
    if (/nut butter|peanut butter|almond butter/i.test(fullText(m))) assert.match(fullText(m), /thin|stir/i, m.id);
  }
});

test("recipe sources are https links with an honest note", () => {
  for (const s of Object.values(RECIPE_SOURCES)) {
    assert.equal(new URL(s.url).protocol, "https:");
    assert.ok(s.note.length > 20);
  }
});

test("planner inputs are never persisted or sent", () => {
  const src = readFileSync("app/toddler-meal-planner/ToddlerPlanner.tsx", "utf8");
  assert.doesNotMatch(src, /localStorage|sessionStorage|fetch\(|document\.cookie/);
});
