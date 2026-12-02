// Server-only kill switch for live AI generation (ADR-015).
//
// Live Ask Femi9 answers run only when ASK_AI_ENABLED is exactly "true". Missing, empty,
// "false", "TRUE", "1", etc. all mean disabled. This variable has no NEXT_PUBLIC_ prefix,
// so it is never bundled into browser code and no client setting can turn it on.

export function isAskAiEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.ASK_AI_ENABLED === "true";
}

export const AI_DISABLED_MESSAGE =
  "Ask Femi9's live AI answers are switched off right now. You can still read the full guides on the homepage, or try the quizzes and the packing checklist at /learn.";

export const AI_FEATURES_DISABLED_MESSAGE =
  "Femi9's live AI tools are switched off right now. You can still read the full guides, browse the curated yoga sequences, or try the quizzes and packing checklist at /learn.";
