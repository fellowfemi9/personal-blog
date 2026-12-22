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
  gluten: "Gluten",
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

export interface Recipe {
  minutes: number; // hands-on + cooking, not soaking
  makes: string;
  ingredients: string[];
  steps: string[];
  tip?: string;
  inspiredBy?: RecipeSourceId[];
}

export interface MealIdea {
  id: string;
  pool: "breakfast" | "snack" | "main";
  name: string;
  how: string;
  focus: string[]; // nutrients it's a good source of
  allergens: Allergen[];
  recipe: Recipe;
}

// Dish ideas credited to these collections; recipes below are written for Femi9 in
// toddler-safe form (no added sugar, jaggery, or honey; salt optional; nuts only as powder).
export type RecipeSourceId = "kidnutritionhub" | "gritzo";
export const RECIPE_SOURCES: Record<RecipeSourceId, { name: string; url: string; note: string }> = {
  kidnutritionhub: {
    name: "KidNutritionHub: Indian recipes for toddlers",
    url: "https://kidnutritionhub.in/recipes/collections/indian-recipes-for-toddlers",
    note: "Ten simple dal, millet, and porridge recipes tagged for ages 1–3. The site also sells a paid meal-plan subscription.",
  },
  gritzo: {
    name: "Gritzo: 25 healthy Indian recipes for kids",
    url: "https://www.gritzo.com/blogs/25-healthy-indian-recipes-for-kids-nutritious-pediatrician-approved/",
    note: "A wider set of family dishes, most suited to older toddlers and preschoolers. Gritzo sells a kids' milk supplement and promotes it on that page; Femi9 doesn't recommend any product.",
  },
};

const PINCH_SALT = "A tiny pinch of salt (optional)";

export const MEAL_IDEAS: readonly MealIdea[] = [
  // ── Breakfast ──
  {
    id: "b-oats", pool: "breakfast", name: "Banana oats porridge",
    how: "Oats cooked soft in whole milk, with mashed banana and a thin swirl of peanut butter stirred in.",
    focus: ["fiber", "fat", "iron"], allergens: ["dairy", "nuts", "gluten"],
    recipe: {
      minutes: 10, makes: "1 toddler serving", inspiredBy: ["kidnutritionhub"],
      ingredients: ["3 tbsp rolled oats", "½ cup whole milk", "½ small ripe banana", "½ tsp smooth peanut butter (optional)"],
      steps: [
        "Simmer the oats in the milk on low heat for 5–6 minutes, stirring, until very soft.",
        "Mash the banana with a fork and stir it in.",
        "Stir in the peanut butter until it melts in completely.",
        "Cool until just warm. Test the temperature on your wrist before serving.",
      ],
      tip: "The banana sweetens it, so no sugar is needed. Skip the peanut butter for a nut-free bowl.",
    },
  },
  {
    id: "b-ragi", pool: "breakfast", name: "Ragi apple porridge",
    how: "Finger-millet (ragi) flour cooked smooth in whole milk, with soft grated apple and a pinch of cinnamon.",
    focus: ["calcium", "iron", "fiber"], allergens: ["dairy"],
    recipe: {
      minutes: 15, makes: "1 toddler serving", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["2 tbsp ragi (finger millet) flour", "½ cup water", "½ cup whole milk", "¼ apple, peeled and finely grated", "A pinch of cinnamon"],
      steps: [
        "Whisk the ragi flour into the cold water until there are no lumps.",
        "Cook on low heat, stirring all the time, for about 5 minutes until thick and glossy.",
        "Add the milk and grated apple and cook 3–4 minutes more, until the apple is soft.",
        "Stir in the cinnamon and cool until just warm.",
      ],
      tip: "Mixing ragi into cold water first is the trick to a smooth porridge.",
    },
  },
  {
    id: "b-egg", pool: "breakfast", name: "Egg bhurji with toast fingers",
    how: "Egg scrambled with soft tomato until fully set, with whole-wheat toast strips and mashed avocado.",
    focus: ["protein", "fat", "iron"], allergens: ["egg", "gluten"],
    recipe: {
      minutes: 10, makes: "1 toddler serving", inspiredBy: ["gritzo"],
      ingredients: ["1 egg", "1 tbsp very finely chopped tomato", "A pinch of turmeric", "1 tsp oil", "1 slice whole-wheat bread", "¼ ripe avocado"],
      steps: [
        "Warm the oil on low heat and cook the tomato for 2 minutes until soft.",
        "Beat the egg with the turmeric, pour it in, and stir gently until completely set, with no runny parts.",
        "Toast the bread and cut it into finger-width strips.",
        "Mash the avocado and spread it thinly on the toast.",
      ],
      tip: "Eggs for toddlers should always be fully cooked.",
    },
  },
  {
    id: "b-yogurt", pool: "breakfast", name: "Yogurt and pear bowl",
    how: "Plain whole-milk yogurt with soft ripe pear pieces and a sprinkle of ground flaxseed.",
    focus: ["calcium", "protein", "fiber"], allergens: ["dairy"],
    recipe: {
      minutes: 5, makes: "1 toddler serving",
      ingredients: ["½ cup plain whole-milk yogurt", "½ ripe pear", "1 tsp ground flaxseed"],
      steps: [
        "Peel the pear and dice it into small pieces.",
        "If the pear isn't very soft, steam it for 3 minutes and let it cool.",
        "Stir the pear into the yogurt and sprinkle the flaxseed on top.",
      ],
      tip: "Use ground flaxseed, not whole seeds.",
    },
  },
  {
    id: "b-upma", pool: "breakfast", name: "Vegetable upma",
    how: "Semolina (sooji) cooked soft with finely chopped carrots and peas and a little ghee.",
    focus: ["energy", "fiber"], allergens: ["gluten", "dairy"],
    recipe: {
      minutes: 20, makes: "1–2 toddler servings", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["3 tbsp sooji (semolina)", "2 tbsp finely chopped carrot and peas", "1 tsp ghee", "¼ tsp cumin seeds", "¾ cup water", PINCH_SALT],
      steps: [
        "Dry-roast the sooji on low heat for 3–4 minutes until it smells toasty. Set it aside.",
        "Heat the ghee, add the cumin, then the vegetables and a splash of water. Cover and cook about 5 minutes until soft.",
        "Add the water (and salt, if using) and bring it to a boil.",
        "Lower the heat and pour in the sooji slowly, stirring so no lumps form.",
        "Cover and cook 2–3 minutes until soft. Mash the vegetables if your child needs it.",
      ],
      tip: "Make toddler upma a little wetter than you would for adults; it's easier to chew and swallow.",
    },
  },
  {
    id: "b-chilla", pool: "breakfast", name: "Moong dal chilla",
    how: "Thin, soft green-gram pancakes with grated carrot, cut into strips, with mashed avocado to dip.",
    focus: ["protein", "iron", "fat"], allergens: [],
    recipe: {
      minutes: 25, makes: "3–4 small pancakes", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["¼ cup yellow moong dal, soaked at least 3 hours", "2 tbsp finely grated carrot", "A pinch of turmeric", "1 tsp oil", "¼ ripe avocado, mashed"],
      steps: [
        "Drain the soaked dal and blend it with a little water into a smooth, pourable batter.",
        "Stir in the carrot and turmeric.",
        "Heat a little oil on a pan. Spread small, thin pancakes and cook about 2 minutes per side until cooked through.",
        "Cut into strips and serve with the mashed avocado.",
      ],
      tip: "Soak the dal the night before to make this a 15-minute breakfast.",
    },
  },
  {
    id: "b-besan", pool: "breakfast", name: "Besan veggie chilla",
    how: "Chickpea-flour pancakes with grated vegetables and spinach, cooked soft.",
    focus: ["protein", "iron", "fiber"], allergens: [],
    recipe: {
      minutes: 15, makes: "3 small pancakes", inspiredBy: ["gritzo"],
      ingredients: ["¼ cup besan (chickpea flour)", "About ¼ cup water", "2 tbsp grated zucchini or carrot", "1 tbsp very finely chopped spinach", "A pinch of turmeric", "1 tsp oil"],
      steps: [
        "Whisk the besan with the water into a smooth batter and rest it 5 minutes.",
        "Stir in the vegetables and turmeric.",
        "Cook small, thin pancakes on low heat, 2–3 minutes per side, until there's no raw taste.",
        "Cool and cut into strips.",
      ],
    },
  },
  {
    id: "b-daliya", pool: "breakfast", name: "Vegetable daliya",
    how: "Broken wheat cooked mushy with carrots and peas and a little ghee.",
    focus: ["fiber", "iron", "energy"], allergens: ["gluten", "dairy"],
    recipe: {
      minutes: 30, makes: "2 toddler servings", inspiredBy: ["kidnutritionhub"],
      ingredients: ["3 tbsp daliya (broken wheat)", "2 tbsp chopped carrot and peas", "1 tsp ghee", "A pinch of turmeric", "1 cup water", PINCH_SALT],
      steps: [
        "Roast the daliya in the ghee for 2 minutes.",
        "Add the vegetables, turmeric, and water.",
        "Pressure-cook for 3 whistles, or simmer covered for about 20 minutes, until mushy.",
        "Mash to the texture your child manages and cool until warm.",
      ],
    },
  },
  {
    id: "b-poha", pool: "breakfast", name: "Vegetable poha with peanut powder",
    how: "Soft flattened rice with peas and carrots, finished with lemon and finely powdered peanuts.",
    focus: ["iron", "energy", "fat"], allergens: ["nuts"],
    recipe: {
      minutes: 20, makes: "1–2 toddler servings", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["⅓ cup thick poha (flattened rice)", "2 tbsp finely chopped carrot and peas", "1 tsp oil", "¼ tsp cumin seeds", "A pinch of turmeric", "1 tsp roasted peanuts, ground to a fine powder", "A squeeze of lemon"],
      steps: [
        "Rinse the poha in a strainer 2–3 times until soft, then let it drain for 5 minutes.",
        "Heat the oil, add the cumin, then the vegetables with a splash of water. Cover and cook until soft.",
        "Add the poha and turmeric, mix gently, and cook 2 minutes.",
        "Turn off the heat, then stir in the lemon and peanut powder.",
      ],
      tip: "Always grind peanuts to a powder for toddlers. Whole or halved peanuts are a choking hazard until age 4.",
    },
  },
  {
    id: "b-uttapam", pool: "breakfast", name: "Mini vegetable uttapam",
    how: "Small, thick rice-and-lentil pancakes topped with grated carrot and tomato.",
    focus: ["energy", "protein"], allergens: [],
    recipe: {
      minutes: 15, makes: "4 mini uttapams", inspiredBy: ["gritzo"],
      ingredients: ["½ cup idli or dosa batter (homemade, or store-bought; check the label for allergens)", "2 tbsp grated carrot", "1 tbsp very finely chopped tomato", "1 tsp oil"],
      steps: [
        "Heat a pan with a few drops of oil and pour small, thick rounds of batter.",
        "Sprinkle the carrot and tomato on top and press them in gently.",
        "Cover and cook 2–3 minutes on low heat, then flip and cook 1–2 minutes more.",
        "Cool and cut into small pieces.",
      ],
    },
  },
  {
    id: "b-tofu", pool: "breakfast", name: "Tofu scramble",
    how: "Soft tofu crumbled and cooked with turmeric and finely chopped spinach, served with soft rice.",
    focus: ["protein", "calcium", "iron"], allergens: ["soy"],
    recipe: {
      minutes: 10, makes: "1 toddler serving",
      ingredients: ["¼ cup soft or firm tofu", "1 tbsp very finely chopped spinach", "A pinch of turmeric", "1 tsp oil", "¼ cup soft cooked rice"],
      steps: [
        "Crumble the tofu with a fork.",
        "Warm the oil, add the tofu, turmeric, and spinach, and cook 3–4 minutes until the spinach wilts.",
        "Serve warm with the rice.",
      ],
    },
  },

  // ── Lunch or dinner ──
  {
    id: "m-khichdi", pool: "main", name: "Moong dal khichdi",
    how: "Rice and split moong dal cooked soft with vegetables and a spoon of ghee.",
    focus: ["protein", "iron", "fat"], allergens: ["dairy"],
    recipe: {
      minutes: 35, makes: "2 toddler servings", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["2 tbsp rice", "2 tbsp yellow moong dal", "2 tbsp chopped carrot, pumpkin, or bottle gourd", "A pinch of turmeric", "¼ tsp cumin seeds", "1 tsp ghee", "1½ cups water", PINCH_SALT],
      steps: [
        "Rinse the rice and dal together until the water runs clear.",
        "Pressure-cook them with the vegetables, turmeric, and water for 4 whistles, or simmer covered for about 30 minutes, until very soft.",
        "Warm the ghee, add the cumin for a few seconds, and pour it over the khichdi.",
        "Mash to the texture your child manages.",
      ],
      tip: "For picky eaters, blend the vegetables into a puree and stir them in.",
    },
  },
  {
    id: "m-moongsoup", pool: "main", name: "Yellow moong dal soup with rice",
    how: "Smooth moong dal and vegetable soup, finished with lemon, served with soft rice.",
    focus: ["protein", "iron"], allergens: [],
    recipe: {
      minutes: 25, makes: "2 toddler servings", inspiredBy: ["kidnutritionhub"],
      ingredients: ["3 tbsp yellow moong dal", "2 tbsp chopped carrot", "1 small tomato, chopped", "A pinch of turmeric", "½ tsp oil", "¼ tsp cumin seeds", "A squeeze of lemon", "¼ cup soft cooked rice"],
      steps: [
        "Cook the dal with the carrot, tomato, turmeric, and 1¼ cups water until completely soft (3 whistles, or about 20 minutes simmering).",
        "Blend smooth and thin with water to a soup-like texture.",
        "Warm the oil, add the cumin for a few seconds, and stir it into the soup.",
        "Turn off the heat, add the lemon, and serve with the rice.",
      ],
    },
  },
  {
    id: "m-curdrice", pool: "main", name: "Curd rice",
    how: "Soft mashed rice mixed with yogurt and grated cucumber or carrot.",
    focus: ["calcium", "protein", "energy"], allergens: ["dairy"],
    recipe: {
      minutes: 20, makes: "1 toddler serving", inspiredBy: ["kidnutritionhub", "gritzo"],
      ingredients: ["⅓ cup well-cooked soft rice", "¼ cup plain whole-milk yogurt (curd)", "2 tbsp whole milk", "1 tbsp finely grated cucumber or carrot", "½ tsp ghee and a pinch of cumin (optional)"],
      steps: [
        "Mash the rice while warm, then let it cool to room temperature.",
        "Mix in the yogurt and milk until creamy.",
        "Stir in the grated vegetable.",
        "If you like, warm the ghee with the cumin and stir it in.",
      ],
      tip: "Leave out pomegranate seeds and whole curry leaves for young toddlers; both are choking risks.",
    },
  },
  {
    id: "m-dalpalak", pool: "main", name: "Dal palak with rice",
    how: "Toor or moong dal cooked with spinach and tomato, over soft rice.",
    focus: ["protein", "iron", "fiber"], allergens: ["dairy"],
    recipe: {
      minutes: 30, makes: "2 toddler servings", inspiredBy: ["gritzo"],
      ingredients: ["3 tbsp toor or moong dal", "A handful of spinach, finely chopped", "2 tbsp chopped tomato", "A pinch of turmeric", "¼ tsp cumin seeds", "1 tsp ghee", "¼ cup soft cooked rice per serving", PINCH_SALT],
      steps: [
        "Pressure-cook the dal with the turmeric and 1 cup water for 3–4 whistles, until soft.",
        "Warm the ghee, add the cumin, then the tomato. Cook until mushy.",
        "Add the spinach and cook 2 minutes, then stir in the dal and simmer 3 minutes.",
        "Mash lightly and serve over the rice.",
      ],
      tip: "The tomato's vitamin C helps your child absorb the iron in the dal and spinach.",
    },
  },
  {
    id: "m-pulao", pool: "main", name: "Carrot and peas pulao",
    how: "Soft rice cooked with carrots, peas, and a little ghee.",
    focus: ["energy", "fiber"], allergens: ["dairy"],
    recipe: {
      minutes: 25, makes: "2 toddler servings", inspiredBy: ["gritzo"],
      ingredients: ["¼ cup rice, rinsed", "3 tbsp finely chopped carrot and peas", "1 tsp ghee", "¼ tsp cumin seeds", "¾ cup water", PINCH_SALT],
      steps: [
        "Warm the ghee and add the cumin for a few seconds.",
        "Add the vegetables and rice and stir 1 minute.",
        "Add the water and cook covered (2 whistles, or about 15 minutes simmering) until the rice is very soft.",
        "Fluff and mash the peas lightly for younger toddlers.",
      ],
      tip: "Skip whole spices like bay leaf, cloves, and cardamom pods; they're hard to spot and a choking risk.",
    },
  },
  {
    id: "m-quesadilla", pool: "main", name: "Bean and cheese quesadilla",
    how: "Mashed black beans and melted cheese in a whole-wheat tortilla, cut into strips, with avocado.",
    focus: ["protein", "fiber", "calcium"], allergens: ["dairy", "gluten"],
    recipe: {
      minutes: 10, makes: "1 toddler serving",
      ingredients: ["1 small whole-wheat tortilla", "2 tbsp cooked black beans, mashed", "2 tbsp grated mild cheese", "¼ ripe avocado, mashed"],
      steps: [
        "Spread the beans on half the tortilla, sprinkle on the cheese, and fold.",
        "Cook in a dry pan on low heat for 2 minutes per side, until the cheese melts.",
        "Cool slightly, cut into strips, and serve with the avocado.",
      ],
    },
  },
  {
    id: "m-pasta", pool: "main", name: "Lentil tomato pasta",
    how: "Small whole-wheat pasta in a red-lentil tomato sauce, with grated cheese.",
    focus: ["protein", "iron", "fiber"], allergens: ["gluten", "dairy"],
    recipe: {
      minutes: 25, makes: "2 toddler servings",
      ingredients: ["⅓ cup small whole-wheat pasta", "2 tbsp red lentils (masoor dal)", "½ cup tomato puree", "1 tsp olive oil", "1 tbsp grated cheese"],
      steps: [
        "Simmer the lentils in the tomato puree with ½ cup water for 15 minutes, until soft. Blend smooth if you like.",
        "Meanwhile, cook the pasta until very soft, then drain.",
        "Mix the pasta with the sauce and oil, and top with the cheese.",
      ],
    },
  },
  {
    id: "m-paratha", pool: "main", name: "Paneer spinach paratha",
    how: "Soft whole-wheat paratha stuffed with grated paneer and cooked spinach, cut into strips, with yogurt.",
    focus: ["protein", "calcium", "iron"], allergens: ["gluten", "dairy"],
    recipe: {
      minutes: 25, makes: "2 small parathas", inspiredBy: ["gritzo"],
      ingredients: ["½ cup whole-wheat flour (atta), plus water to knead", "3 tbsp grated paneer", "2 tbsp cooked, finely chopped spinach", "1 tsp ghee", "2 tbsp plain yogurt to serve"],
      steps: [
        "Knead the flour with water into a soft dough and rest it 10 minutes.",
        "Mix the paneer and spinach.",
        "Roll out a small circle, put the filling in the center, close it, and roll gently again.",
        "Cook on a medium-hot pan with a little ghee until golden on both sides.",
        "Cool slightly, cut into strips, and serve with the yogurt.",
      ],
    },
  },
  {
    id: "m-tikki", pool: "main", name: "Sweet potato and chickpea tikki",
    how: "Soft patties of mashed chickpeas, sweet potato, and peas, pan-cooked, with hummus to dip.",
    focus: ["protein", "fiber", "iron"], allergens: ["sesame"],
    recipe: {
      minutes: 25, makes: "4 small tikkis", inspiredBy: ["gritzo"],
      ingredients: ["¼ cup cooked chickpeas", "1 small sweet potato, steamed and peeled", "2 tbsp cooked peas", "A pinch of cumin powder", "1 tsp oil", "1 tbsp hummus to dip"],
      steps: [
        "Mash the chickpeas, sweet potato, and peas together well, so there are no whole chickpeas left.",
        "Mix in the cumin and shape small, flat patties.",
        "Pan-cook in the oil on low heat, 3 minutes per side, until golden.",
        "Cool and serve with the hummus.",
      ],
      tip: "Whole chickpeas can be a choking risk for young toddlers, so mash thoroughly.",
    },
  },
  {
    id: "m-rajma", pool: "main", name: "Rajma rice",
    how: "Well-cooked kidney beans, lightly mashed, in mild tomato gravy over soft rice.",
    focus: ["protein", "iron", "fiber"], allergens: [],
    recipe: {
      minutes: 25, makes: "2 toddler servings (with cooked beans)", inspiredBy: ["gritzo"],
      ingredients: ["¼ cup rajma, soaked overnight and pressure-cooked until very soft (or canned, rinsed)", "3 tbsp tomato puree", "¼ tsp cumin seeds", "1 tsp oil", "⅓ cup soft cooked rice"],
      steps: [
        "Warm the oil, add the cumin, then the tomato puree. Cook 5 minutes.",
        "Add the rajma and ¼ cup water and simmer 10 minutes.",
        "Mash the beans lightly and serve over the rice.",
      ],
      tip: "Kidney beans must be fully cooked; undercooked ones can make anyone sick.",
    },
  },
  {
    id: "m-tofu", pool: "main", name: "Tofu veggie rice",
    how: "Small soft tofu cubes with well-cooked zucchini and carrots over rice, with a little sesame oil.",
    focus: ["protein", "calcium", "fat"], allergens: ["soy", "sesame"],
    recipe: {
      minutes: 15, makes: "1 toddler serving",
      ingredients: ["¼ cup firm tofu, cut into small cubes", "3 tbsp finely diced zucchini and carrot", "½ tsp sesame oil", "⅓ cup soft cooked rice"],
      steps: [
        "Steam or stir-fry the vegetables with a splash of water until very soft.",
        "Add the tofu and warm it through for 2 minutes.",
        "Stir in the sesame oil and serve over the rice.",
      ],
    },
  },
  {
    id: "m-idli", pool: "main", name: "Idli with mild sambar",
    how: "Soft idli broken into pieces and soaked in mild lentil-vegetable sambar, with a little ghee.",
    focus: ["protein", "energy"], allergens: ["dairy"],
    recipe: {
      minutes: 30, makes: "2 toddler servings", inspiredBy: ["gritzo"],
      ingredients: ["2 small idlis (steamed from batter)", "3 tbsp toor dal", "2 tbsp chopped carrot and pumpkin", "1 tbsp tamarind water (optional)", "A tiny pinch of sambar powder, or leave it out", "½ tsp ghee"],
      steps: [
        "Pressure-cook the dal with the vegetables and 1 cup water until soft.",
        "Mash, add the tamarind water and sambar powder, and simmer 5 minutes into a thin, mild sambar.",
        "Break the idli into pieces, pour the sambar over, and add the ghee.",
      ],
      tip: "Taste for heat. Many sambar powders are spicy, so keep the toddler's portion very mild.",
    },
  },
  {
    id: "m-sweetpotato", pool: "main", name: "Sweet potato and black bean bowl",
    how: "Mashed sweet potato and black beans with a drizzle of olive oil and soft-cooked zucchini.",
    focus: ["fiber", "iron", "fat"], allergens: [],
    recipe: {
      minutes: 20, makes: "1 toddler serving",
      ingredients: ["½ small sweet potato", "3 tbsp cooked black beans", "2 tbsp diced zucchini", "1 tsp olive oil"],
      steps: [
        "Steam the sweet potato and zucchini for about 15 minutes, until fork-tender.",
        "Mash the sweet potato and beans together.",
        "Top with the zucchini and drizzle with the oil.",
      ],
    },
  },
  {
    id: "m-eggrice", pool: "main", name: "Egg and pea fried rice",
    how: "Soft rice with fully cooked scrambled egg, peas, and finely diced carrots.",
    focus: ["protein", "iron"], allergens: ["egg"],
    recipe: {
      minutes: 15, makes: "1–2 toddler servings",
      ingredients: ["⅓ cup soft cooked rice", "1 egg, beaten", "2 tbsp peas and finely diced carrot", "1 tsp oil"],
      steps: [
        "Cook the vegetables in the oil with a splash of water until soft.",
        "Push them aside, add the egg, and scramble until fully set.",
        "Add the rice and stir everything together for 2 minutes.",
      ],
    },
  },
  {
    id: "m-dalroti", pool: "main", name: "Dal with soft roti",
    how: "Yellow toor dal with a little ghee, and soft whole-wheat roti torn into small pieces.",
    focus: ["protein", "iron", "fiber"], allergens: ["gluten", "dairy"],
    recipe: {
      minutes: 30, makes: "2 toddler servings",
      ingredients: ["3 tbsp toor dal", "A pinch of turmeric", "1 tsp ghee", "1 small whole-wheat roti", PINCH_SALT],
      steps: [
        "Pressure-cook the dal with the turmeric and 1 cup water until very soft, then mash.",
        "Stir in the ghee.",
        "Tear the roti into small pieces and soak them in the dal for a minute to soften.",
      ],
    },
  },

  // ── Snacks ──
  {
    id: "s-sweetpotato", pool: "snack", name: "Sweet potato mash",
    how: "Steamed sweet potato mashed smooth with a pinch of cinnamon.",
    focus: ["fiber", "energy"], allergens: [],
    recipe: {
      minutes: 20, makes: "2 toddler servings", inspiredBy: ["kidnutritionhub"],
      ingredients: ["1 small sweet potato", "A pinch of cinnamon"],
      steps: [
        "Peel and cube the sweet potato, then steam or boil 15–20 minutes until fork-tender.",
        "Mash with a splash of the cooking water until smooth.",
        "Stir in the cinnamon.",
      ],
    },
  },
  {
    id: "s-grapes", pool: "snack", name: "Grapes and cheese",
    how: "Grapes quartered lengthwise with small, thin pieces of mild cheese.",
    focus: ["calcium", "fat"], allergens: ["dairy"],
    recipe: {
      minutes: 5, makes: "1 toddler serving",
      ingredients: ["6 grapes", "1 thin slice mild cheese"],
      steps: ["Cut each grape lengthwise into quarters.", "Cut the cheese into small, thin pieces."],
      tip: "Never serve whole or halved grapes to toddlers.",
    },
  },
  {
    id: "s-hummus", pool: "snack", name: "Hummus and soft carrots",
    how: "Hummus with carrot sticks steamed until soft.",
    focus: ["protein", "fiber"], allergens: ["sesame"],
    recipe: {
      minutes: 10, makes: "1 toddler serving",
      ingredients: ["1 small carrot", "2 tbsp hummus"],
      steps: ["Cut the carrot into sticks.", "Steam about 8 minutes, until a fork goes in easily.", "Cool and serve with the hummus."],
      tip: "Raw carrot is too hard for toddlers; cook it until soft.",
    },
  },
  {
    id: "s-banana", pool: "snack", name: "Banana with nut butter",
    how: "Banana slices with nut butter spread very thinly.",
    focus: ["fat", "energy"], allergens: ["nuts"],
    recipe: {
      minutes: 3, makes: "1 toddler serving",
      ingredients: ["½ ripe banana", "½ tsp smooth peanut or almond butter"],
      steps: ["Slice the banana into thin rounds, then halve them.", "Spread a very thin layer of nut butter on each piece."],
      tip: "Never give nut butter by the spoonful; thick globs can block the airway.",
    },
  },
  {
    id: "s-yogurt", pool: "snack", name: "Berry yogurt",
    how: "Plain whole-milk yogurt with mashed berries.",
    focus: ["calcium", "protein"], allergens: ["dairy"],
    recipe: {
      minutes: 3, makes: "1 toddler serving",
      ingredients: ["¼ cup plain whole-milk yogurt", "3–4 berries"],
      steps: ["Mash the berries with a fork.", "Swirl them into the yogurt."],
    },
  },
  {
    id: "s-apple", pool: "snack", name: "Cinnamon apple",
    how: "Apple slices steamed or baked until soft, with a pinch of cinnamon.",
    focus: ["fiber"], allergens: [],
    recipe: {
      minutes: 10, makes: "1 toddler serving",
      ingredients: ["½ apple", "A pinch of cinnamon"],
      steps: ["Peel, core, and slice the apple thinly.", "Steam 5–7 minutes until soft.", "Sprinkle with the cinnamon and cool."],
    },
  },
  {
    id: "s-mango", pool: "snack", name: "Mango and avocado",
    how: "Small soft pieces of ripe mango and avocado.",
    focus: ["fat", "fiber"], allergens: [],
    recipe: {
      minutes: 5, makes: "1 toddler serving",
      ingredients: ["¼ ripe mango", "¼ ripe avocado"],
      steps: ["Peel both and cut into small, soft pieces."],
    },
  },
  {
    id: "s-egg", pool: "snack", name: "Hard-boiled egg",
    how: "Hard-boiled egg chopped into small pieces.",
    focus: ["protein", "fat"], allergens: ["egg"],
    recipe: {
      minutes: 15, makes: "1 toddler serving",
      ingredients: ["1 egg"],
      steps: ["Boil the egg for 10 minutes so the yolk is fully set.", "Cool in cold water, peel, and chop into small pieces."],
    },
  },
  {
    id: "s-toast", pool: "snack", name: "Avocado toast fingers",
    how: "Whole-wheat toast strips with mashed avocado.",
    focus: ["fat", "fiber"], allergens: ["gluten"],
    recipe: {
      minutes: 5, makes: "1 toddler serving",
      ingredients: ["1 slice whole-wheat bread", "¼ ripe avocado"],
      steps: ["Toast the bread lightly.", "Spread with mashed avocado and cut into finger-width strips."],
    },
  },
];

export const RECIPE_BASICS = [
  "Cook for the family and take your toddler's portion out before adding salt, chili, or strong spices.",
  "Texture: mash for younger toddlers; move to small, soft pieces as chewing improves.",
  "Check the temperature on your wrist before serving.",
  "No honey, jaggery, or sugar is needed; fruit and spices like cinnamon add sweetness.",
  "Leftovers: refrigerate within 2 hours and eat within 3 days. Reheat only the portion you'll serve, until steaming, then let it cool.",
] as const;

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
