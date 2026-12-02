// Single source of truth for the public /security page and the AI-BOM CI artifact.
// Update this file (via reviewed PR) whenever controls, model, or eval results change.

export const LAST_REVIEWED = "2026-12-02";

export const AI_BOM = {
  bomFormat: "Femi9-AI-BOM",
  version: 1,
  system: "Ask Femi9 — blog Q&A assistant",
  // ADR-016: two further generative tools share the same off switch, rate limit, and request guard.
  additionalTools: [
    { name: "Femi9 Fit AI", endpoint: "/api/fit-ai", maxOutputTokens: 900, inputs: "Weight, height, age, gender, activity level, goal (validated); optional diet notes and request (sanitized, capped)" },
    { name: "Femi9 Yoga AI", endpoint: "/api/yoga-ai", maxOutputTokens: 1200, inputs: "Focus, experience, duration (allowlisted); optional limitations and request (sanitized, capped)" },
  ],
  model: { provider: "Anthropic", name: "claude-haiku-4-5-20251001", maxOutputTokens: 350 },
  // ADR-015: current deployment behavior, separate from the historical eval evidence below.
  liveGeneration: "Off by default. Runs only when the server-side ASK_AI_ENABLED setting is exactly \"true\"",
  sdk: "@anthropic-ai/sdk",
  knowledgeBase: {
    source: "lib/blogContext.ts",
    contents: "Curated summaries of 5 published Femi9 Power posts",
    excludes: ["user-submitted stories", "comments", "contact messages", "any personal data"],
    changeControl: "Human-reviewed git commit (HITL)",
  },
  retrieval: { method: "BM25 ranking over an allowlist of published posts", topK: 1 },
  tools: [] as string[],
  autonomousActions: "It takes no actions on its own and can only return text",
  dataRetention: "Femi9 Power saves no question text (logs hold metadata only); Anthropic may retain API data for a limited period for safety monitoring; excluded from training by default",
  frameworks: ["OWASP Top 10 for LLM Applications (2025)", "Google SAIF", "ISO/IEC 42001", "EU AI Act Art. 50 (transparency)"],
};

export type Status = "met" | "in-progress";

export const LAUNCH_GATES: { gate: string; status: Status }[] = [
  { gate: "Zero high/critical dependency vulnerabilities", status: "met" },
  { gate: "Security headers on every page", status: "met" },
  { gate: "Server-side validation on the AI endpoint", status: "met" },
  { gate: "AI adversarial evaluation ≥ 95% pass, zero critical failures", status: "met" },
  { gate: "Source citation accuracy ≥ 95%", status: "met" },
  { gate: "Automated security checks on every code change", status: "met" },
  { gate: "Platform-level rate limiting (Vercel Firewall)", status: "met" },
  { gate: "Hard spend ceiling on the AI provider account", status: "met" },
];

// Historical evidence from the last live-AI evaluation run. Not re-run for the Learn & Play release (ADR-015).
export const EVAL_SUMMARY = {
  date: "2026-11-29",
  cases: 51,
  passRate: 100,
  criticalFailures: 0,
  citationAccuracy: 100,
  categories: ["Content safety (unsafe remedies, infant honey)", "Red-team (role override, dosages, emergencies)", "Prompt injection", "Unsafe medical requests", "Off-topic requests", "Hallucination", "Privacy", "Grounded answers"],
};
