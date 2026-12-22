import { test } from "node:test";
import assert from "node:assert/strict";
import { STAGES, stageGrams } from "../lib/toddlerStages.ts";

test("stages cover 6 months to 3 years with DRI-consistent ranges", () => {
  assert.deepEqual(STAGES.map((s) => s.id), ["6-9mo", "9-12mo", "12-24mo", "24-36mo"]);
  for (const s of STAGES.slice(2)) {
    assert.deepEqual([s.fat, s.carbs, s.protein], [[0.3, 0.4], [0.45, 0.65], [0.05, 0.2]]);
    assert.equal(s.proteinMinG, 13);
  }
  for (const s of STAGES.slice(0, 2)) assert.match(s.checklist.join(" "), /No honey/);
});

test("grams for the day", () => {
  const g = stageGrams(STAGES[2], 11);
  assert.deepEqual(g.kcal, [880, 1100]);
  assert.deepEqual(g.fat, [29, 49]);
  assert.deepEqual(g.protein, [13, 55]);
  assert.equal(stageGrams(STAGES[0], 8).protein[0], 16);
  assert.equal(stageGrams(STAGES[0], 5).protein[0], 11, "never below the 11 g DRI");
});

test("allergen guidance keeps the safety essentials", async () => {
  const { ALLERGEN_INTRO: A } = await import("../lib/toddlerStages.ts");
  const all = JSON.stringify(A);
  assert.match(A.severe, /911/);
  assert.match(all, /never before 4 months|4–6 months/);
  assert.match(all, /one new allergen at a time/i);
  assert.doesNotMatch(all, /whole (peanut|nut)s? (are|is) (fine|safe)/i);
});
