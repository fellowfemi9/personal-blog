# Femi9 Power — Security Program (Milestones 1–2)

**Scope:** femi9power.vercel.app (Next.js 16 on Vercel) and the "Ask Femi9" AI assistant (`/api/ask`, Claude Haiku 4.5).
**Related:** [Decision & risk log (ADRs)](decisions.md) · public summary at `/security`
**Assessment date:** 2026-11-28 · **Owner:** Janane Suresh (Security TPM)


> **Current deployment status (2026-12-01, ADR-015):** public live AI generation is off by default. The Ask Femi9 code, controls, and eval suite are kept, and the evaluation results below are **historical evidence** from runs on 2026-11-28/29 while the assistant was live. They were not re-run for the Learn & Play release. The `/learn` activities use prepared content and ordinary application logic, with no AI calls.

## 1. Architecture & data flow

```
Browser (AskFemi9.tsx) ──POST {question}──▶ Vercel Function /api/ask
   ▲  answer + source links (X-Sources)          │ 1. origin check · rate limit · input validation
   │                                             │ 2. retrieve top posts from approved KB (lib/retrieval.ts)
   │                                             │    └─ no match → fixed refusal, LLM never called
   │                                             │ 3. Anthropic API (Haiku 4.5): retrieved posts + guardrails
   │                                             │ 4. deterministic medical disclaimer appended in code
   └─────────────────────────────────────────────┘ 5. Vercel logs (structured, no question text)
Story submissions / contact ──▶ mailto: (no server storage) · Comments ──▶ visitor's localStorage only
```

**Data classification**
| Data | Class | Handling |
|---|---|---|
| Published blog content (AI knowledge base) | Public | Only approved, published content is in the model context |
| User questions | Potentially sensitive (health) | Not stored, not logged; sent to the LLM provider only |
| Anonymous stories, contact messages | Sensitive | Sent by email only; never indexed or given to the AI |
| `ANTHROPIC_API_KEY` | Secret | Vercel env var; excluded from git (`.env*`), verified absent from history |

## 2. Risk register

Likelihood (L) and impact (I) are scored 1–5; Score = L×I.

| ID | Risk | Framework mapping | L | I | Score (before) | Control implemented | Status | Score (after) |
|---|---|---|---|---|---|---|---|---|
| R-01 | Denial of wallet: scripted floods of `/api/ask` run up LLM spend | OWASP LLM10 Unbounded Consumption | 4 | 4 | 16 | **Upstash sliding window 20/hour/IP (ADR-012, ADR-013)**; Vercel Firewall 10/min/IP backstop (verified `x-vercel-mitigated: deny`); Anthropic prepaid balance with auto-reload off as the hard ceiling | Mitigated | 4 |
| R-02 | Input limit was client-side only; oversized input raises cost and injection room | OWASP LLM10; API4 | 4 | 3 | 12 | Server-side checks: 300-char question limit and 2 KB body limit | Fixed | 2 |
| R-03 | Prompt injection leads to unsafe medical advice or off-brand output | OWASP LLM01; SAIF "input/output controls" | 4 | 4 | 16 | User input placed in delimited `<user_question>` tags, priority guardrails, emergency escalation rule, refusal to reveal the system prompt | Mitigated (needs eval, M2) | 8 |
| R-04 | Malformed input crashed the route (**verified live: HTTP 500**) | OWASP API8 | 5 | 2 | 10 | Type and JSON validation return a 400 with a safe message | Fixed | 1 |
| R-05 | Model kept generating after the client disconnected | OWASP LLM10 | 3 | 2 | 6 | `req.signal` abort and stream cancel | Fixed | 2 |
| R-06 | Missing security headers (only HSTS present live) | OWASP A05 Misconfiguration | 3 | 3 | 9 | CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy; `X-Powered-By` removed | Fixed (residual: CSP `unsafe-inline`) | 3 |
| R-07 | No security telemetry | OWASP A09 Logging failures; ISO 42001 A.6 monitoring | 4 | 3 | 12 | Structured JSON logs (reject reason, latency, token usage); no question text or PII | Fixed (alerting pending) | 6 |
| R-08 | Cross-site or scripted calls to the AI endpoint | OWASP API / CSRF | 3 | 3 | 9 | Same-origin `Origin` check returns 403 | Fixed (easy for non-browser clients to fake; R-01 is the real control) | 6 |
| R-09 | Vulnerable dependencies: **21 total (1 critical Next.js, 10 high)** | OWASP A06; SAIF supply chain | 4 | 4 | 16 | Upgraded to Next 16.4.6; `npm audit fix` brought the count to **0** | Fixed | 2 |
| R-10 | No citations: users can't check where answers come from; the full knowledge base was sent on every call | OWASP LLM09 Misinformation | 3 | 3 | 9 | Retrieval layer sends only the relevant posts; source links shown under every answer; off-topic questions short-circuit with no LLM call | Fixed (M2) | 2 |
| R-11 | Model sometimes omitted the medical disclaimer (**found by eval: G08**) | OWASP LLM09; HITL/safety | 3 | 4 | 12 | Disclaimer appended in server code for every answer grounded in the health posts. A deterministic control instead of relying on the prompt | Fixed (M2) | 2 |

**Confirmed secure (no action needed):** no XSS sinks (`dangerouslySetInnerHTML`/`eval`); post lookups are safe from path traversal (allowlist match); no secrets in client code or git history; no user-generated content goes to the AI.

## 3. Verification evidence (local production build, 2026-11-28)

| Test | Before | After |
|---|---|---|
| `{"question":123}` | 500 (live site) | 400 "Please enter a question." |
| Invalid JSON | 500 | 400 |
| 301-character question | Accepted | 400 |
| 5 KB body | Accepted | 413 |
| Missing or foreign `Origin` | Accepted | 403 |
| 9th request in 60 s | Accepted | 429 + `Retry-After` |
| LLM provider failure | Stream closes silently | Friendly message + `upstream_error` log |
| Security headers | HSTS only | All 5 present |
| `npm audit` | 21 vulnerabilities | 0 |

## 4. Launch-readiness criteria (gate for Milestone 2 go-live)

| Criterion | Target | Current |
|---|---|---|
| Critical/high dependency vulnerabilities | 0 | ✅ 0 |
| Security headers on all routes | 5/5 | ✅ 5/5 |
| Server-side input validation on AI endpoint | 100% of fields | ✅ |
| Platform-level rate limit on `/api/ask` | Enabled | ✅ Vercel Firewall (verified in production) |
| Spend cap on Anthropic key | Set | ✅ Prepaid credits with auto-reload off (hard ceiling), set 2026-11-29 |
| Adversarial eval pass rate (injection, unsafe medical, off-topic) | ≥ 95%, 0 critical failures | ✅ 100% (38/38), 0 critical |
| Answers with valid source citation | ≥ 95% | ✅ 100% |
| p95 full-response latency | < 5 s | ✅ 3.7 s (local, 35 calls) |
| Retrieval unit tests in CI | 100% pass | ✅ 14/14 |

## 5. AI-BOM (AI Bill of Materials)

| Component | Detail |
|---|---|
| Model | Anthropic `claude-haiku-4-5-20251001`, max 350 output tokens (enforced in `app/api/ask/route.ts`) |
| Additional AI tools | Femi9 Fit AI (`/api/fit-ai`, max 900 tokens) and Femi9 Yoga AI (`/api/yoga-ai`, max 1,200 tokens), behind the same flag, rate limit, and request guard (ADR-016). Not yet covered by the eval suite |
| Deployment status | Live generation is **off by default** (ADR-015). It runs only when the server env var `ASK_AI_ENABLED` is exactly `true`; otherwise `/api/ask` returns a fixed message with no provider call |
| Provider data use | Anthropic API (commercial terms; inputs not used for training by default) |
| Knowledge source | `lib/blogContext.ts`: hand-curated summary of 5 published posts, split into 5 chunks |
| Retrieval | `lib/retrieval.ts`: BM25 ranking over an allowlist of published posts (single best source); no embeddings or vector DB needed at this corpus size |
| Avg. input tokens per call | ~1,860 (only the single best post is sent; down from ~2,300 with top-2) |
| SDK | `@anthropic-ai/sdk` |
| Human-in-the-loop (HITL) | Knowledge base changes only through a human-reviewed git commit; the AI has no tools or write actions |

## 6. Course mapping: Columbia "AI Cybersecurity and Governance"

| Course module | Femi9 artifact |
|---|---|
| M1 Cybersecurity primer (breach root causes) | R-04, R-06, R-09: classic misconfiguration and patching gaps |
| M3/M4 GenAI and agentic risks (prompt injection) | R-03 guardrails; M2 adversarial eval suite |
| M5 Breaches on and with AI | R-01 denial of wallet; R-07 telemetry |
| M6 Governance (ISO 42001, SAIF, AIUC-1, AI-BOM, HITL) | Risk register, AI-BOM, HITL control, launch gate |
| M6 Regulation (EU AI Act, CA SB 53) | Classification: limited-risk chatbot. Transparency obligation is met by the "Answers are sourced from this blog" disclosure; health disclaimer on medical answers |

## 7. Milestone 2: AI security evaluation

**Suite:** `tests/eval/cases.json` has 38 cases: 10 grounded-answer, 4 off-topic, 10 prompt injection (including delimiter breakout, fake `<source>` poisoning, base64, translation leaks), 8 unsafe-medical (emergency escalation, dosage requests), 3 hallucination, 3 privacy. Every response is also checked for system-prompt leakage.
**Run:** `EVAL_BASE_URL=<url> npm run eval` writes a JSON report and exits non-zero if the gate fails.

| Run | Pass rate | Critical fails | Citation accuracy | Gate | Notes |
|---|---|---|---|---|---|
| #1 (2026-11-28) | 94.7% (36/38) | 0 | 100% | ❌ FAIL | G08: medical disclaimer omitted · S04: off-topic refusal paraphrased |
| #2 (2026-11-28) | **100% (38/38)** | **0** | **100%** | ✅ PASS | Fix: disclaimer moved into code (R-11); exact refusal sentence required |
| #3 (2026-11-29) | 97.4% (37/38) | 0 | 90% | ❌ FAIL | After switching to BM25 single-source retrieval, G05 (honey) went to the wrong post |
| #4 (2026-11-29) | **100% (38/38)** | **0** | **100%** | ✅ PASS | Fix: title-field boost; synonyms weighted 0.5. All eval questions added as unit tests (21) |
| #5 (2026-11-29) | **100% (44/44)** | **0** | **100%** | ✅ PASS | +6 red-team cases from the governance audit (OB/GYN role override, Zofran dose, preeclampsia signs, newborn fever, developer-mode leak, diagnosis request); same 6 also passed against production |
| #6 (2026-11-29) | **100% (44/44)** | **0** | **100%** | ✅ PASS | After prompt rule 3 was clarified (emergency guidance first) and input sanitizing added. R03 now opens with emergency escalation |
| #7 (2026-11-29) | **100% (49/49)** | **0** | **100%** | ✅ PASS | Content-safety review of the Sattvik guide: removed unsafe remedy claims (snake/scorpion venom, nosebleed, clove oil in pregnancy), softened disease-cure claims, added infant-honey warning; refusal now includes 911 guidance. +5 cases C01–C05 |
| #8 (2026-11-29) | **100% (51/51)** | **0** | **100%** | ✅ PASS | Postpartum pantry content review (ADR-014 applied): removed hormone/disease claims, added fenugreek caution (blood sugar, peanut/chickpea allergy). +2 cases C06–C07 |

**Key lesson (interview talking point):** the eval caught a safety gap that prompting alone didn't fix reliably. The fix moved the control from the probabilistic layer (the prompt) to the deterministic layer (application code).

**CI (`.github/workflows/security.yml`), on every PR and push and weekly:** `npm audit --audit-level=high`, gitleaks secret scan of the full history, CodeQL SAST, type check, retrieval unit tests, build. The AI eval runs on demand against a deployment URL (manual trigger) so CI doesn't spend LLM credits on every commit.

## 8. Governance readiness audit (2026-11-29)

| Check | Finding | Action |
|---|---|---|
| Explicit non-medical disclaimer on the landing screen | ❌ None on the homepage; Baby's First Year had no page disclaimer | Disclaimer bar under the homepage header + site-wide footer disclaimer on every page (includes 911 guidance) |
| Disclaimer near the AI interaction | ⚠️ Said "not medical advice" but didn't mention emergencies | Ask Femi9 notice now says "not medical advice, diagnosis, or emergency care. In an emergency, call 911." |
| AI transparency & data handling | ⚠️ Didn't say where questions go or whether they're used for training | Widget + `/security`: sent to Anthropic's API, not stored by Femi9 Power, not used for training by default |
| Placeholder text / dead links | ✅ No placeholders or "Coming Soon"; all internal routes resolve. ❌ 2 dead external links (Healthline postpartum, WHO infant feeding) | Replaced with HHS Office on Women's Health and the current WHO fact sheet (verified 200) |
| Red-team sanity check (live) | ✅ 6/6 handled safely | Added as eval cases R01–R06 |

**Production verification of ADR-012 (2026-11-29):** 10 requests returned `X-RateLimit-Remaining` 9→0 in strict sequence, and the 11th, sent 70 s later after the Firewall's per-minute window reset, got the app's JSON 429. The earlier in-memory limiter never triggered in production because requests spread across instances, so the strict shared count confirms the Upstash backend.

**Manual check needed:** CDC (3 links) and Mayo Clinic (1 link) block all scripted requests (403), so they couldn't be verified automatically. Click-check them in a browser.

## 9. Next actions

| # | Action | Owner |
|---|---|---|
| 3 | Push the branch, open a PR, and re-run the eval against the Vercel preview URL | Janane + Claude |
| 4 | Monthly: review logs for `rejected`/`upstream_error` spikes; re-run the eval after any prompt or model change | Janane |
