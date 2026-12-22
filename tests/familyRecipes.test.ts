import { test } from "node:test";
import assert from "node:assert/strict";
import { FIT_RECIPES } from "../lib/familyRecipes.ts";
import { POSES } from "../lib/yogaPoses.ts";
import { existsSync } from "node:fs";

test("Femi9 Fit recipes declare allergens and make no health claims", () => {
  const hints: [string, RegExp][] = [["dairy", /(?<!almond )\bmilk(?! of choice)|yogurt|cheese|feta|paneer|ghee/i], ["egg", /\begg/i], ["nuts", /almond|peanut|cashew/i], ["sesame", /sesame|tahini/i], ["gluten", /wheat|barley|semolina/i]];
  for (const m of FIT_RECIPES) {
    const t = [m.how, ...m.recipe.ingredients, ...m.recipe.steps].join(" ");
    for (const [a, re] of hints) if (re.test(t)) assert.ok((m.allergens as string[]).includes(a), `${m.id} should list ${a}`);
    assert.doesNotMatch(t + m.name, /cure|treat|balance(s)? hormones|detox/i, m.id);
  }
});

test("every pose photo exists", () => {
  for (const p of POSES) if (p.image) assert.ok(existsSync("public" + p.image), p.image);
  assert.ok(POSES.length >= 40);
});
