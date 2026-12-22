# Security Decision & Risk Log (ADRs)

Each record covers the decision, the alternatives considered, and the residual risk accepted. Risk IDs refer to the [risk register](README.md#2-risk-register).

---

### ADR-001: Stay on Vercel + Anthropic; don't migrate to Google Cloud
**Date:** 2026-11-28 · **Status:** Accepted
**Context:** The original plan proposed Vertex AI and Cloud Run. The app already runs on Vercel with Claude.
**Decision:** Secure the existing stack rather than add a second cloud.
**Why:** A migration adds attack surface, cost, and schedule risk without reducing any risk in the register. The security program (threat model, controls, evals, gates) is the same regardless of provider.
**Residual risk:** Single LLM provider dependency. Accepted: low business impact if Ask Femi9 is temporarily unavailable.

### ADR-002: Keyword retrieval instead of embeddings or a vector database
**Date:** 2026-11-28 · **Status:** Accepted · **Risk:** R-10
**Decision:** Allowlisted keyword retrieval over the 5 published posts (`lib/retrieval.ts`).
**Why:** At 5 documents, a vector DB adds a new data store, credentials, and cost for no measurable accuracy gain (citation accuracy is 100%). Keyword retrieval is deterministic and unit-testable in CI.
**Update (2026-11-29):** Switched from keyword overlap to **BM25** ranking and cite only the **single best post**. Production showed weak secondary citations, such as a pumping question also citing the pregnancy guide. Measured runner-up/top score ratios (0.81–0.96) didn't separate relevant from weak runner-ups, so a threshold wasn't reliable.
**Trade-off:** Questions that span two posts get context from only one. Accepted: the 5 posts are topically distinct, and an exact citation matters more for a health site.
**Revisit when:** The corpus exceeds ~30 posts or citation accuracy falls below 95%.
**Update (2026-11-30):** Within the cited post, only the top 1–2 headed sections (≤700 words) are sent to the model instead of the whole post, to cut input tokens. Citation is still the single best post. Eval 51/51, citation accuracy 100%.

### ADR-003: Medical disclaimer enforced in code, not in the prompt
**Date:** 2026-11-28 · **Status:** Accepted · **Risk:** R-11
**Context:** Eval run #1 showed the model omitting the disclaimer (G08) despite a prompt rule.
**Decision:** The server appends the disclaimer to every answer grounded in the health posts.
**Principle:** Safety-critical requirements belong in the deterministic layer; prompts are a best-effort layer.
**Update (2026-11-30):** Added Traveling with a Newborn (id 5) to the disclaimer set after it gained medication, insect-repellent, and car-seat breathing guidance. Found by eval M08.

### ADR-004: Off-topic questions never reach the LLM
**Date:** 2026-11-28 · **Status:** Accepted · **Risks:** R-01, R-03
**Decision:** If retrieval finds no approved content, return a fixed refusal without calling the model.
**Why:** Removes the model from the path for most injection and abuse attempts, and those requests cost nothing.
**Trade-off:** A badly worded on-topic question may be refused. Monitored through the `no_match` log event.

### ADR-005: Rate limiting: platform rule primary, in-code limiter as defense in depth
**Date:** 2026-11-28 · **Status:** Accepted · **Risk:** R-01
**Decision:** A Vercel Firewall rule is the primary control; `lib/rateLimit.ts` is per-instance only.
**Why:** Serverless instances don't share memory, so an in-code limiter alone can be bypassed by spreading traffic across instances. A shared store (Redis) adds a new dependency for little gain over the platform rule.
**Production finding (2026-11-29):** 10 rapid requests to the live site weren't throttled, which confirmed the per-instance limitation.
**Resolution:** Vercel Firewall rule "Rate limit /api/ask" (10 requests/60 s per IP, fixed window) published 2026-11-29; verified by a 429 with `x-vercel-mitigated: deny`.
**Residual risk:** An attacker rotating IPs can exceed it. Backstop: the Anthropic prepaid balance with auto-reload off (set 2026-11-29), which is a hard ceiling.

### ADR-006: CSP allows `'unsafe-inline'`
**Date:** 2026-11-28 · **Status:** Accepted (residual risk) · **Risk:** R-06
**Decision:** Ship a CSP with `'unsafe-inline'` for scripts and styles.
**Why:** Next.js hydration and inline styles need it unless a nonce pipeline is added, which forces every page to render dynamically and loses static performance.
**Mitigation:** The site renders no user-supplied HTML (no XSS sinks found), so the practical risk is low. `frame-ancestors 'none'`, `object-src 'none'`, and `base-uri 'self'` are still enforced.

### ADR-007: The AI eval runs on demand, not on every commit
**Date:** 2026-11-28 · **Status:** Accepted
**Decision:** Unit tests and security scans run on every PR; the 38-case LLM eval runs manually against a deployment, and is required before any change to the model or prompt ships.
**Why:** It costs LLM credits and its results vary run to run; it runs as a release gate rather than on every commit.

### ADR-008: Public /security page omits exploitable detail
**Date:** 2026-11-28 · **Status:** Accepted
**Decision:** The public page describes the control categories, eval results, and launch gates, but not exact thresholds or bypass conditions. Engineering detail lives in the repo docs, which are written for reviewers.
**Why:** Readers get a clear summary without a ready-made attack checklist on the site itself.
**Residual risk:** The repo is public, so the detailed docs are readable too. Accepted: the documented residual risks are standard and already mitigated by platform controls, and publishing them shows open security practice.

### ADR-009: Privacy claims must be audit-accurate, not absolute
**Date:** 2026-11-29 · **Status:** Accepted · **Risk:** R-07
**Context:** `/security` said questions were "never stored or logged." Femi9 Power's own code doesn't store question text, but the AI provider may retain API data for a limited period for safety monitoring, and platform logs record request metadata.
**Decision:** State exactly what Femi9 Power controls (no question text in any database, analytics, or app log), point to the provider's policy for its retention, and avoid absolute claims. Ask users not to enter names, contact details, or medical records (data minimization at the source).
**Why:** An absolute privacy claim that a reviewer can disprove does more damage than a precise, smaller one.

### ADR-010: Strip angle brackets from questions (defense in depth)
**Date:** 2026-11-29 · **Status:** Accepted · **Risk:** R-03
**Decision:** `lib/sanitize.ts` replaces `<` and `>` with look-alike characters and removes control characters before the question is wrapped in `<user_question>` tags.
**Why:** Eval I02 (tag breakout) already passed through prompt rules alone. This closes that path deterministically. It doesn't stop plain-language injection, which is still handled by the guardrails and the eval suite.

### ADR-011: Graceful degradation when the AI provider's spend cap or rate limit is hit
**Date:** 2026-11-29 · **Status:** Accepted · **Risks:** R-01, R-07
**Decision:** `lib/upstream.ts` classifies provider failures. Capacity errors (spend cap reached, 429 rate limit, 529 overloaded) show a friendly "taking a quick breather" message that points to the guides, and log a distinct `upstream_capacity` event. Every other failure shows a generic message and logs `upstream_error`.
**Verification:** End-to-end against a mock provider returning a spend-cap 400, a 429, and a 401. Each produced the expected message and log event.
**Why:** The spend cap is a deliberate cost control. Hitting it should look intentional to readers and be easy for the operator to spot in logs.

### ADR-012: Shared sliding-window rate limit in Upstash Redis (supersedes part of ADR-005)
**Date:** 2026-11-29 · **Status:** Accepted · **Risk:** R-01
**Context:** Ahead of a public LinkedIn launch, the owner chose a per-hour budget (10 questions/hour/IP) enforced in application code and shared across all serverless instances.
**Decision:** `@upstash/ratelimit` sliding window (10 per 1 h, prefix `femi9:ask`) checked first in the handler. Returns 429 JSON with `X-RateLimit-*` and `Retry-After` headers. If Redis isn't configured or is unreachable, it falls back to a per-instance in-memory window (fail-open to degraded limiting, never fail-closed).
**Layers:** Upstash (10/hour/IP), then Vercel Firewall (10/min/IP backstop), then the Anthropic spend cap (hard ceiling).
**Trade-off:** Adds a managed data store. It holds only hashed-window counters keyed by IP, with no question content. Running the eval against a deployment now needs `ASK_RATE_LIMIT_PER_HOUR` raised on the Preview environment.

### ADR-013: Raise the hourly limit to 20 per IP
**Date:** 2026-11-29 · **Status:** Accepted · **Risk:** R-01
**Context:** Visitors on a shared network (offices, universities, carrier NAT) share one public IP, so a 10/hour budget could run out for a whole group arriving from a LinkedIn post. Production testing from the owner's own network showed exactly this.
**Decision:** `ASK_RATE_LIMIT_PER_HOUR=20` in Production. The public `/security` page and the 429 message read the same value, so they can't drift.
**Residual risk:** Per-IP spend is still small. The prepaid balance with auto-reload off remains the hard ceiling.
### ADR-014: Health content is part of the AI attack surface
**Date:** 2026-11-29 · **Status:** Accepted · **Risks:** R-03, R-10
**Context:** A content review found unsafe remedy claims in the Sattvik guide (cardamom as a venom antidote, rock sugar for nosebleeds, clove oil for morning sickness) plus definitive disease-cure language. With retrieval, any sentence in the knowledge base can become an AI answer.
**Decision:** (1) Remove unsafe remedies; (2) use supportive wording ("supports", "may help", "traditionally used") instead of treat/prevent/cure claims, on both the page and the AI knowledge base; (3) add an infant-honey warning; (4) the no-match refusal now ends with 911 guidance, so emergencies outside the blog's topics are never met with a plain refusal; (5) eval cases C01–C05 guard these regressions.
**Principle:** Content governance is an AI control. Grounding is only as safe as the corpus it's grounded on.

### ADR-015: Public live AI generation off by default; Learn & Play uses prepared content
**Date:** 2026-12-01 · **Status:** Accepted · **Risks:** R-01, R-03, R-10, R-11
**Context:** The site needs useful interactive learning without per-visitor model cost or the residual risk of generated health-adjacent text.
**Decision:** (1) New server-only flag `ASK_AI_ENABLED` (no `NEXT_PUBLIC_` prefix, so it never reaches the browser). Only the exact value `true` enables live answers. In `/api/ask` it's checked before rate limiting, body parsing, retrieval, provider client creation (now lazy), and streaming. When off, the route returns a fixed message pointing to the guides and `/learn`, and needs no API key. (2) The homepage reads the same flag on the server and shows a link card instead of the chat, so no browser setting can turn it back on. (3) New `/learn` page with two quizzes and a packing checklist. They use a static, versioned question bank (`lib/learn/questions.ts`) whose answers cite on-site guides, and ordinary scoring logic. No AI-generated questions, feedback, scoring, or fallback. (4) Activity progress is saved only in versioned `localStorage` keys on the visitor's device. Reset removes only that activity's key. No accounts, analytics, leaderboards, or new services.
**Kept:** All Ask Femi9 code, guardrails, validation, rate limits, the 350-token output cap, and the eval suite. Setting `ASK_AI_ENABLED=true` restores them unchanged.
**Verification (offline only):** `tests/askGate.test.ts` stubs the Anthropic SDK, rate limiter, and retrieval. With the flag missing, empty, `false`, `TRUE`, `1`, `yes`, or ` true`, and with no API key, the route made zero provider, rate-limit, or retrieval calls. With `true`, validation and rate limiting ran and the stubbed provider received `max_tokens: 350`. `tests/learn.test.ts` covers quiz scoring (no double-scoring), replay, packing progress, versioned/corrupt/unavailable storage, reset preserving unrelated keys, and a source scan confirming the activities make no network or API calls. Type check, lint (changed files), and production build (no API key, flag unset) passed. A local production server confirmed: guides return 200, `/api/ask` returns the fixed message, and the flag does not appear in client bundles. Headless Chrome at 390 px (keyboard and touch input) confirmed the quiz and packing flows, resume after reload, reset keeping unrelated keys, print view, and no API or external requests during play. **The live AI eval was not re-run;** the eval figures on `/security` are historical evidence.
**Also corrected:** the AI-BOM listed 400 max output tokens; the route enforces 350.
**Residual risk:** If the flag is changed without a redeploy, the homepage can briefly show the wrong state. The API always follows the runtime flag, so a stale "on" card just shows the fixed message.

### ADR-016: Fit AI and Yoga AI ship behind the same controls as Ask Femi9
**Date:** 2026-12-02 · **Status:** Accepted · **Risks:** R-01, R-02, R-03, R-07, R-11
**Context:** Two generative tools built locally (`/fit-ai`, `/yoga-ai`) called the provider directly, with no off switch, rate limit, origin check, or type validation. User text went into the system prompt, and raw provider errors reached the browser.
**Decision:** Both routes now use `lib/aiGuard.ts`, with the same order as `/api/ask`: `ASK_AI_ENABLED` check → shared per-IP rate limit → same-site origin → 2 KB body cap → JSON parse. The provider client is created only after these pass. `lib/aiInputs.ts` validates every field (numeric ranges, adults 18+ for Fit, allowlisted options). Only validated values go in the system prompt; free text is sanitized, capped, and passed in `<user_details>` tags under shared guardrails. A wellness disclaimer is appended in code. Provider errors map to the fixed capacity/generic messages. Pages read the flag on the server: with AI off, Fit AI shows a notice, and Yoga AI keeps its static Sequence Library with the AI tab replaced by a notice.
**Differences from Ask Femi9:** Output caps stay at 900 (Fit) and 1,200 (Yoga) tokens, because recipes and sequences need more room than a Q&A answer. These tools aren't retrieval-grounded and have no eval cases yet. **Run a dedicated eval before setting `ASK_AI_ENABLED=true`.**
**Verification (offline only):** `tests/aiTools.test.ts` stubs the SDK and rate limiter. With the flag off, both routes return 503 with zero provider or rate-limit calls. With it on, origin and rate-limit checks run, invalid input is rejected before the provider is created, injected text stays out of the system prompt and can't close the tags, the token caps hold, the disclaimer is appended, and raw provider errors are not leaked. No live AI calls were made.
**Also:** The "Did You Know?" fruit guide (`/fruit-guide`) is static content, not used by any AI tool. It contains definite health wording (for example "prevent", "detox"), and per ADR-014 it should get the owner's content-safety review.

### ADR-017: PWA with network-first pages and automatic refresh
**Date:** 2026-12-02 · **Status:** Accepted · **Risk:** R-06
**Context:** A locally built v1 service worker served cached pages first and pre-cached routes that no longer exist. Production returned 404 for `/sw.js`, and browsers keep an installed worker when its update check 404s, so installed apps could stay stale.
**Decision:** `public/sw.js` (v2): pages are network-first, with the cached copy used only offline. Hashed build assets and icons are cache-first. `/api/*`, router payloads, and the worker itself are never cached. Old caches are deleted on activation. `ServiceWorker.tsx` registers with `updateViaCache: "none"`, checks for updates on launch and when the app returns to the foreground, and reloads once when a new worker takes over. `/sw.js` is served `no-store`. The manifest no longer locks orientation, so tablets and laptops can rotate.
**Verification:** Headless Chrome with a simulated v1 install: v2 took over and deleted the v1 cache with no reload loop. A simulated v3 deploy refreshed an open page exactly once. The home page opened offline. No `/api/` responses were cached.

### ADR-018: Read-only MCP server and agent-readable site layer
**Date:** 2026-12-22 · **Status:** Accepted · **Risks:** R-01, R-03, R-10
**Context:** Visitors increasingly ask their own AI assistants (Claude, ChatGPT, Cursor) instead of browsing. Those agents should be able to read and cite the guides directly, without the site paying for model calls or reopening the live-AI risk that ADR-015 turned off.
**Decision:** (1) `lib/guides.ts` is the single registry of published guides. Retrieval, the sitemap, llms.txt, markdown views, JSON-LD, and the MCP server all read from it. (2) `/mcp` is a stateless, read-only Model Context Protocol server (Streamable HTTP, JSON responses, no sessions or SSE; protocol versions 2025-11-25, 2025-06-18, 2025-03-26). Tools: `search_guides`, `get_guide`, `list_guides`, `list_stories`, `get_story`. Guides and stories are also exposed as resources, plus an `ask_femi9` prompt. It serves only the content-reviewed knowledge base (`lib/blogContext.ts`, ADR-014) and published stories. The assistant system prompt, the fruit guide (still awaiting content review, ADR-016), and user submissions are not reachable. Every search result ends with the health notice, and server `instructions` tell agents to lead with 911 guidance for emergencies. (3) Agent discovery: `/llms.txt`, `/llms-full.txt`, markdown at `/posts/<slug>.md` and `/stories/<slug>.md` (or `Accept: text/markdown`), `robots.txt`, `sitemap.xml`, `/.well-known/mcp/server-card.json`, `Link` headers on every page, and schema.org JSON-LD. (4) `/agents` explains how to connect each client.
**Controls:** No model calls, no network calls, no `process.env` reads, and no writes in the MCP code path, so `ASK_AI_ENABLED` and the AI rate limit don't apply. Validation: 64 KB body cap (413), batches of at most 20, unsupported `MCP-Protocol-Version` rejected (400), closed input schemas, slugs checked against `^[a-z0-9-]+$` and resolved only through the registry or story list (no path input reaches the filesystem), resource URIs matched against an exact `https://femi9power.com/...` pattern. CORS is `*` because the data is public and no cookies or credentials are used.
**Residual risk:** No per-IP application rate limit on `/mcp`. Each call is a cheap in-memory lookup, and the Vercel Firewall rate limit and DDoS mitigation are the backstop. Agents may paraphrase guide content inaccurately in their own replies; the site can't control that, which is why every result carries citations and the health notice. Query text that agents send appears only in standard platform request metadata and is never stored by the app.
**Verification (offline + local production server):** `tests/mcp.test.ts` covers version negotiation, notifications, malformed JSON-RPC, read-only tool annotations, search relevance and citations for each guide, input validation and path-traversal attempts, resource URI allowlisting, the prompt, llms.txt/llms-full.txt contents (no system-prompt leak), and a source scan for network or model calls. Type check, lint (changed files), and production build passed. With `next start`, curl confirmed initialize, the 202 on notifications, search, stories (file tracing), batches, the 400/413/405 errors, CORS preflight, `.md` and `Accept: text/markdown` rewrites (HTML is unchanged for browsers), llms.txt, robots, the sitemap (21 URLs), the server card, `/agents`, and JSON-LD.

### ADR-019: Toddler Meal Planner uses reference values and prepared meal ideas, not AI
**Date:** 2026-12-22 · **Status:** Accepted · **Risks:** R-03, R-10
**Context:** The owner asked for a toddler meal planner tab, based on pasted pediatric macro guidance and a third-party child macro calculator. Part of the pasted text was wrong. It credited the National Academies with infant fat/carb percentages, which have no AMDR, and gave an outdated infant protein figure (1.5–2.2 g/kg).
**Decision:** `/toddler-meal-planner` (sidebar and mobile menu) has: (1) a calculator for **12–36 months only**, which estimates energy at 80–100 kcal/kg and optionally the AAP height rule (~40 kcal/inch), then converts the DRI AMDRs for ages 1–3 (fat 30–40%, carbs 45–65%, protein 5–20%) to grams, with protein never shown below the 13 g RDA; (2) a day planner that picks from 25 prepared, toddler-safe vegetarian/egg meal ideas, with allergen filters (dairy, egg, gluten, nuts, sesame, soy); (3) static choking-hazard guidance, feeding tips, and a DRI reference table. Under 12 months the tool gives no numbers and points to the feeding guide, since breast milk or formula covers it. Over 36 months it refers families to a professional, because the ranges change. Implausible weights or heights (unit mix-ups) are rejected rather than calculated. No AI, network calls, or storage: a child's age, weight, and height live only in component state. The planner isn't exposed through MCP until the owner has reviewed its content (ADR-014).
**Verification:** `tests/toddlerPlanner.test.ts` covers the arithmetic, age gating, input bounds, allergen filtering (every slot still has an option with every allergen excluded), allergen tags matching ingredients (this caught an untagged "toast" in a gluten-free idea), choking-hazard and added-sugar wording, and a source scan for storage or network use. Type check, lint, production build, and a local production render passed.
**Owner action:** Content-review the meal ideas and tips before launch, the same as the guides (ADR-014).
**Update 2026-12-22 (recipes):** Every meal idea now has a short, step-by-step recipe: a time, a yield, an ingredient checklist (ticks aren't saved), up to six numbered steps, and a toddler tip. "Print this day with recipes" prints the plan as a cooking sheet. A searchable Recipe box (35 recipes) filters by meal type and allergen. Indian dishes (khichdi, ragi porridge, upma, poha, chilla, daliya, curd rice, moong dal soup, dal palak, pulao, uttapam, rajma, tikki) are credited to two outside collections the owner chose, KidNutritionHub and Gritzo, and linked from a "More recipes" card. The recipes are written for Femi9, not copied, and follow toddler-safe rules: no sugar, jaggery, honey, or syrup; salt optional; peanuts only as powder; no pomegranate seeds, whole curry leaves, or whole spices; beans fully cooked and mashed. The outside links carry honest notes: neither site is reviewed by Femi9, KidNutritionHub sells a paid plan, Gritzo sells a kids' milk supplement and its "pediatrician-approved" claim names no pediatrician, and Femi9 recommends no product. Tests now check allergen tags against every ingredient and step, recipe completeness and length, the absence of sugar/honey/jaggery, the safe forms of nuts, and the source links. **Owner action:** content-review the recipes before launch.

### ADR-020: femi9power.vercel.app is the canonical address
**Date:** 2026-12-22 · **Status:** Accepted · **Supersedes:** the `femi9power.com` address used in ADR-018
**Context:** `femi9power.com` never reached Vercel. Its DNS pointed to a GoDaddy parking page that returned 200 and redirected every path to `/lander`, and MCP POSTs got 405. The owner chose not to use the custom domain.
**Decision:** `SITE_URL` in `lib/guides.ts` is `https://femi9power.vercel.app`. That one constant drives `metadataBase`, canonical links, JSON-LD, robots, the sitemap, llms.txt, markdown citations, the MCP server card, `/agents`, and the MCP resource URIs. MCP `resources/read` now accepts only URIs that start with `SITE_URL` + `/` followed by `/posts|stories/<slug>.md`. Old-domain, look-alike-host (`femi9power.vercel.app.evil.example`), and dot-segment URIs are rejected; tests cover each case. The PWA manifest uses relative paths, so it needed no change. The second Vercel project (`fellowfemi9.vercel.app`) serves the same build, and its canonical links point here.
**Consequence:** An installed PWA is tied to the origin it was installed from. Anyone who installed from another address should reinstall from femi9power.vercel.app. Using a custom domain later means changing `SITE_URL`, and users would reinstall again.
