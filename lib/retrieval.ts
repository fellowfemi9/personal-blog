// Lightweight retrieval layer (R-10). Splits the approved knowledge base into
// one chunk per published post and ranks chunks by keyword overlap with the
// question. Only approved, published content lives in BLOG_CONTEXT, so retrieval
// can never surface user-submitted or private data (data-classification control).

import { BLOG_CONTEXT } from "./blogContext.ts";
import { GUIDES, guidePath } from "./guides.ts";

export interface Source {
  id: number;
  title: string;
  url: string;
}

interface Section {
  text: string; // heading + body, verbatim from the post
  tf: Map<string, number>;
  words: number;
}

interface Chunk extends Source {
  header: string; // "SECTION n — TITLE" line
  sections: Section[];
  tf: Map<string, number>;
  len: number;
  titleTerms: Set<string>;
}

// Section number in blogContext.ts -> published post, from the shared guide registry.
// Allowlist: a section with no registry entry is never retrievable.
const SOURCES: Record<number, { title: string; url: string }> = Object.fromEntries(
  GUIDES.map((g) => [g.section, { title: g.title, url: guidePath(g) }])
);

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

const countWords = (t: string) => (t.match(/\S+/g) ?? []).length;

function termFreq(text: string): Map<string, number> {
  const tf = new Map<string, number>();
  for (const t of tokenize(text)) tf.set(t, (tf.get(t) ?? 0) + 1);
  return tf;
}

// A heading is a standalone line ending in ":" whose first word is ALL CAPS,
// e.g. "SAFE SLEEP PRACTICES:" or "PREGNANCY REMINDERS (things to avoid):".
// DOS:/DON'TS: are sub-headings and stay with their parent section.
const HEADING = /^(?!DOS:|DON'TS:)[A-Z][A-Z'&-]{2,}\b[^\n]{0,80}:\s*$/;

function splitSections(body: string): Section[] {
  const out: string[][] = [];
  for (const line of body.split("\n")) {
    if (HEADING.test(line) || out.length === 0) out.push([]);
    out[out.length - 1].push(line);
  }
  return out
    .map((lines) => lines.join("\n").trim())
    .filter(Boolean)
    .map((text) => ({ text, tf: termFreq(text), words: countWords(text) }));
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
    const tf = termFreq(meta.title + " " + text);
    let len = 0;
    for (const n of tf.values()) len += n;
    const [header, ...rest] = text.split("\n");
    const body = rest.join("\n").replace(/^═+\s*/, "");
    chunks.push({ id, ...meta, header: header.trim(), sections: splitSections(body), tf, len, titleTerms: new Set(tokenize(meta.title)) });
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

// Static assistant instructions (role + rules). Identical on every request, so the
// API route sends them in the cacheable system block ahead of the retrieved content.
export const INSTRUCTIONS = PREAMBLE;

export interface Retrieval {
  sources: Source[];
  context: string; // retrieved sections only — changes per question
}

const MAX_CHUNKS = 1; // see ADR-002: single best source keeps citations exact
// Section-level context: send only the most relevant 1–2 headed sections of the
// cited post instead of the whole post, to keep input tokens low.
const MAX_SECTIONS = 2;
const MAX_CONTEXT_WORDS = 700;

// Query terms with weights: words the user typed = 1, synonym expansions = 0.5
function queryTerms(question: string): Map<string, number> {
  const q = new Map<string, number>();
  for (const t of tokenize(question)) q.set(t, 1);
  for (const t of [...q.keys()]) {
    for (const s of SYNONYMS[t] ?? []) {
      const st = stem(s);
      if (!q.has(st)) q.set(st, 0.5);
    }
  }
  return q;
}

export function retrieve(question: string): Retrieval {
  const q = queryTerms(question);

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
    context: buildContext(selected.map((c) => ({ c, sections: pickSections(c, q) }))),
  };
}

// Rank the cited post's sections against the query (BM25 within the post) and keep
// the top MAX_SECTIONS that fit in MAX_CONTEXT_WORDS, in their original order.
function pickSections(c: Chunk, q: Map<string, number>): Section[] {
  const secs = c.sections;
  const n = secs.length;
  const avg = secs.reduce((a, s) => a + s.words, 0) / (n || 1);
  const df = new Map<string, number>();
  for (const s of secs) for (const t of s.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);

  const ranked = secs
    .map((s, i) => {
      let score = 0;
      for (const [t, w] of q) {
        const f = s.tf.get(t);
        if (!f) continue;
        const d = df.get(t) ?? 0;
        score += w * Math.log(1 + (n - d + 0.5) / (d + 0.5)) * (f * (K1 + 1)) / (f + K1 * (1 - B + (B * s.words) / avg));
      }
      return { s, i, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  // Post matched on its title only: fall back to its opening section.
  const candidates = ranked.length ? ranked : secs.slice(0, 1).map((s, i) => ({ s, i, score: 0 }));

  const picked: { s: Section; i: number }[] = [];
  let words = 0;
  for (const x of candidates) {
    if (picked.length >= MAX_SECTIONS) break;
    // Always keep the best section; add a runner-up only if it fits the word cap.
    if (picked.length && words + x.s.words > MAX_CONTEXT_WORDS) continue;
    picked.push(x);
    words += x.s.words;
  }
  return picked.sort((a, b) => a.i - b.i).map((x) => x.s);
}

function buildContext(picks: { c: Chunk; sections: Section[] }[]): string {
  const body = picks.length
    ? picks
        .map(({ c, sections }) => `<source id="${c.id}" title="${c.title}">\n${c.header}\n\n${sections.map((s) => s.text).join("\n\n")}\n</source>`)
        .join("\n\n")
    : "(No blog content matched this question.)";
  return `RETRIEVED BLOG CONTENT (answer ONLY from this):\n${body}`;
}

// ── Agent access (MCP server, markdown views) ────────────────────────────────
// Same approved corpus as the Ask Femi9 assistant, exposed section by section.

export interface GuideDoc extends Source {
  header: string;
  sections: string[]; // verbatim headed sections, in page order
}

export const GUIDE_DOCS: GuideDoc[] = CHUNKS.map((c) => ({
  id: c.id,
  title: c.title,
  url: c.url,
  header: c.header,
  sections: c.sections.map((s) => s.text),
}));

export interface SectionHit extends Source {
  text: string;
  score: number;
}

// Rank every headed section across all guides with BM25 (sections are the
// documents here), so an agent gets several focused excerpts, not one whole post.
const ALL_SECTIONS = CHUNKS.flatMap((c) => c.sections.map((s) => ({ c, s })));
const SEC_AVG = ALL_SECTIONS.reduce((a, x) => a + x.s.words, 0) / (ALL_SECTIONS.length || 1);
const SEC_DF = new Map<string, number>();
for (const { s } of ALL_SECTIONS) for (const t of s.tf.keys()) SEC_DF.set(t, (SEC_DF.get(t) ?? 0) + 1);

export function searchSections(question: string, limit = 5): SectionHit[] {
  const q = queryTerms(question);
  const n = ALL_SECTIONS.length;
  return ALL_SECTIONS.map(({ c, s }) => {
    let score = 0;
    for (const [t, w] of q) {
      const f = s.tf.get(t);
      if (!f) continue;
      const d = SEC_DF.get(t) ?? 0;
      score += w * Math.log(1 + (n - d + 0.5) / (d + 0.5)) * (f * (K1 + 1)) / (f + K1 * (1 - B + (B * s.words) / SEC_AVG));
    }
    // Typed words in the guide title break ties toward the right guide.
    if (score > 0) for (const [t, w] of q) if (w === 1 && c.titleTerms.has(t)) score += 0.5;
    return { id: c.id, title: c.title, url: c.url, text: s.text, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(1, Math.min(limit, 10)));
}
