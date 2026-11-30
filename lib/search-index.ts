export interface SearchItem {
  id: string;
  text: string;
  section: string;
  sectionEmoji: string;
  post: string;
  postSlug: string;
  postEmoji: string;
}

const SATTVIK_DATA: Omit<SearchItem, "id" | "post" | "postSlug" | "postEmoji">[] = [
  // Cooking Methods
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Steamed food is better than fried food" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Use clay pots for baking, simmering, roasting, frying — no leaching of metals" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Drink water stored in a copper vessel for 6–8 hrs — a traditional Sattvik practice" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Dry heat cooking (BBQ, grilling, roasting, baking, frying, sautéing, broiling) produces AGE (Advanced Glycation End Products) — excessive AGE causes diabetes, renal disease, neurodegenerative disease and cardiovascular disease" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Switch to moist heat cooking at low temperatures to fight AGE" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Consume Vitamin C and curcumin to fight AGE" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Moderate exercise helps fight AGE" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Capturing steam while cooking veggies is important to preserve moisture and nutrients" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Don't overcook food — it loses moisture" },
  { section: "Cooking Methods", sectionEmoji: "🍲", text: "Don't reheat food repeatedly — increases AGE and dehydrates the food" },
  // Kitchen Rules
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Wash and soak veggies before cutting" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Consume veggies within 30 mins of cutting" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't strain soup — drink as is to retain all nutrients" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't strain flour before kneading" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't reuse fried oil — it can be carcinogenic" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't use a microwave for cooking or reheating" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't use plastic containers for storing hot food — increases endocrine disruptors" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Reusing plastic boxes can increase carcinogens" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Non-stick pans and old aluminum vessels can make food carcinogenic" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Use measuring spoons for oil, sugar and salt — don't add directly" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Average salt intake per day should be 6 grams only" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Add salt at the end — boil veggies without salt" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't add lemon juice while cooking — heat destroys Vitamin C. Add just before serving" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't add sugar to fruits, juices or shakes" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Leftover food, dough, paneer or pulses stored in the fridge are not part of a Sattvik diet — increases GI distress" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Do not use refined flour — go for multigrain atta" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't sieve wheat atta — retain the bran" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Fresh ginger is more flavorful than dried ginger" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Add mint towards the end of cooking — it loses flavor at high heat" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Add lime juice at the end of cooking — do not heat with lemon juice for long" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Do not consume honey in hot foods — lukewarm is good to retain its properties (never give honey to babies under 12 months — risk of infant botulism)" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Organic honey is better" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Plain walnuts are better than roasted walnuts" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Oats must be soaked for a minimum of 10 minutes" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't soak raw banana after cutting" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Cook soy granules well to reduce estrogenic effect" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Water used for soaking dal overnight should be discarded to reduce uric acid levels" },
  { section: "Kitchen Rules", sectionEmoji: "✅", text: "Don't add baking soda to cook chickpeas" },
  // Gravies & Substitutions
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Replace corn flour with nut powder" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Include vegetables while cooking with oil and nuts to reduce fat content" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Instead of cashew paste in gravy, add watermelon juice for a creamy, low-fat gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Use pumpkin seeds, sunflower seeds, watermelon seeds or sesame seeds to add volume to gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Use blanched tomatoes for gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Coriander with peanuts can be used for gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Steamed spinach can be used for gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Chickpea flour adds protein and soluble fiber to gravy" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Sunflower seeds can be ground and added to recipes for a creamy texture" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Dried mango powder (amchur) can be used instead of chaat masala for lower salt content" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Sorghum flour is gluten-free and can replace wheat flour — low calorie and good for IBS" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Boiled moong dal water can be added to dough preparation" },
  { section: "Gravies & Substitutions", sectionEmoji: "🥘", text: "Replace refined flour with sorghum (cholam) — do not over-roast sorghum and barley powder for kanji" },
  // Vegetables & Their Benefits
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Cluster beans — folic acid and Vitamin C; fiber supports steady blood sugar and healthy weight" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Peanut/groundnut — contains healthy fats, folate, and magnesium that support brain and heart health. Store in a glass jar; use less oil as they already contain fat" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "French beans — source of folate and antioxidants; supports bone health" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Carrots — rich in beta-carotene for eye health; fiber supports regular digestion" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Black gram — plant-based protein, zinc and potassium; iron and fiber support digestion and heart health" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Cabbage — best for pitta and kapha dosha. Rich in Vitamin C, high water content and fiber; may help support healthy cholesterol. Add a pinch of cinnamon while cooking. Don't cover with lid initially — it contains sulfur and may cause bloating. Check for worms hidden in the leaves" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Broccoli — rich in antioxidants and phytonutrients that support cellular health; fiber supports heart health. Steam but don't overcook. Add salt while steaming to brighten the color" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Coriander — high in soluble fiber and Vitamin C; may help support healthy cholesterol and digestion" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Pointed gourd — carbohydrate, Vitamin A and C; may help support healthy cholesterol" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Bengal gram — plant-based protein, iron, folate, copper; fiber supports steady blood sugar; rich in saponins (antioxidants)" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Turmeric — rich in curcumin, an antioxidant; good source of minerals and potassium. Cook in water or milk — do not add raw turmeric to milk. Add black pepper for better absorption" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Bitter gourd — fiber-rich, high in Vitamin C and calcium; traditionally used to support healthy blood sugar. Don't rub with salt — it increases sodium levels" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Colocasia — rich in fiber, Vitamin C, B, iron, potassium, phosphorus, magnesium. Cook well and remove thick veins from the center of the leaf" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Potato — gluten-free; source of potassium and Vitamin B6 for nerve and bone health. Wash well and steam as a whole" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Pumpkin — rich in Vitamin A, C, E, iron, potassium, folate; high water content and fiber" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Drumsticks — rich in antioxidants and phytonutrients that support cellular health; high fiber supports digestion; calcium supports bones" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Raw banana — resistant starch and pectin support steady blood sugar; better digestion, high potassium supports muscle contractions. Don't soak after cutting" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Curry leaves — rich in fiber, iron and antioxidants; traditionally used to support digestion. Dry roast on tawa and add the powder to recipes" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Yam — rich in fiber, potassium, manganese; good for bone health, growth, metabolism and heart functioning" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Brinjal — high in fiber, manganese, potassium and antioxidants that support heart health. Do NOT dry roast — reduces nutrients and increases dietary AGE" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Cauliflower — rich in antioxidants and phytonutrients that support cellular health; high fiber" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Beetroot — raw beet has lower glycemic index than cooked. Beet juice contains nitrates that may support healthy blood flow and stamina" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Methi (fenugreek) leaves — rich in fiber, iron and folate" },
  { section: "Vegetables & Their Benefits", sectionEmoji: "🥦", text: "Bottle gourd — cut fresh and use directly. Do not rub with salt — it increases sodium levels" },
  // Spices & Condiments
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Mustard oil — rich in monounsaturated fatty acids; contains omega-3 and omega-6 fats and Vitamin E that support heart health" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Cumin seeds — traditionally used to support digestion and ease bloating. Store in a cool place to retain essential oils" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Rock salt — a less-processed salt; a warm mineral bath can soothe sore muscles" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Bay leaves — aromatic; traditionally used to support digestion" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Ghee — traditionally used to support digestion; pairs well with turmeric. Over-consumption elevates cholesterol" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Grind coriander seeds fresh for maximum absorption of essential oils" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Heating and grinding spices activates essential oils" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Sauté and temper nuts for a short time on medium flame only" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Mustard seeds — flavorful tempering spice with antioxidant compounds" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Cardamom — add to tea to reduce the need for sugar" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Whole cloves — a warming culinary spice traditionally used to aid digestion (use whole or ground cloves in cooking; avoid concentrated clove oil)" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Don't consume too much nutmeg — can cause irregular heart palpitations and vomiting" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Star anise — aromatic spice traditionally used to aid digestion" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Sabja (sweet basil) seeds — an alternative to chia seeds; soak well before eating" },
  { section: "Spices & Condiments", sectionEmoji: "🌶️", text: "Pigeon pea (toor dal) — soak for 3 hours and discard the water to reduce bloating. Consume in the afternoon" },
  // Fruits
  { section: "Fruits", sectionEmoji: "🍎", text: "Mango — low calorie, rich in Vitamin A, C, B6, iron, calcium, zinc, Vitamin E; promotes healthy skin and hair. Enjoy in moderation and not with heavy meals; if you manage blood sugar or diabetes, consult your healthcare provider for personalized portion guidance" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Jaggery — less-refined sweetener containing iron, folate, zinc and selenium; still a sugar, so use in moderation" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Yoghurt — rich in calcium and probiotics that support gut health" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Strawberry — rich in Vitamin C, antioxidants and phytonutrients that support cellular health" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Watermelon — lower glycemic load when eaten in moderation; if you manage blood sugar or diabetes, consult your healthcare provider for personalized portion guidance. Don't strain the juice" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Pomegranate — consume along with the white rind" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Ripe bananas are gentle on the stomach" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Melons — hydrating and a source of magnesium" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Tomato — raw, cooked and blanched all contain lycopene, an antioxidant that supports cellular health" },
  { section: "Fruits", sectionEmoji: "🍎", text: "Soaking black raisins and eating them in the morning may support regular digestion. Same for prunes" },
  { section: "Fruits", sectionEmoji: "🍎", text: "When storing cut apples, apply lemon juice to avoid discoloration" },
  // Other Wellness Tips
  { section: "Other Wellness Tips", sectionEmoji: "💡", text: "Butter should not be heated at high temperature — it has a low smoke point and contains saturated fatty acids" },
  { section: "Other Wellness Tips", sectionEmoji: "💡", text: "Adding lemon to green leafy vegetables increases iron absorption in the body" },
  { section: "Other Wellness Tips", sectionEmoji: "💡", text: "Peel cucumber to avoid bitterness" },
];

const PREGNANCY_DATA: Omit<SearchItem, "id" | "post" | "postSlug" | "postEmoji">[] = [
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Avoid unpasteurized eggs, dairy, and cheese" },
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Skip raw sprouts or undercooked food (well-cooked sprouts are fine)" },
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Avoid ibuprofen or aspirin — follow your doctor's safe medication list" },
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Avoid skincare with retinol, benzoyl peroxide, hydroquinone, or salicylic acid" },
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Avoid rosemary oil — even topical applications" },
  { section: "Pregnancy Reminders", sectionEmoji: "🤰", text: "Use mineral sunscreen instead of chemical sunscreen" },
];

const AFTER_BABY_DATA: Omit<SearchItem, "id" | "post" | "postSlug" | "postEmoji">[] = [
  { section: "Hospital Bag — For Mom", sectionEmoji: "👜", text: "Birth ball — extremely useful during labor" },
  { section: "Hospital Bag — For Mom", sectionEmoji: "👜", text: "Electric heating pad for pain management" },
  { section: "Hospital Bag — For Mom", sectionEmoji: "👜", text: "Nursing bra — very useful" },
  { section: "Hospital Bag — For Mom", sectionEmoji: "👜", text: "Snacks and juice — stay absolutely hydrated!" },
  { section: "Postpartum Essentials", sectionEmoji: "💜", text: "Fennel seed water helps with lactation" },
  { section: "Postpartum Essentials", sectionEmoji: "💜", text: "Postpartum waistband — many moms find it supportive in the first weeks. Wear it snug, not tight, and take it off if it causes pain or discomfort. Check with your doctor or a pelvic floor specialist about fit and timing, especially after a C-section or if you have pelvic floor concerns" },
  { section: "Nursing", sectionEmoji: "🤱", text: "Vitamin D drops must be given to babies — does not pass through breast milk" },
  { section: "Nursing", sectionEmoji: "🤱", text: "Double electric breast pump is ideal — most insurance covers it" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Pampers Sensitive diapers recommended — get ~500 newborn + Size 1 in stock" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "White noise machine (optional) — keep the volume low and place it well away from the bassinet or crib, never inside it or on the rail" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Baby nest or lounger — for supervised awake time only, never for sleep. For every sleep, place baby on their back on a firm, flat bassinet or crib mattress with only a fitted sheet and nothing else inside" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Thermometer — in babies under 3 months, a temperature of 100.4°F (38°C) or higher counts as a fever and needs a call to your pediatrician right away. Rectal readings are the most accurate for young infants; ask your pediatrician which method to use" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Cool-mist humidifier — keep it out of baby's reach and clean it often. Avoid hot-steam vaporizers (burn risk), and don't use menthol or camphor rubs on young infants unless your pediatrician says it's okay" },
  { section: "Pumping Strategy", sectionEmoji: "🕐", text: "Pump every less than 3 hours — 9–10 times a day" },
  { section: "Pumping Strategy", sectionEmoji: "🕐", text: "Milk volume builds gradually and varies a lot from person to person — the first days may bring only small amounts of colostrum, and that's normal. If you're worried about supply, comfort, or pain, consult a lactation consultant; flange size or latch technique may need adjusting." },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Swaddle blankets or sleep sacks — stop swaddling as soon as baby shows signs of trying to roll (often around 2 months) and switch to an arms-free sleep sack. Always place baby on their back to sleep" },
  { section: "Baby Essentials", sectionEmoji: "👶", text: "Tummy time pillow — for supervised, awake tummy time only; never for sleep" },
];

const STOP_WORDS = new Set([
  "a","an","the","is","are","was","were","be","been","being","have","has","had",
  "do","does","did","will","would","could","should","may","might","shall","can",
  "what","which","who","whom","when","where","why","how","and","but","or","nor",
  "for","so","yet","at","by","in","of","on","to","up","as","if","it","its",
  "this","that","these","those","with","from","into","about","help","helps",
  "good","great","best","better","foods","food","eat","eating","good","i","me",
]);

function buildIndex(): SearchItem[] {
  const sattvik = SATTVIK_DATA.map((item, i) => ({
    ...item,
    id: `sattvik-${i}`,
    post: "The Sattvik Way of Eating",
    postSlug: "/posts/the-sattvik-way-of-eating",
    postEmoji: "🌿",
  }));

  const pregnancy = PREGNANCY_DATA.map((item, i) => ({
    ...item,
    id: `pregnancy-${i}`,
    post: "Hey Pregnant Mama",
    postSlug: "/posts/hey-pregnant-mama",
    postEmoji: "🤰",
  }));

  const afterBaby = AFTER_BABY_DATA.map((item, i) => ({
    ...item,
    id: `after-baby-${i}`,
    post: "After Baby",
    postSlug: "/posts/after-baby",
    postEmoji: "👶",
  }));

  return [...sattvik, ...pregnancy, ...afterBaby];
}

export const SEARCH_INDEX = buildIndex();

export function search(query: string): SearchItem[] {
  if (!query.trim()) return [];

  const words = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));

  if (words.length === 0) return [];

  const scored = SEARCH_INDEX.map((item) => {
    const text = item.text.toLowerCase();
    const section = item.section.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (text.includes(word)) score += 2;
      if (section.includes(word)) score += 1;
    }
    return { item, score };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.item);
}
