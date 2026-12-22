// Toddler Meal Planner (ADR-019): prepared content and plain arithmetic, no AI.
//
// Numbers are population reference values for ages 1–3 from the National Academies
// Dietary Reference Intakes (DRIs): AMDR fat 30–40%, carbohydrate 45–65%, protein
// 5–20% of calories; RDA protein 13 g, carbohydrate 130 g, iron 7 mg, calcium 700 mg,
// vitamin D 600 IU (15 mcg); AI fiber 19 g. Calorie estimates use the common
// 80–100 kcal per kg pediatric range and the AAP rule of thumb of ~40 kcal per inch
// of height. These are planning ranges for healthy toddlers, not individual targets.

export const MIN_MONTHS = 12;
export const MAX_MONTHS = 36;

export const AMDR = {
  fat: [0.3, 0.4],
  carbs: [0.45, 0.65],
  protein: [0.05, 0.2],
} as const;

export const REFERENCE_DRIS = [
  { nutrient: "Protein", amount: "13 g a day (RDA)", note: "About 1 cup of whole milk plus one small egg. Most toddlers get this easily." },
  { nutrient: "Carbohydrate", amount: "130 g a day (RDA)", note: "Mostly from whole grains, fruit, vegetables, beans, and milk." },
  { nutrient: "Fiber", amount: "19 g a day (AI)", note: "Whole grains, beans, lentils, fruit, and vegetables." },
  { nutrient: "Iron", amount: "7 mg a day (RDA)", note: "Beans, lentils, tofu, eggs, iron-fortified cereal, and leafy greens. Pair with vitamin C foods." },
  { nutrient: "Calcium", amount: "700 mg a day (RDA)", note: "Milk, yogurt, cheese, paneer, ragi, and calcium-set tofu." },
  { nutrient: "Vitamin D", amount: "600 IU (15 mcg) a day (RDA)", note: "Few foods have much; ask your pediatrician whether your child needs a supplement." },
] as const;

export type Range = [number, number];

export interface TargetInput {
  ageMonths: number;
  weightKg: number;
  heightCm?: number;
}

export type TargetResult =
  | { kind: "infant" }
  | { kind: "older" }
  | { kind: "invalid"; message: string }
  | {
      kind: "ok";
      calories: Range;
      heightCalories?: number;
      grams: { fat: Range; carbs: Range; protein: Range };
    };

export const LB_PER_KG = 2.2046226;
export const CM_PER_IN = 2.54;

const round10 = (n: number) => Math.round(n / 10) * 10;

export function calcTargets({ ageMonths, weightKg, heightCm }: TargetInput): TargetResult {
  if (!Number.isFinite(ageMonths)) return { kind: "invalid", message: "Enter your child's age in months." };
  if (ageMonths < MIN_MONTHS) return { kind: "infant" };
  if (ageMonths > MAX_MONTHS) return { kind: "older" };
  // Generous bounds that cover healthy toddlers while catching unit mix-ups (lb typed as kg).
  if (!Number.isFinite(weightKg) || weightKg < 6 || weightKg > 25)
    return { kind: "invalid", message: "That weight looks outside the usual toddler range. Check the number and the kg/lb setting." };
  if (heightCm !== undefined && (!Number.isFinite(heightCm) || heightCm < 60 || heightCm > 115))
    return { kind: "invalid", message: "That height looks outside the usual toddler range. Check the number and the cm/in setting." };

  const calories: Range = [round10(weightKg * 80), round10(weightKg * 100)];
  const [lo, hi] = calories;
  const g = (share: readonly [number, number], kcalPerGram: number): Range => [
    Math.round((lo * share[0]) / kcalPerGram),
    Math.round((hi * share[1]) / kcalPerGram),
  ];
  const protein = g(AMDR.protein, 4);
  protein[0] = Math.max(protein[0], 13); // never suggest less than the RDA
  return {
    kind: "ok",
    calories,
    heightCalories: heightCm === undefined ? undefined : round10((heightCm / CM_PER_IN) * 40),
    grams: { fat: g(AMDR.fat, 9), carbs: g(AMDR.carbs, 4), protein },
  };
}

// ── Meal ideas ──────────────────────────────────────────────────────────────
// Toddler-safe preparations: soft, small pieces; round foods quartered; nut butter
// thinly spread or stirred in, never by the spoonful. Vegetarian (sattvik-friendly)
// with a few egg options. Every idea lists its common allergens so families can
// filter them out.

export const ALLERGENS = ["dairy", "egg", "gluten", "nuts", "sesame", "soy"] as const;
export type Allergen = (typeof ALLERGENS)[number];
export const ALLERGEN_LABELS: Record<Allergen, string> = {
  dairy: "Dairy",
  egg: "Egg",
  gluten: "Gluten (wheat)",
  nuts: "Peanuts & tree nuts",
  sesame: "Sesame",
  soy: "Soy",
};

export type MealSlot = "breakfast" | "morningSnack" | "lunch" | "afternoonSnack" | "dinner";
export const SLOTS: { id: MealSlot; label: string; emoji: string; pool: "breakfast" | "snack" | "main" }[] = [
  { id: "breakfast", label: "Breakfast", emoji: "🌅", pool: "breakfast" },
  { id: "morningSnack", label: "Morning snack", emoji: "🍎", pool: "snack" },
  { id: "lunch", label: "Lunch", emoji: "🥣", pool: "main" },
  { id: "afternoonSnack", label: "Afternoon snack", emoji: "🧀", pool: "snack" },
  { id: "dinner", label: "Dinner", emoji: "🌙", pool: "main" },
];

export interface MealIdea {
  id: string;
  pool: "breakfast" | "snack" | "main";
  name: string;
  how: string;
  focus: string[]; // nutrients it's a good source of
  allergens: Allergen[];
}

export const MEAL_IDEAS: readonly MealIdea[] = [
  // Breakfast
  { id: "b-oats", pool: "breakfast", name: "Banana oatmeal", how: "Oats cooked soft in whole milk, with mashed banana and a thin swirl of peanut butter stirred in.", focus: ["fiber", "fat", "iron"], allergens: ["dairy", "nuts"] },
  { id: "b-ragi", pool: "breakfast", name: "Ragi porridge", how: "Finger-millet (ragi) flour cooked smooth in whole milk, topped with soft stewed apple.", focus: ["calcium", "iron", "fiber"], allergens: ["dairy"] },
  { id: "b-egg", pool: "breakfast", name: "Soft scrambled egg and toast", how: "Egg scrambled until fully set, with whole-wheat toast strips and mashed avocado.", focus: ["protein", "fat", "iron"], allergens: ["egg", "gluten"] },
  { id: "b-yogurt", pool: "breakfast", name: "Yogurt and pear", how: "Plain whole-milk yogurt with soft ripe pear pieces and a sprinkle of ground flaxseed.", focus: ["calcium", "protein", "fiber"], allergens: ["dairy"] },
  { id: "b-upma", pool: "breakfast", name: "Vegetable upma", how: "Semolina cooked soft with finely chopped carrots and peas and a little ghee.", focus: ["energy", "fiber"], allergens: ["gluten", "dairy"] },
  { id: "b-dosa", pool: "breakfast", name: "Mini moong dal chilla", how: "Thin, soft green-gram pancakes cut into strips, with mashed avocado to dip.", focus: ["protein", "iron", "fat"], allergens: [] },
  { id: "b-tofu", pool: "breakfast", name: "Tofu scramble", how: "Soft tofu crumbled and cooked with turmeric and finely chopped spinach, served with soft rice.", focus: ["protein", "calcium", "iron"], allergens: ["soy"] },
  // Mains (lunch or dinner)
  { id: "m-khichdi", pool: "main", name: "Moong dal khichdi", how: "Rice and split moong dal cooked soft with carrots and a spoon of ghee.", focus: ["protein", "iron", "fat"], allergens: ["dairy"] },
  { id: "m-quesadilla", pool: "main", name: "Bean and cheese quesadilla", how: "Mashed black beans and melted cheese in a whole-wheat tortilla, cut into strips, with avocado.", focus: ["protein", "fiber", "calcium"], allergens: ["dairy", "gluten"] },
  { id: "m-pasta", pool: "main", name: "Lentil tomato pasta", how: "Small whole-wheat pasta in a red-lentil tomato sauce, with grated cheese.", focus: ["protein", "iron", "fiber"], allergens: ["gluten", "dairy"] },
  { id: "m-paratha", pool: "main", name: "Paneer spinach paratha", how: "Soft whole-wheat paratha stuffed with grated paneer and cooked spinach, cut into strips, with yogurt.", focus: ["protein", "calcium", "iron"], allergens: ["gluten", "dairy"] },
  { id: "m-patty", pool: "main", name: "Chickpea veggie patties", how: "Mashed chickpeas, sweet potato, and peas shaped into soft patties and pan-cooked, with hummus to dip.", focus: ["protein", "fiber", "iron"], allergens: ["sesame"] },
  { id: "m-rajma", pool: "main", name: "Rajma rice", how: "Well-cooked kidney beans, lightly mashed, in mild tomato gravy over soft rice.", focus: ["protein", "iron", "fiber"], allergens: [] },
  { id: "m-tofu", pool: "main", name: "Tofu veggie rice", how: "Small soft tofu cubes with well-cooked zucchini and carrots over rice, with a little sesame oil.", focus: ["protein", "calcium", "fat"], allergens: ["soy", "sesame"] },
  { id: "m-idli", pool: "main", name: "Idli with mild sambar", how: "Soft idli broken into pieces and soaked in mild lentil-vegetable sambar, with a little ghee.", focus: ["protein", "energy"], allergens: ["dairy"] },
  { id: "m-sweetpotato", pool: "main", name: "Sweet potato and black bean bowl", how: "Mashed sweet potato and black beans with a drizzle of olive oil and soft-cooked zucchini.", focus: ["fiber", "iron", "fat"], allergens: [] },
  { id: "m-eggrice", pool: "main", name: "Egg and pea fried rice", how: "Soft rice with fully cooked scrambled egg, peas, and finely diced carrots.", focus: ["protein", "iron"], allergens: ["egg"] },
  { id: "m-dalroti", pool: "main", name: "Dal with soft roti", how: "Yellow toor dal with a little ghee, and soft whole-wheat roti torn into small pieces.", focus: ["protein", "iron", "fiber"], allergens: ["gluten", "dairy"] },
  // Snacks
  { id: "s-grapes", pool: "snack", name: "Grapes and cheese", how: "Grapes quartered lengthwise with small, thin pieces of mild cheese.", focus: ["calcium", "fat"], allergens: ["dairy"] },
  { id: "s-hummus", pool: "snack", name: "Hummus and soft carrots", how: "Hummus with carrot sticks steamed until soft.", focus: ["protein", "fiber"], allergens: ["sesame"] },
  { id: "s-banana", pool: "snack", name: "Banana with nut butter", how: "Banana slices with nut butter spread very thinly.", focus: ["fat", "energy"], allergens: ["nuts"] },
  { id: "s-yogurt", pool: "snack", name: "Berry yogurt", how: "Plain whole-milk yogurt with mashed berries.", focus: ["calcium", "protein"], allergens: ["dairy"] },
  { id: "s-apple", pool: "snack", name: "Cinnamon apple", how: "Apple slices steamed or baked until soft, with a pinch of cinnamon.", focus: ["fiber"], allergens: [] },
  { id: "s-mango", pool: "snack", name: "Mango and avocado", how: "Small soft pieces of ripe mango and avocado.", focus: ["fat", "fiber"], allergens: [] },
  { id: "s-egg", pool: "snack", name: "Hard-boiled egg", how: "Hard-boiled egg chopped into small pieces.", focus: ["protein", "fat"], allergens: ["egg"] },
  { id: "s-toast", pool: "snack", name: "Avocado toast fingers", how: "Whole-wheat toast strips with mashed avocado.", focus: ["fat", "fiber"], allergens: ["gluten"] },
];

export function availableIdeas(excluded: readonly Allergen[], pool: MealIdea["pool"]): MealIdea[] {
  return MEAL_IDEAS.filter((m) => m.pool === pool && !m.allergens.some((a) => excluded.includes(a)));
}

export type DayPlan = Record<MealSlot, MealIdea | null>;

/** Build one day's plan. Uses `random` (0..1) so tests can be deterministic; never repeats a main. */
export function buildDayPlan(excluded: readonly Allergen[], random: () => number = Math.random): DayPlan {
  const used = new Set<string>();
  const plan = {} as DayPlan;
  for (const slot of SLOTS) {
    const options = availableIdeas(excluded, slot.pool);
    const fresh = options.filter((m) => !used.has(m.id));
    const pickFrom = fresh.length ? fresh : options;
    const pick = pickFrom.length ? pickFrom[Math.min(pickFrom.length - 1, Math.floor(random() * pickFrom.length))] : null;
    if (pick) used.add(pick.id);
    plan[slot.id] = pick;
  }
  return plan;
}

export const FEEDING_TIPS = [
  "You decide what, when, and where; your toddler decides how much. Appetite swings from day to day are normal.",
  "Offer 3 meals and 2–3 snacks at regular times. A toddler portion is roughly a quarter of an adult's.",
  "From 12 to 24 months, offer whole milk rather than low-fat or skim unless your pediatrician advises otherwise. Toddlers need fat for brain development.",
  "Keep milk to about 16–24 oz (2–3 cups) a day so it doesn't crowd out iron-rich foods.",
  "Water is the best drink between meals. If you offer 100% juice, keep it to 4 oz or less a day; avoid sugary drinks.",
  "Skip added sugar and go easy on salt. Babies and toddlers under 2 shouldn't have added sugars.",
  "Pair iron-rich foods (beans, lentils, tofu, eggs, fortified cereal) with vitamin C foods (tomato, citrus, berries) to help absorption.",
  "A new food can take 10 or more tries before it's accepted. Keep offering without pressure.",
] as const;

export const CHOKING_HAZARDS =
  "Until age 4, avoid or modify choking hazards: whole grapes, cherry tomatoes, and berries (quarter them); whole nuts and seeds; spoonfuls or chunks of nut butter; popcorn; hard raw vegetables and apple pieces (cook until soft); hot dogs and sausages (cut lengthwise, then small); hard or sticky candy, marshmallows, and gum. Always have your child sit down to eat, with an adult watching.";
