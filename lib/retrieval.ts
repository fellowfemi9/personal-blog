// Lightweight retrieval layer (R-10). Splits the approved knowledge base into
// one chunk per published post and ranks chunks by keyword overlap with the
// question. Only approved, published content lives in BLOG_CONTEXT, so retrieval
// can never surface user-submitted or private data (data-classification control).

import { BLOG_CONTEXT } from "./blogContext.ts";

export interface Source {
  id: number;
  title: string;
  url: string;
}

interface Chunk extends Source {
  text: string;
  tf: Map<string, number>;
  len: number;
  titleTerms: Set<string>;
}

// Section number in blogContext.ts -> published post. Allowlist: a section with no
// entry here is never retrievable.
const SOURCES: Record<number, { title: string; url: string }> = {
  1: { title: "Hey Pregnant Mama", url: "/posts/hey-pregnant-mama" },
  2: { title: "After Baby", url: "/posts/after-baby" },
  3: { title: "Baby's First Year", url: "/posts/babys-first-year" },
  4: { title: "The Sattvik Way of Eating", url: "/posts/the-sattvik-way-of-eating" },
  5: { title: "Traveling with a Newborn", url: "/posts/traveling-with-a-newborn" },
};

const STOPWORDS = new Set(
  "a an the and or but if of to in on at for with from by is are was were be been am i me my we you your it its this that these those what which who whom how when where why can could should would do does did have has had will shall may might must not no so than too very just about into over after before during while any some all more most other such only own same few each both there their them they he she his her our us also get".split(" ")
);

// Light synonym expansion so lay phrasing reaches the right post.
const SYNONYMS: Record<string, string[]> = {
  pregnant: ["pregnancy", "trimester", "prenatal"],
  pregnancy: ["pregnant", "trimester", "prenatal"],
  newborn: ["baby", "infant"],
  infant: ["baby", "newborn"],
  baby: ["newborn", "infant"],
  postpartum: ["after", "delivery", "lactation"],
  breastfeeding: ["breast", "pumping", "lactation", "milk", "nursing"],
  pump: ["pumping", "breast"],
  flight: ["flights", "airline", "plane", "tsa", "travel"],
  fly: ["flight", "plane", "travel"],
  travel: ["traveling", "trip", "flight", "car"],
  food: ["eating", "foods", "diet", "nutrition"],
  eat: ["eating", "food", "foods"],
  diet: ["eating", "food", "nutrition"],
  sleep: ["sleeping", "sids", "crib"],
  solids: ["solid", "feeding", "foods"],
  vaccine: ["vaccines", "tdap", "flu"],
};

function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9']+/g) ?? [])
    .map((w) => w.replace(/'s?$/, ""))
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map(stem);
}

function parse(): { preamble: string; chunks: Chunk[] } {
  const parts = BLOG_CONTEXT.split(/═+\s*\nSECTION (\d+) — /);
  // parts: [preamble, num, body, num, body, ...]
  const preamble = parts[0]
    .replace(/━+\s*\nBLOG CONTENT\s*\n━+/, "")
    .replace(/═+\s*$/, "")
    .trim();
  const chunks: Chunk[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const id = Number(parts[i]);
    const meta = SOURCES[id];
    if (!meta) continue;
    const text = ("SECTION " + id + " — " + parts[i + 1])
      .replace(/━+\s*\nEND OF BLOG CONTENT[\s\S]*$/, "")
      .replace(/═+\s*$/, "")
      .trim();
    const tf = new Map<string, number>();
    for (const t of tokenize(meta.title + " " + text)) tf.set(t, (tf.get(t) ?? 0) + 1);
    let len = 0;
    for (const n of tf.values()) len += n;
    chunks.push({ id, ...meta, text, tf, len, titleTerms: new Set(tokenize(meta.title)) });
  }
  return { preamble, chunks };
}

const { preamble: PREAMBLE, chunks: CHUNKS } = parse();

// BM25 ranking: rare terms weigh more, repeated terms saturate, and long posts
// don't win just by being long.
const K1 = 1.2, B = 0.75;
const TITLE_BOOST = 1.0;
const N = CHUNKS.length;
const AVG_LEN = CHUNKS.reduce((a, c) => a + c.len, 0) / (N || 1);
const DF = new Map<string, number>();
for (const c of CHUNKS) for (const t of c.tf.keys()) DF.set(t, (DF.get(t) ?? 0) + 1);
const idf = (t: string) => {
  const df = DF.get(t) ?? 0;
  return Math.log(1 + (N - df + 0.5) / (df + 0.5));
};
export const ALL_SOURCES: Source[] = CHUNKS.map(({ id, title, url }) => ({ id, title, url }));

export interface Retrieval {
  sources: Source[];
  context: string;
}

const MAX_CHUNKS = 1; // see ADR-002: single best source keeps citations exact

export function retrieve(question: string): Retrieval {
  // Query terms with weights: words the user typed = 1, synonym expansions = 0.5
  const q = new Map<string, number>();
  for (const t of tokenize(question)) q.set(t, 1);
  for (const t of [...q.keys()]) {
    for (const s of SYNONYMS[t] ?? []) {
      const st = stem(s);
      if (!q.has(st)) q.set(st, 0.5);
    }
  }

  const scored = CHUNKS.map((c) => {
    let score = 0;
    for (const [t, w] of q) {
      const n = c.tf.get(t);
      if (n) score += w * idf(t) * (n * (K1 + 1)) / (n + K1 * (1 - B + (B * c.len) / AVG_LEN));
      // Field boost for words the user typed that appear in the post title
      if (w === 1 && c.titleTerms.has(t)) score += TITLE_BOOST;
    }
    return { c, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored.slice(0, MAX_CHUNKS);
  const selected = top.map((x) => x.c);

  return {
    sources: selected.map(({ id, title, url }) => ({ id, title, url })),
    context: buildContext(selected),
  };
}

function buildContext(chunks: Chunk[]): string {
  const body = chunks.length
    ? chunks.map((c) => `<source id="${c.id}" title="${c.title}">\n${c.text}\n</source>`).join("\n\n")
    : "(No blog content matched this question.)";
  return `${PREAMBLE}\n\nRETRIEVED BLOG CONTENT (answer ONLY from this):\n${body}`;
}
