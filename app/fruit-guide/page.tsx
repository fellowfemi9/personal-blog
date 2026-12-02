"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const BANANA_STAGES = [
  {
    emoji: "🟢", label: "Green",
    gi: 30,  sugar: "5g",  starch: "18g", potassium: "358mg",
    color: "#4ade80", bg: "rgba(74,222,128,",
    tag: "Blood sugar · Gut health",
  },
  {
    emoji: "🟡", label: "Yellow",
    gi: 51,  sugar: "12g", starch: "5g",  potassium: "422mg",
    color: "#facc15", bg: "rgba(250,204,21,",
    tag: "Energy · Digestion",
  },
  {
    emoji: "🍌", label: "Spotted",
    gi: 62,  sugar: "17g", starch: "1g",  potassium: "400mg",
    color: "#fb923c", bg: "rgba(251,146,60,",
    tag: "Antioxidants · Immune",
  },
  {
    emoji: "🟤", label: "Brown",
    gi: 72,  sugar: "23g", starch: "~0g", potassium: "380mg",
    color: "#a78bfa", bg: "rgba(167,139,250,",
    tag: "Baking only",
  },
];

const DOS = [
  { icon: "☀️", text: "Eat fruit first thing in the morning on an empty stomach" },
  { icon: "⏱️", text: "Eat fruit 30 min before a meal as a natural appetite primer" },
  { icon: "🍎", text: "Eat the whole fruit — skin included when safe" },
  { icon: "🟢", text: "Choose less-ripe fruit if you're managing blood sugar" },
  { icon: "🫐", text: "Pair fruit with other fruit — combining fruit types is fine" },
  { icon: "💧", text: "Eat local and seasonal — nutrients peak at harvest" },
];

const DONTS = [
  { icon: "🍽️", text: "Eat fruit right after a heavy meal — it ferments instead of absorbing" },
  { icon: "🧃", text: "Drink fruit juice — you lose all the fibre and spike blood sugar" },
  { icon: "🥛", text: "Mix fruit with dairy or protein — slows digestion, causes gas" },
  { icon: "🌙", text: "Eat high-GI fruit before bed — slow metabolism can't handle it" },
  { icon: "🍰", text: "Treat fruit as dessert after a meal — the worst possible timing" },
  { icon: "🟤", text: "Eat overripe fruit daily if you're diabetic or insulin-resistant" },
];

const OTHER_FRUITS = [
  {
    emoji: "🥭", name: "Mango",
    rows: [
      { stage: "Green (Raw)", gi: 55, color: "#4ade80", notes: "High Vit C · digestive enzymes · used in Ayurvedic recipes" },
      { stage: "Ripe (Orange)", gi: 60, color: "#fb923c", notes: "Beta-carotene peaks · lycopene · antioxidants for skin" },
    ],
  },
  {
    emoji: "🍈", name: "Papaya",
    rows: [
      { stage: "Green (Raw)", gi: 45, color: "#4ade80", notes: "Papain enzyme — breaks down protein, reduces bloating" },
      { stage: "Ripe (Orange)", gi: 60, color: "#fb923c", notes: "Lycopene + Vit C peak · best for eye & skin health" },
    ],
  },
  {
    emoji: "🍎", name: "Apple",
    rows: [
      { stage: "Firm & Tart", gi: 36, color: "#4ade80", notes: "Most pectin (cholesterol control) · highest quercetin" },
      { stage: "Soft & Sweet", gi: 42, color: "#facc15", notes: "Gentler on digestion · still rich in polyphenols" },
    ],
  },
];

const HORMONES = [
  {
    emoji: "🩸", name: "Insulin",
    goal: "Stabilize Blood Sugar",
    color: "#34d399", accent: "rgba(52,211,153,",
    foods: [
      { emoji: "🫐", name: "Berries"   },
      { emoji: "🌾", name: "Oats"      },
      { emoji: "🥜", name: "Nuts"      },
    ],
  },
  {
    emoji: "🌸", name: "Estrogen",
    goal: "Support Hormone Detox",
    color: "#f472b6", accent: "rgba(244,114,182,",
    foods: [
      { emoji: "🌱", name: "Flaxseeds"   },
      { emoji: "🥦", name: "Broccoli"    },
      { emoji: "🔴", name: "Pomegranate" },
    ],
  },
  {
    emoji: "🥚", name: "Progesterone",
    goal: "Boost Hormone Production",
    color: "#fb923c", accent: "rgba(251,146,60,",
    foods: [
      { emoji: "🥑", name: "Avocado"       },
      { emoji: "🎃", name: "Pumpkin Seeds" },
      { emoji: "🥚", name: "Eggs"          },
    ],
  },
  {
    emoji: "😌", name: "Cortisol",
    goal: "Reduce Stress Levels",
    color: "#60a5fa", accent: "rgba(96,165,250,",
    foods: [
      { emoji: "🥬", name: "Spinach"        },
      { emoji: "🍠", name: "Sweet Potato"   },
      { emoji: "🍫", name: "Dark Chocolate" },
    ],
  },
  {
    emoji: "🦋", name: "Thyroid",
    goal: "Support Metabolism",
    color: "#2dd4bf", accent: "rgba(45,212,191,",
    foods: [
      { emoji: "🌿", name: "Seaweed"     },
      { emoji: "🌰", name: "Brazil Nuts" },
      { emoji: "🥚", name: "Eggs"        },
    ],
  },
  {
    emoji: "🌙", name: "Melatonin",
    goal: "Improve Sleep Quality",
    color: "#a78bfa", accent: "rgba(167,139,250,",
    foods: [
      { emoji: "🍒", name: "Cherries"   },
      { emoji: "🌰", name: "Almonds"    },
      { emoji: "🥛", name: "Warm Milk"  },
    ],
  },
  {
    emoji: "⚖️", name: "Leptin & Ghrelin",
    goal: "Regulate Appetite",
    color: "#facc15", accent: "rgba(250,204,21,",
    foods: [
      { emoji: "🌾", name: "Quinoa"      },
      { emoji: "🫒", name: "Olive Oil"   },
      { emoji: "🥛", name: "Greek Yogurt"},
    ],
  },
  {
    emoji: "💪", name: "Testosterone",
    goal: "Boost Energy & Libido",
    color: "#f87171", accent: "rgba(248,113,113,",
    foods: [
      { emoji: "🐟", name: "Salmon"  },
      { emoji: "🥚", name: "Eggs"    },
      { emoji: "🫘", name: "Walnuts" },
    ],
  },
];

const NO_FRIDGE = [
  { emoji: "🫑", name: "Bell Peppers",  reason: "Lose flavor & texture"       },
  { emoji: "🥒", name: "Zucchini",      reason: "Become watery & mushy"        },
  { emoji: "🧄", name: "Garlic",        reason: "Sprouts & molds faster"       },
  { emoji: "🧅", name: "Onion",         reason: "Become soft & smelly"         },
  { emoji: "🍆", name: "Eggplant",      reason: "Turns spongy & bitter"        },
  { emoji: "🍠", name: "Sweet Potato",  reason: "Turns hard & less sweet"      },
  { emoji: "🍈", name: "Melon",         reason: "Loses sweetness & flavor"     },
  { emoji: "🥜", name: "Peanut Butter", reason: "Becomes hard & oily"          },
  { emoji: "🌿", name: "Basil",         reason: "Leaves turn black"            },
  { emoji: "🥭", name: "Mango",         reason: "Ripens unevenly"              },
  { emoji: "🫒", name: "Olive Oil",     reason: "Thickens & clouds"            },
  { emoji: "🍚", name: "Cooked Rice",   reason: "Dries out & hardens"          },
  { emoji: "🧀", name: "Cheese",        reason: "Aged & hard cheeses are shelf-stable; processed cheeses too — only soft fresh cheeses need cold" },
  { emoji: "🍞", name: "Bread",         reason: "Stales & hardens faster"      },
];

const STORAGE_MATRIX = [
  {
    category: "Seeds & Nuts", emoji: "🌱",
    fridge: ["Ground flaxseeds", "Hemp seeds (open)", "Pumpkin seeds (open)", "Natural nut butters"],
    counter: ["Whole almonds", "Cashews (sealed)", "Sunflower seeds", "Walnuts (whole)"],
  },
  {
    category: "Fruits", emoji: "🍎",
    fridge: ["Ripe berries", "Cut fruit", "Ripe grapes", "Ripe citrus"],
    counter: ["Unripe mango", "Banana", "Avocado (unripe)", "Whole melon"],
  },
  {
    category: "Vegetables & Alliums", emoji: "🥦",
    fridge: ["Leafy greens", "Broccoli", "Carrots", "Celery"],
    counter: ["Onion & Garlic", "Potato", "Sweet Potato", "Eggplant"],
  },
  {
    category: "Pantry & Spices", emoji: "🫙",
    fridge: ["Miso paste", "Opened tahini", "Fresh herbs (cut)", "Fermented foods"],
    counter: ["Olive oil", "Honey & Ghee", "Whole spices", "Bread & grains"],
  },
];

const KITCHEN_FRIDGE_NOW = [
  { emoji: "🌱", title: "Hormonal Seed Batches", desc: "Ground flax, hemp & pumpkin seeds go rancid fast at room temp" },
  { emoji: "🍓", title: "Ripe Delicate Produce", desc: "Berries, grapes & leafy greens need cold once ripe" },
  { emoji: "🍲", title: "Cooked Meals", desc: "All cooked food within 2 hours — bacteria grow fast" },
];

const KITCHEN_PULL_OUT = [
  { emoji: "🍅", title: "Flavor Killers", desc: "Tomatoes & Garlic lose aroma and texture in cold" },
  { emoji: "🥔", title: "Starch Disruptors", desc: "Potatoes convert starch to sugar in the fridge" },
  { emoji: "🍯", title: "Ayurvedic Foundations", desc: "Ghee & Honey crystallize and lose bioavailability" },
];

const TIMING_ROWS = [
  { time: "Morning (empty stomach)", verdict: "Best",  color: "#34d399", note: "Fastest absorption · no interference from other foods" },
  { time: "30 min before a meal",     verdict: "Great", color: "#facc15", note: "Natural appetite primer · absorbed cleanly before food" },
  { time: "Mid-afternoon snack",      verdict: "Good",  color: "#60a5fa", note: "2+ hrs after last meal · stomach clear enough" },
  { time: "Right after a meal",       verdict: "Avoid", color: "#f87171", note: "Fruit ferments behind undigested food → bloating" },
  { time: "Before bed",               verdict: "Avoid", color: "#f87171", note: "Sugar spike + slow metabolism = stored as fat" },
];

const GI_MATRIX = [
  {
    level: "LOW GI", range: "≤ 55", color: "#34d399", accent: "rgba(52,211,153,",
    bestFor: "Steady deep work, blood sugar stability, sustained focus",
    columns: [
      {
        icon: "🌾", label: "Grains & Starches",
        groups: [
          { tag: "Indian",  items: "Millets (Jowar, Bajra) · Buckwheat (Kuttu) · Barley (Jau)" },
          { tag: "Med.",    items: "Bulgur wheat · Farro · Whole wheat couscous" },
          { tag: "Global",  items: "Quinoa · Steel-cut oats · Wild rice" },
        ],
      },
      {
        icon: "🥦", label: "Vegetables",
        groups: [
          { tag: "Indian",  items: "Palak · Methi · Bhindi · Karela" },
          { tag: "Global",  items: "Broccoli · Cauliflower · Zucchini · Kale · Asparagus" },
        ],
      },
      {
        icon: "🍇", label: "Fruits",
        groups: [
          { tag: "Indian",  items: "Jamun · Guava (Amrood) · Pomegranate (Anar)" },
          { tag: "Global",  items: "Berries · Green Apple · Pear · Avocado" },
        ],
      },
      {
        icon: "🥜", label: "Proteins & Fats",
        groups: [
          { tag: "Indian",  items: "All Dals & Pulses · Paneer · Curd" },
          { tag: "Global",  items: "Chickpeas · Lentils · Black beans · Tofu · Tempeh" },
          { tag: "Seeds",   items: "Flax · Pumpkin · Sesame · Almonds · Walnuts · EVOO" },
        ],
      },
    ],
  },
  {
    level: "MEDIUM GI", range: "56–69", color: "#facc15", accent: "rgba(250,204,21,",
    bestFor: "Mid-day transitions and active, balanced fuel",
    columns: [
      {
        icon: "🌾", label: "Grains & Starches",
        groups: [
          { tag: "Indian",  items: "Basmati rice · Whole wheat Roti · Daliya" },
          { tag: "Mexican", items: "Corn tortillas (Nixtamalized)" },
          { tag: "Global",  items: "Brown rice · Wild rice · Pita bread" },
        ],
      },
      {
        icon: "🥦", label: "Vegetables",
        groups: [
          { tag: "Global",  items: "Sweet Potato (Shakarkand) · Beets · Sweet Corn · Carrots (cooked)" },
        ],
      },
      {
        icon: "🍇", label: "Fruits",
        groups: [
          { tag: "Tropical", items: "Papaya · Mango · Pineapple" },
          { tag: "Global",   items: "Yellow Banana · Figs · Raisins" },
        ],
      },
      {
        icon: "🥜", label: "Proteins & Snacks",
        groups: [
          { tag: "Indian",  items: "Roasted Chana · Makhana (Fox nuts)" },
          { tag: "Global",  items: "Hummus · Edamame" },
        ],
      },
    ],
  },
  {
    level: "HIGH GI", range: "≥ 70", color: "#f87171", accent: "rgba(248,113,113,",
    bestFor: "Immediate post-workout muscle glycogen recovery only",
    columns: [
      {
        icon: "🌾", label: "Grains & Starches",
        groups: [
          { tag: "Indian",     items: "White rice · Maida (Naan) · Idli · Dosa · Poha · Puffed rice" },
          { tag: "East Asian", items: "Jasmine rice · Rice noodles · Sticky rice" },
          { tag: "Global",     items: "White bread · Rice cakes · Cornflakes · Instant oats" },
        ],
      },
      {
        icon: "🥦", label: "Vegetables",
        groups: [
          { tag: "Global",  items: "White Potato (Aloo) · Pumpkin · Tapioca (Sabudana)" },
        ],
      },
      {
        icon: "🍇", label: "Fruits",
        groups: [
          { tag: "Global",  items: "Watermelon · Brown-spotted Banana · Dates (Khajoor)" },
        ],
      },
      {
        icon: "🍯", label: "Sweeteners",
        groups: [
          { tag: "All",  items: "Jaggery (Gur) · Honey · White Sugar · Maple Syrup" },
        ],
      },
    ],
  },
];

const GI_CHECKLIST = [
  { icon: "🛡️", title: "Apply the \"Fiber & Fat Shield\"", desc: "Never eat a carb plain. Always pair it with low-GI fibrous vegetables and a healthy fat (ghee or EVOO). This flattens the blood sugar curve." },
  { icon: "🫓", title: "Upgrade Your Flatbreads", desc: "Drop Maida and white flour. Blend in millet flours (Jowar, Bajra) or Besan to significantly lower the glycemic load of rotis and tortillas." },
  { icon: "⏱️", title: "Time High-GI Starches Post-Workout", desc: "Save Sabudana, white rice, and gnocchi for the 30–60 min window after intense strength training. Glucose goes into muscles, not blood." },
  { icon: "🧠", title: "Build Low-GI Armor for Focus Days", desc: "On deep-work days, build meals exclusively from the Low-GI row. Anchor lunch with quinoa, whole lentils, or dal + leafy greens — no 3 PM crash." },
];

const GI_PAIRINGS = [
  { combo: "Low-GI carb + Fat",   example: "Roti + ghee · Quinoa + olive oil",          benefit: "Slows gastric emptying, sustains energy for hours" },
  { combo: "Any carb + Protein",  example: "Dal rice · Lentil soup · Tofu stir-fry",     benefit: "Protein blunts the glycemic spike by ~30%" },
  { combo: "High-GI carb + Fiber",example: "White rice + sabzi · Dosa + sambar",         benefit: "Fiber slows glucose absorption significantly" },
  { combo: "Starch + Acid",       example: "Rice + rasam · Pasta + lemon dressing",       benefit: "Acid slows starch digestion, lowers effective GI by ~20%" },
];

// ── Checklist data ────────────────────────────────────────────────────────────

type ChecklistItem = { id: string; emoji: string; category: string; title: string; detail: string };
type TabId = "fridge" | "hormones" | "gi";

const FRIDGE_ITEMS: ChecklistItem[] = [
  { id: "rf-01", emoji: "🫑", category: "Never Refrigerate", title: "Bell Peppers belong on the counter", detail: "Cold destroys their flavor & texture. Keep at room temperature for up to a week." },
  { id: "rf-02", emoji: "🥒", category: "Never Refrigerate", title: "Zucchini turns watery and mushy in cold", detail: "Cold damages cell walls. Counter-store and use within 3–4 days." },
  { id: "rf-03", emoji: "🧄", category: "Never Refrigerate", title: "Garlic sprouts and molds faster in the fridge", detail: "Cold humidity triggers sprouting. A cool, dark counter keeps it fresh for weeks." },
  { id: "rf-04", emoji: "🧅", category: "Never Refrigerate", title: "Onions become soft and smelly when cold", detail: "Cold and humidity convert starch to sugar and accelerate decay." },
  { id: "rf-05", emoji: "🍆", category: "Never Refrigerate", title: "Eggplant turns spongy and bitter in cold", detail: "It's a tropical vegetable — cold injures its cells. Store at room temperature." },
  { id: "rf-06", emoji: "🍠", category: "Never Refrigerate", title: "Sweet Potato hardens and loses sweetness in fridge", detail: "Cold converts its natural sugars back to starch. A pantry shelf is ideal." },
  { id: "rf-07", emoji: "🍈", category: "Never Refrigerate", title: "Whole melon loses sweetness in cold storage", detail: "Cold suppresses ripening enzymes. Let it finish ripening on the counter first." },
  { id: "rf-08", emoji: "🥜", category: "Never Refrigerate", title: "Peanut Butter becomes hard and oily when refrigerated", detail: "Cold separates natural oils. Keep in the pantry and stir occasionally." },
  { id: "rf-09", emoji: "🌿", category: "Never Refrigerate", title: "Basil turns black in the fridge within hours", detail: "It's tropical — cold damages it instantly. Keep in a glass of water on the counter like flowers." },
  { id: "rf-10", emoji: "🥭", category: "Never Refrigerate", title: "Mango ripens unevenly in cold", detail: "Cold interrupts ripening. Let it ripen on the counter, then refrigerate only once fully ripe." },
  { id: "rf-11", emoji: "🫒", category: "Never Refrigerate", title: "Olive Oil thickens and loses aroma in the fridge", detail: "Cold causes it to solidify and strips aromatic compounds. A cool, dark cabinet is perfect." },
  { id: "rf-12", emoji: "🧀", category: "Never Refrigerate", title: "Aged and hard cheeses are naturally shelf-stable", detail: "Parmesan, cheddar, and processed cheeses don't need cold. Only soft fresh cheeses do." },
  { id: "rf-13", emoji: "🍞", category: "Never Refrigerate", title: "Bread stales faster in the fridge", detail: "Cold accelerates starch retrogradation, drying it out. A bread box or counter keeps it fresher." },
  { id: "rf-14", emoji: "🌱", category: "Always Refrigerate", title: "Ground seeds go rancid fast at room temperature", detail: "Ground flaxseeds, hemp & opened pumpkin seeds oxidize quickly. Always refrigerate once ground or opened." },
  { id: "rf-15", emoji: "🍓", category: "Always Refrigerate", title: "Ripe berries and grapes need cold immediately", detail: "Once ripe, delicate fruits degrade within hours at room temperature. Refrigerate right away." },
  { id: "rf-16", emoji: "🍲", category: "Always Refrigerate", title: "All cooked food goes in fridge within 2 hours", detail: "Bacteria multiply rapidly between 4°C and 60°C. The 2-hour rule prevents foodborne illness." },
  { id: "rf-17", emoji: "🍅", category: "Pull Out of Fridge", title: "Tomatoes & Garlic lose all their aroma in cold", detail: "Cold arrests flavor-development enzymes. Always keep at room temperature for full taste." },
  { id: "rf-18", emoji: "🥔", category: "Pull Out of Fridge", title: "Potatoes convert starch to sugar in the fridge", detail: "This makes them taste sweeter than intended and can form acrylamide when cooked at high heat." },
  { id: "rf-19", emoji: "🍯", category: "Pull Out of Fridge", title: "Ghee & Honey crystallize and lose bioavailability in cold", detail: "Both are naturally shelf-stable. Cold causes honey to crystallize and ghee to harden." },
  { id: "rf-20", emoji: "💡", category: "Rule of Thumb", title: "Fridge is for 'done', not 'developing'", detail: "If it's still ripening, cold stops the process. Once fully ripe, cold extends life. Never rush a ripening fruit with a fridge." },
];

const HORMONE_ITEMS: ChecklistItem[] = [
  { id: "h-01", emoji: "🩸", category: "Hormone Food Guide", title: "Stabilize Insulin with Berries, Oats & Nuts", detail: "Insulin controls blood sugar. Low-GI foods prevent the spikes that cause insulin resistance over time." },
  { id: "h-02", emoji: "🌸", category: "Hormone Food Guide", title: "Support Estrogen detox with Flaxseeds, Broccoli & Pomegranate", detail: "Cruciferous vegetables and lignin-rich flaxseeds help the liver metabolize and clear excess estrogen." },
  { id: "h-03", emoji: "🥚", category: "Hormone Food Guide", title: "Boost Progesterone with Avocado, Pumpkin Seeds & Eggs", detail: "Progesterone requires cholesterol and zinc as building blocks — these three foods supply both." },
  { id: "h-04", emoji: "😌", category: "Hormone Food Guide", title: "Lower Cortisol with Spinach, Sweet Potato & Dark Chocolate", detail: "Magnesium (spinach), complex carbs (sweet potato), and flavonoids (dark choc ≥70%) blunt the cortisol response." },
  { id: "h-05", emoji: "🦋", category: "Hormone Food Guide", title: "Support Thyroid with Seaweed, Brazil Nuts & Eggs", detail: "The thyroid needs iodine (seaweed) and selenium (just 2 Brazil nuts/day) to produce its hormones." },
  { id: "h-06", emoji: "🌙", category: "Hormone Food Guide", title: "Improve Melatonin with Cherries, Almonds & Warm Milk", detail: "Tart cherries are a natural melatonin source. Almonds provide magnesium, warm milk raises tryptophan — a melatonin precursor." },
  { id: "h-07", emoji: "⚖️", category: "Hormone Food Guide", title: "Balance Appetite hormones with Quinoa, Olive Oil & Greek Yogurt", detail: "Leptin signals fullness; ghrelin signals hunger. High-quality proteins and fats keep both balanced." },
  { id: "h-08", emoji: "💪", category: "Hormone Food Guide", title: "Boost Testosterone with Salmon, Eggs & Walnuts", detail: "Testosterone (vital in women too) requires omega-3s, healthy fats, and zinc — all in these foods." },
  { id: "h-09", emoji: "🌱", category: "Advanced Tips", title: "Eat flaxseeds in the first 14 days of your cycle", detail: "Seed cycling: flax + pumpkin seeds in the follicular phase (days 1–14) support estrogen & progesterone production." },
  { id: "h-10", emoji: "🥦", category: "Advanced Tips", title: "Cruciferous vegetables are natural hormone detoxers", detail: "Broccoli, cauliflower, cabbage, and kale contain DIM — a compound that helps the liver clear excess hormones." },
  { id: "h-11", emoji: "🌸", category: "Advanced Tips", title: "Seed cycle in the second half: sesame & sunflower seeds", detail: "Days 15–28 (luteal phase): sesame and sunflower seeds support progesterone and help ease PMS symptoms." },
];

const GI_ITEMS: ChecklistItem[] = [
  { id: "gi-01", emoji: "🟢", category: "Banana GI Guide", title: "Green banana (GI 30) — best for blood sugar stability", detail: "High in resistant starch that feeds gut bacteria without spiking blood sugar. Ideal if you're managing insulin." },
  { id: "gi-02", emoji: "🟡", category: "Banana GI Guide", title: "Yellow banana (GI 51) — reliable clean energy", detail: "Starch has converted to natural sugars. A dependable energy source fine for most people at most times." },
  { id: "gi-03", emoji: "🍌", category: "Banana GI Guide", title: "Spotted banana (GI 62) — antioxidant and immune peak", detail: "TNF content peaks at this stage — great for immunity. Avoid if managing blood sugar carefully." },
  { id: "gi-04", emoji: "🟤", category: "Banana GI Guide", title: "Brown banana (GI 72) — baking only, not eating plain", detail: "Almost no resistant starch remains. High sugar load. Save for banana bread, not as a daily snack." },
  { id: "gi-05", emoji: "🌾", category: "Low-GI Foundations", title: "Millets, buckwheat & barley are your Low-GI Indian grains", detail: "Jowar, Bajra, Kuttu, and Jau all sit below GI 55. Ancestral staples being rediscovered for good reason." },
  { id: "gi-06", emoji: "🌿", category: "Low-GI Foundations", title: "Quinoa & steel-cut oats are global Low-GI anchors", detail: "Both below GI 55 and rich in protein — ideal for focus meals, breakfast, or power grain bowls." },
  { id: "gi-07", emoji: "🫘", category: "Low-GI Foundations", title: "All dals, lentils & pulses are Low-GI protein heroes", detail: "Mung, chana, rajma, chickpeas — all below GI 40. The original slow-burning fuel of Indian cuisine." },
  { id: "gi-08", emoji: "🍚", category: "Medium & High GI", title: "Basmati rice is Medium-GI — not worst, not best", detail: "Long-grain Basmati sits at GI 50–58. Always pair with dal and vegetables to lower the meal's effective GI." },
  { id: "gi-09", emoji: "🍞", category: "Medium & High GI", title: "Maida, white rice & instant oats are High-GI — post-workout only", detail: "These spike blood sugar fast. Only useful in a 30–60 min post-workout window to replenish muscle glycogen." },
  { id: "gi-10", emoji: "🛡️", category: "Smart Pairing Rules", title: "Never eat a carb without fiber and fat (The Shield Rule)", detail: "Always pair any starch with low-GI vegetables and a healthy fat (ghee, EVOO). This flattens the glucose curve." },
  { id: "gi-11", emoji: "🥜", category: "Smart Pairing Rules", title: "Adding protein to any carb cuts its GI impact by ~30%", detail: "Protein slows gastric emptying, so glucose enters the bloodstream slower. Dal rice always beats plain rice." },
  { id: "gi-12", emoji: "🍋", category: "Smart Pairing Rules", title: "Acid lowers the effective GI of a starchy meal by ~20%", detail: "Lemon on rice, rasam alongside idli, vinegar dressing on pasta — acidity slows starch digestion." },
  { id: "gi-13", emoji: "☀️", category: "Fruit Timing", title: "Eat fruit first thing on an empty stomach", detail: "No competition from other foods means fruit absorbs fast, cleanly, and completely. Best window for maximum nutrition." },
  { id: "gi-14", emoji: "⏱️", category: "Fruit Timing", title: "Eat fruit 30 min before a meal as an appetite primer", detail: "It absorbs cleanly before the meal arrives and primes digestion. Far better than eating it after." },
  { id: "gi-15", emoji: "🍽️", category: "Fruit Timing", title: "Never eat fruit right after a heavy meal", detail: "Fruit ferments behind undigested food in your gut, causing gas and bloating instead of being absorbed." },
  { id: "gi-16", emoji: "🌙", category: "Fruit Timing", title: "Avoid high-GI fruit before bed", detail: "Your metabolism slows at night. A late sugar spike gets stored as fat rather than burned as energy." },
  { id: "gi-17", emoji: "🧃", category: "What to Avoid", title: "Fruit juice strips all fiber and spikes blood sugar", detail: "Juice delivers sugar without the fiber that slows absorption. You get the crash, not the nutrition." },
  { id: "gi-18", emoji: "🥛", category: "What to Avoid", title: "Don't mix fruit with dairy or protein", detail: "Different digestion speeds cause fermentation in the gut. Eat fruit on its own for best absorption." },
  { id: "gi-19", emoji: "🧠", category: "Kitchen Tips", title: "On deep-work days, build meals exclusively from Low-GI foods", detail: "High-GI meals cause the 3 PM crash. Dal, quinoa, and leafy greens keep you sharp all day." },
  { id: "gi-20", emoji: "🫓", category: "Kitchen Tips", title: "Upgrade rotis by blending in millet or chickpea flour", detail: "Replacing Maida or white flour with Jowar, Bajra, or Besan significantly lowers glycemic load." },
];

const TABS: { id: TabId; emoji: string; label: string; color: string; accent: string; items: ChecklistItem[] }[] = [
  { id: "fridge",   emoji: "🚫❄️", label: "Refrigeration", color: "#60a5fa", accent: "rgba(96,165,250,",  items: FRIDGE_ITEMS },
  { id: "hormones", emoji: "💜",    label: "Hormones",      color: "#a78bfa", accent: "rgba(167,139,250,", items: HORMONE_ITEMS },
  { id: "gi",       emoji: "🌎",    label: "GI Index",      color: "#34d399", accent: "rgba(52,211,153,",  items: GI_ITEMS },
];

export default function FruitGuidePage() {
  const [tab, setTab] = useState<TabId>("fridge");
  const [checked, setChecked] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem("femi9-diyk-v1");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser storage
      if (stored) setChecked(new Set(JSON.parse(stored) as string[]));
    } catch { /* ignore */ }
  }, []);

  function toggle(id: string) {
    setChecked(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try { localStorage.setItem("femi9-diyk-v1", JSON.stringify(Array.from(next))); } catch { /* ignore */ }
      return next;
    });
  }

  const currentTab = TABS.find(t => t.id === tab)!;
  const currentItems = currentTab.items;
  const tabColor = currentTab.color;
  const tabAccent = currentTab.accent;
  const tabChecked = currentItems.filter(item => checked.has(item.id)).length;

  const groupedItems = currentItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <div
      className="min-h-screen pb-24"
      style={{ background: "linear-gradient(180deg, #0d0520 0%, #130828 60%, #0d0520 100%)" }}
    >
      {/* Header */}
      <div className="px-4 sm:px-6 pt-10 pb-5 text-center">
        <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-amber-400/60 mb-1.5">
          ✦ Did You Know · Nutrition
        </p>
        <h1 className="text-white font-black text-2xl sm:text-3xl leading-tight mb-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          How to Eat Fruit Right
        </h1>
        <p className="text-white/35 text-sm">Tap each card to mark it learned.</p>
      </div>

      {/* Tab navigation */}
      <div className="px-4 pb-4 max-w-lg mx-auto">
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {TABS.map(t => {
            const n = t.items.filter(item => checked.has(item.id)).length;
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className="py-2.5 px-1 rounded-xl text-[11px] font-black transition-all flex flex-col items-center gap-0.5"
                style={active ? {
                  background: `${t.accent}0.18)`,
                  color: t.color,
                  border: `1px solid ${t.accent}0.3)`,
                } : {
                  color: "rgba(255,255,255,0.30)",
                  border: "1px solid transparent",
                  background: "transparent",
                }}>
                <span className="text-lg leading-none">{t.emoji}</span>
                <span>{t.label}</span>
                <span className="text-[9px] font-bold tabular-nums" style={{ opacity: 0.55 }}>{n}/{t.items.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 sm:px-6 max-w-lg mx-auto">

        {/* Progress bar */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-white/25 text-[10px] font-bold uppercase tracking-wider">Learned</p>
            <p className="text-[11px] font-black tabular-nums" style={{ color: tabColor }}>
              {tabChecked} of {currentItems.length}
            </p>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(tabChecked / currentItems.length) * 100}%`, background: tabColor }} />
          </div>
          {tabChecked > 0 && tabChecked === currentItems.length && (
            <p className="text-center text-[10px] mt-2 font-black" style={{ color: tabColor }}>
              ✓ All learned! You&apos;re nutrition-smart.
            </p>
          )}
        </div>

        {/* Checklist grouped by category */}
        <div className="space-y-6 pb-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <p className="text-[9px] font-black tracking-[0.25em] uppercase mb-2.5"
                style={{ color: tabColor, opacity: 0.55 }}>
                {category}
              </p>
              <div className="space-y-2">
                {items.map(item => {
                  const isChecked = checked.has(item.id);
                  return (
                    <div key={item.id}
                      onClick={() => toggle(item.id)}
                      className="flex items-start gap-3 px-4 py-3.5 rounded-2xl cursor-pointer transition-all active:scale-[0.98]"
                      style={{
                        background: isChecked ? `${tabAccent}0.07)` : "rgba(255,255,255,0.03)",
                        border: isChecked ? `1px solid ${tabAccent}0.22)` : "1px solid rgba(255,255,255,0.06)",
                      }}>
                      {/* Checkbox circle */}
                      <div className="w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center transition-all duration-200"
                        style={{
                          border: isChecked ? "none" : "1.5px solid rgba(255,255,255,0.18)",
                          background: isChecked ? tabColor : "transparent",
                        }}>
                        {isChecked && (
                          <svg viewBox="0 0 10 8" fill="none" className="w-2.5 h-2.5">
                            <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-2 mb-1">
                          <span className="text-base leading-none flex-shrink-0 mt-0.5">{item.emoji}</span>
                          <p className="text-xs font-black leading-snug transition-colors"
                            style={{ color: isChecked ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.82)" }}>
                            {item.title}
                          </p>
                        </div>
                        <p className="text-[11px] leading-snug pl-6 transition-colors"
                          style={{ color: isChecked ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.38)" }}>
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Related reading */}
        <Link href="/posts/the-sattvik-way-of-eating"
          className="flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all hover:opacity-90 mb-2"
          style={{ background: "rgba(52,211,153,0.07)", border: "1px solid rgba(52,211,153,0.2)" }}>
          <span className="text-xl">🌿</span>
          <div className="flex-1 min-w-0">
            <p className="text-emerald-300 font-bold text-sm leading-tight">The Sattvik Way of Eating</p>
            <p className="text-white/35 text-xs mt-0.5">Ayurveda on food energy, timing &amp; combining</p>
          </div>
          <svg viewBox="0 0 6 10" fill="none" className="w-2.5 h-2.5 text-emerald-400/40 flex-shrink-0" aria-hidden>
            <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

      </div>

      <div className="text-center py-6 px-4">
        <Link href="/" className="text-white/20 hover:text-white/45 text-xs transition-colors">
          ← Back to Femi9 Power
        </Link>
      </div>
    </div>
  );
}

