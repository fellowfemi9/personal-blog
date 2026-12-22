// Single registry of the published guides. Human pages, retrieval, the sitemap,
// llms.txt, markdown views, and the MCP server all read from here, so a guide is
// either published everywhere or nowhere.
//
// `section` maps the guide to its "SECTION n" block in lib/blogContext.ts, the
// content-reviewed knowledge base (ADR-014). Only guides listed here are exposed to
// AI tools or agents.

// Canonical address (ADR-020). The PWA, links, sitemap, llms.txt, and MCP all use it.
export const SITE_URL = "https://femi9power.vercel.app";
export const SITE_NAME = "Femi9 Power";
export const SITE_DESCRIPTION =
  "Wellness and parenting guides covering pregnancy, delivery and postpartum recovery, baby's first year, sattvik nutrition, and traveling with a newborn.";

export const HEALTH_NOTICE =
  "Educational wellness content based on personal experience and published sources, not medical advice. " +
  "Always consult a qualified healthcare provider about your health or your baby's health. " +
  "In an emergency, call 911 or your doctor immediately.";

export interface Guide {
  section: number;
  slug: string;
  title: string;
  summary: string;
  topics: string[];
}

export const GUIDES: readonly Guide[] = [
  {
    section: 1,
    slug: "hey-pregnant-mama",
    title: "Hey Pregnant Mama",
    summary: "Pregnancy reminders, vaccines, a month-by-month checklist, appointments, and fitness during pregnancy.",
    topics: ["pregnancy", "prenatal", "vaccines", "trimester checklist", "pregnancy fitness"],
  },
  {
    section: 2,
    slug: "after-baby",
    title: "After Baby",
    summary: "Hospital bag and stay, postpartum recovery, breastfeeding and pumping, and a galactagogue pantry.",
    topics: ["delivery", "hospital bag", "postpartum", "breastfeeding", "pumping", "lactation"],
  },
  {
    section: 3,
    slug: "babys-first-year",
    title: "Baby's First Year",
    summary: "Month-by-month milestones, feeding and starting solids, safe sleep, health and safety, and parent wellbeing.",
    topics: ["newborn", "infant milestones", "feeding", "solids", "safe sleep", "baby safety"],
  },
  {
    section: 4,
    slug: "the-sattvik-way-of-eating",
    title: "The Sattvik Way of Eating",
    summary: "Sattvik nutrition principles, cooking methods, kitchen rules, and a nutrient guide.",
    topics: ["sattvik", "nutrition", "cooking", "ayurveda", "vegetarian eating"],
  },
  {
    section: 5,
    slug: "traveling-with-a-newborn",
    title: "Traveling with a Newborn",
    summary: "Car and flight checklists, baby essentials, airport security, health, and safety warnings.",
    topics: ["travel", "flying with a baby", "car travel", "packing checklist", "TSA"],
  },
];

export const guidePath = (g: Pick<Guide, "slug">) => `/posts/${g.slug}`;
export const absoluteUrl = (path: string) => SITE_URL + path;
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug) ?? null;
