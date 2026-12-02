// Femi9 Yoga AI. Off unless ASK_AI_ENABLED is exactly "true" (ADR-015/016).
import { guardAiRequest, streamAnswer, logEvent } from "@/lib/aiGuard";
import { validateYoga, yogaPrompt, WELLNESS_DISCLAIMER } from "@/lib/aiInputs";

export async function POST(req: Request) {
  const started = Date.now();
  const guard = await guardAiRequest(req, "api/yoga-ai");
  if (!guard.ok) return guard.response;

  const input = validateYoga(guard.body);
  if (!input.ok) {
    logEvent("api/yoga-ai", "rejected", { reason: "invalid_input" });
    return new Response(input.error, { status: 400 });
  }

  const { system, user } = yogaPrompt(input.value);
  return streamAnswer({
    req,
    svc: "api/yoga-ai",
    started,
    rlHeaders: guard.rlHeaders,
    disclaimer: WELLNESS_DISCLAIMER,
    params: { model: "claude-haiku-4-5-20251001", max_tokens: 1200, system, messages: [{ role: "user", content: user }] },
  });
}
