// Daily macro guide + checklist, 6 months to 3 years (ADR-019). Ages 1–3 use the
// National Academies DRIs (AMDR). 6–12 months has no AMDR: the percentages are typical
// ranges for a milk-based diet, shown with the DRI daily amounts (AI/RDA, 7–12 months).
export interface Stage {
  id: string;
  label: string;
  kcalPerKg: [number, number];
  fat: [number, number]; // share of calories
  carbs: [number, number];
  protein: [number, number];
  proteinMinG: number;
  dri: string;
  note: string;
  checklist: string[];
}

const INFANT_DRI = "Official daily amounts (7–12 months): protein 11 g (about 1.2 g/kg), fat 30 g, carbohydrate 95 g, iron 11 mg.";
const TODDLER_DRI = "Official daily amounts (1–3 years): protein 13 g, carbohydrate 130 g, fiber 19 g, iron 7 mg, calcium 700 mg.";

export const STAGES: Stage[] = [
  {
    id: "6-9mo", label: "6–9 months", kcalPerKg: [80, 100], fat: [0.4, 0.5], carbs: [0.4, 0.55], protein: [0.1, 0.15], proteinMinG: 11,
    dri: INFANT_DRI,
    note: "Breast milk or formula still provides most of the nutrition and is balanced for your baby. No macro math is needed; solids are for learning and iron.",
    checklist: [
      "Breast milk or formula on demand (still the main food)",
      "1–2 small meals of solids, smooth to mashed",
      "One iron-rich food (iron-fortified cereal, mashed lentils, well-cooked egg)",
      "A zinc source (lentils, egg, yogurt)",
      "Small sips of water from an open cup with meals",
      "Common allergens introduced one at a time, as your pediatrician advises",
      "No honey, cow's milk as a drink, added salt, or sugar",
    ],
  },
  {
    id: "9-12mo", label: "9–12 months", kcalPerKg: [80, 100], fat: [0.4, 0.5], carbs: [0.4, 0.55], protein: [0.1, 0.15], proteinMinG: 11,
    dri: INFANT_DRI,
    note: "Milk is still the main food. Solids build up to 3 meals as your baby gets better at chewing.",
    checklist: [
      "Breast milk or formula through the day",
      "3 meals of soft, lumpy, or finger foods",
      "An iron-rich food at most meals",
      "A fruit or vegetable at each meal",
      "Water from an open or straw cup",
      "Round foods quartered; no whole nuts",
      "No honey, cow's milk as a drink, added salt, or sugar",
    ],
  },
  {
    id: "12-24mo", label: "1–2 years", kcalPerKg: [80, 100], fat: [0.3, 0.4], carbs: [0.45, 0.65], protein: [0.05, 0.2], proteinMinG: 13,
    dri: TODDLER_DRI,
    note: "Toddlers need more fat than adults for brain growth. Offer whole milk, not low-fat or skim, unless your pediatrician advises otherwise.",
    checklist: [
      "3 meals + 2 snacks at regular times",
      "Whole milk, about 16–24 oz (2–3 cups) a day",
      "An iron-rich food (dal, beans, tofu, egg, fortified cereal)",
      "A fruit or vegetable at every meal",
      "Whole grains (oats, ragi, whole-wheat roti, brown rice)",
      "Healthy fat (ghee, avocado, thinly spread nut butter)",
      "Water between meals; juice 4 oz or less",
      "No added sugar; go easy on salt",
    ],
  },
  {
    id: "24-36mo", label: "2–3 years", kcalPerKg: [80, 100], fat: [0.3, 0.4], carbs: [0.45, 0.65], protein: [0.05, 0.2], proteinMinG: 13,
    dri: TODDLER_DRI,
    note: "Roughly 1,000–1,400 kcal a day, depending on size and activity. 13 g of protein is about 1 cup of milk plus a small egg, so most toddlers easily get enough.",
    checklist: [
      "3 meals + 2 snacks, eaten at the family table",
      "Milk or yogurt, 2–3 servings (ask about switching to low-fat after age 2)",
      "An iron-rich food every day",
      "Fruit and vegetables at every meal",
      "Fiber from whole grains, dal, and beans",
      "Water as the main drink",
      "Choking hazards still modified until age 4",
    ],
  },
];

export function stageGrams(s: Stage, weightKg: number) {
  const lo = Math.round((weightKg * s.kcalPerKg[0]) / 10) * 10;
  const hi = Math.round((weightKg * s.kcalPerKg[1]) / 10) * 10;
  const g = (r: [number, number], k: number): [number, number] => [Math.round((lo * r[0]) / k), Math.round((hi * r[1]) / k)];
  const protein = g(s.protein, 4);
  protein[0] = Math.max(protein[0], s.proteinMinG);
  return { kcal: [lo, hi] as [number, number], fat: g(s.fat, 9), carbs: g(s.carbs, 4), protein };
}
