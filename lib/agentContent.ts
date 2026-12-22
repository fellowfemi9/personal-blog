// Agent-readable renderings of published content: markdown guides and stories,
// llms.txt, and llms-full.txt. Built only from the shared guide registry, the
// reviewed knowledge base, and published stories. Nothing user-submitted or private.
import { GUIDES, HEALTH_NOTICE, SITE_DESCRIPTION, SITE_NAME, absoluteUrl, getGuide, guidePath } from "./guides.ts";
import { GUIDE_DOCS } from "./retrieval.ts";
import { getAllStories, getStoryBySlug, type Story } from "./stories.ts";

// "SAFE SLEEP PRACTICES:" -> "## SAFE SLEEP PRACTICES"
const HEADING = /^(?!DOS:|DON'TS:)([A-Z][A-Z'&-]{2,}\b[^\n]{0,80}):\s*$/;
const toMarkdown = (text: string) =>
  text
    .split("\n")
    .map((line) => line.replace(HEADING, "## $1"))
    .join("\n");

export function guideMarkdown(slug: string): string | null {
  const guide = getGuide(slug);
  const doc = guide && GUIDE_DOCS.find((d) => d.id === guide.section);
  if (!guide || !doc) return null;
  return [
    `# ${guide.title}`,
    `> ${guide.summary}`,
    `Source: ${absoluteUrl(guidePath(guide))}`,
    ...doc.sections.map(toMarkdown),
    `---\n${HEALTH_NOTICE}`,
  ].join("\n\n") + "\n";
}

export const storyPath = (s: Pick<Story, "slug">) => `/stories/${s.slug}`;

function storyBody(s: Story): string[] {
  const out: string[] = [];
  if (s.paragraphs) out.push(...s.paragraphs);
  for (const sec of s.sections ?? []) {
    if (sec.heading) out.push(`## ${sec.heading}`);
    out.push(...sec.paragraphs);
  }
  if (s.letterToSelf) out.push("## A letter to myself", s.letterToSelf);
  if (s.whatLearned) out.push("## What I learned", s.whatLearned);
  return out;
}

export function storyMarkdown(slug: string): string | null {
  const s = getStoryBySlug(slug);
  if (!s) return null;
  return [
    `# ${s.title}`,
    `By ${s.contributor} · ${s.categoryLabel} · ${s.publishedAt}`,
    `Source: ${absoluteUrl(storyPath(s))}`,
    `> ${s.pullQuote}`,
    ...storyBody(s),
    "---\nA personal story shared by a community member. It reflects one person's experience, not general advice.",
  ].join("\n\n") + "\n";
}

export function llmsTxt(): string {
  const guides = GUIDES.map((g) => `- [${g.title}](${absoluteUrl(guidePath(g))}.md): ${g.summary}`);
  const stories = getAllStories().map((s) => `- [${s.title}](${absoluteUrl(storyPath(s))}.md): ${s.pullQuote}`);
  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${HEALTH_NOTICE}

Every guide is available as markdown by appending \`.md\` to its URL or by sending \`Accept: text/markdown\`.

## Connect your AI agent

- [MCP server](${absoluteUrl("/mcp")}): Streamable HTTP, read-only, no sign-in. Tools: \`search_guides\`, \`get_guide\`, \`list_guides\`, \`list_stories\`, \`get_story\`.
- [Setup instructions](${absoluteUrl("/agents")}): how to add Femi9 Power to Claude, ChatGPT, Cursor, VS Code, and Claude Code.
- [MCP server card](${absoluteUrl("/.well-known/mcp/server-card.json")})

## Guides

${guides.join("\n")}

## Stories

${stories.join("\n")}

## Optional

- [Full text of all guides](${absoluteUrl("/llms-full.txt")})
- [Toddler Meal Planner](${absoluteUrl("/toddler-meal-planner")}): energy and macronutrient ranges for ages 1–3 and a day of toddler-safe meal ideas
- [Learn & Play](${absoluteUrl("/learn")}): quizzes and a packing checklist
- [Security and AI safety program](${absoluteUrl("/security")})
- [Contact](${absoluteUrl("/contact")})
`;
}

export function llmsFullTxt(): string {
  const guides = GUIDES.map((g) => guideMarkdown(g.slug)).filter(Boolean);
  return `# ${SITE_NAME}: full guide text\n\n> ${SITE_DESCRIPTION}\n\n${HEALTH_NOTICE}\n\n${guides.join("\n\n")}`;
}
