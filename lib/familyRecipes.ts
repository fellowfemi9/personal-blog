// Femi9 Fit: recipes for mom (written for Femi9 from the owner's notes). Seed cycling
// is a traditional practice; evidence for hormone effects is limited, so recipes are
// presented as nutritious food, without health claims (ADR-014).
import type { MealIdea } from "./toddlerPlanner.ts";

export const SEED_CYCLING_NOTE =
  "Seed cycling pairs seeds with the two halves of a 28-day cycle: flax and pumpkin on days 1–14, sesame and sunflower on days 15–28, about 1 tablespoon of each ground seed a day. It's a traditional practice and research on hormone effects is limited, so enjoy these as fiber- and mineral-rich food. These recipes aren't for toddlers (whole seeds, dates, and sweeteners).";

export const FIT_RECIPES: readonly MealIdea[] = [
  {
    id: "f-laddoo", pool: "snack", name: "Flax and pumpkin seed laddoos (days 1–14)",
    how: "No-cook bites of ground flax and pumpkin seeds bound with dates and almond butter. One a day.",
    focus: ["fiber", "omega-3", "zinc"], allergens: ["nuts"],
    recipe: {
      minutes: 15, makes: "14 laddoos (one a day for 14 days)",
      ingredients: ["½ cup raw pumpkin seeds", "½ cup flaxseeds", "½ cup pitted Medjool dates", "1 tbsp almond butter", "A pinch of ground cardamom"],
      steps: [
        "Pulse the pumpkin seeds and flaxseeds into a coarse meal.",
        "Add the dates, almond butter, and cardamom and pulse until the mix sticks together when pressed.",
        "Roll into 14 small balls.",
        "Refrigerate in an airtight box for up to 2 weeks.",
      ],
      tip: "Grind flax fresh, or keep ground flax in the fridge so it doesn't go rancid.",
    },
  },
  {
    id: "f-podi", pool: "main", name: "Sesame and sunflower podi (days 15–28)",
    how: "A roasted seed-and-dal spice powder to spoon over rice, dosa, or roasted vegetables.",
    focus: ["calcium", "vitamin E", "protein"], allergens: ["sesame"],
    recipe: {
      minutes: 15, makes: "About 1 cup (2 tbsp a day)",
      ingredients: ["½ cup sesame seeds", "½ cup sunflower seeds", "2 tbsp roasted chana dal", "2 dried red chilies", "A pinch of asafoetida (choose a gluten-free one)", "Salt to taste"],
      steps: [
        "Dry-roast the sesame seeds on low heat until they pop and smell nutty. Set aside.",
        "Dry-roast the sunflower seeds, chana dal, and chilies for 3–4 minutes.",
        "Cool everything, then grind with the asafoetida and salt into a coarse powder.",
        "Store airtight. Spoon 2 tablespoons over steamed rice, dosa, or roasted vegetables.",
      ],
    },
  },
  {
    id: "f-smoothie", pool: "breakfast", name: "Everyday seed smoothie",
    how: "Almond milk, banana, spinach, and your current phase's ground seeds, with optional plant protein.",
    focus: ["protein", "fiber", "iron"], allergens: ["nuts"],
    recipe: {
      minutes: 5, makes: "1 glass",
      ingredients: ["1 cup unsweetened almond milk", "½ frozen banana", "1 handful spinach", "2 tbsp ground seeds for your phase", "1 scoop plant protein powder (optional; check the label)"],
      steps: ["Add everything to a blender.", "Blend until smooth, adding a splash of water if it's too thick."],
    },
  },
  {
    id: "f-bowl", pool: "main", name: "Sweet potato and crispy chickpea bowl",
    how: "Roasted sweet potato and chickpeas over quinoa and greens, with feta and lemon-tahini dressing.",
    focus: ["protein", "fiber", "iron"], allergens: ["dairy", "sesame"],
    recipe: {
      minutes: 35, makes: "2 bowls",
      ingredients: ["1 large sweet potato, cubed", "1 can chickpeas, rinsed and patted dry", "1 tbsp olive oil, smoked paprika, salt, and pepper", "1 cup cooked quinoa", "2 handfuls arugula", "2 tbsp crumbled feta", "Dressing: 1 tbsp tahini, juice of ½ lemon, water to thin"],
      steps: [
        "Heat the oven to 425°F (220°C).",
        "Toss the sweet potato and chickpeas with the oil and spices and roast for 25 minutes, turning once.",
        "Whisk the tahini, lemon, and water into a pourable dressing.",
        "Build bowls: arugula, quinoa, roasted sweet potato and chickpeas, feta, and dressing.",
      ],
    },
  },
  {
    id: "f-wrap", pool: "main", name: "High-protein cottage cheese wrap",
    how: "A baked cottage-cheese-and-egg flatbread filled with spiced paneer or tofu, greens, and avocado.",
    focus: ["protein", "calcium"], allergens: ["dairy", "egg"],
    recipe: {
      minutes: 35, makes: "1 large wrap",
      ingredients: ["1 cup cottage cheese", "¼ cup egg whites or 1 whole egg", "½ tsp Italian seasoning", "Filling: spiced paneer or tofu, greens, and sliced avocado"],
      steps: [
        "Heat the oven to 350°F (175°C) and line a baking sheet with parchment.",
        "Blend the cottage cheese, egg, and seasoning until smooth.",
        "Spread thinly on the parchment and bake 25–30 minutes until set and pliable.",
        "Cool for 5 minutes, peel off, fill, and roll up.",
      ],
      tip: "Using tofu in the filling adds soy.",
    },
  },
  {
    id: "f-chia", pool: "breakfast", name: "Blueberry cardamom chia pudding",
    how: "Chia soaked in milk and Greek yogurt with cardamom, topped with blueberries and seeds.",
    focus: ["fiber", "protein", "omega-3"], allergens: ["dairy"],
    recipe: {
      minutes: 5, makes: "1 jar (plus 2 hours chilling)",
      ingredients: ["3 tbsp chia seeds", "¾ cup milk of choice", "¼ cup plain Greek yogurt", "½ tsp ground cardamom", "A dash of maple syrup (optional)", "Fresh blueberries and your phase's seeds to top"],
      steps: [
        "Whisk the chia, milk, yogurt, cardamom, and maple syrup in a jar.",
        "Stir again after 5 minutes so the chia doesn't clump.",
        "Refrigerate at least 2 hours or overnight.",
        "Top with blueberries and seeds.",
      ],
    },
  },
];
