# Femi9 Power

Wellness and parenting guides built with Next.js (App Router), React, TypeScript, and Tailwind.

## Learn & Play (`/learn`)

Three short activities, linked from the sidebar and the mobile bottom nav:

- **One-Minute Quiz:** five multiple-choice questions on practical planning and packing from the travel guide. Each answer shows an explanation and a link to its source, then a final score with **Play again**.
- **Source Detective:** five questions using fictional examples about checking sources, spotting uncertainty, telling personal experience from general information, and protecting personal information.
- **Pack Your Bag:** starter items from the travel checklists plus your own. Mark each one **Packed**, **Still needed**, or **Not relevant**, track progress, and use **Print my list** or **Reset list**. It's an organization aid, not a readiness check.

The activities use **prepared content and ordinary application logic**, with no AI calls. Questions live in `lib/learn/questions.ts` (stable IDs, choices, answer, explanation, on-site source URL, `CONTENT_VERSION`). Progress is saved only in versioned browser storage ("Saved on this device"). Reset clears only that activity's key.

## Other tools

- **Toddler Meal Planner (`/toddler-meal-planner`):** energy and macronutrient ranges for ages 1–3 (DRI reference values, no AI) a day planner, and a 35-recipe box of simple, step-by-step Indian and vegetarian recipes with allergen filters, plus links to two outside recipe collections. Inputs are never saved. Logic is in `lib/toddlerPlanner.ts` (ADR-019).
- **Did You Know? (`/fruit-guide`):** static guide to fruit ripeness, storage, and pairing. No AI.
- **Femi9 Yoga AI (`/yoga-ai`):** curated Sequence Library (static) plus an AI sequence generator.
- **Femi9 Fit AI (`/fit-ai`):** nutrition estimates and AI recipes.
- **Installable app (PWA):** manifest plus `public/sw.js`. Pages load network-first, so new deploys appear on the next launch; installed apps update and reload automatically. Bump `VERSION` in `sw.js` when you change its caching rules.

## Use Femi9 with your AI (`/agents`)

The site has an agent layer on top of the human pages, all built from one registry, `lib/guides.ts`:

- **MCP server at `/mcp`:** read-only, no sign-in, and no model calls. A visitor's own assistant (Claude, ChatGPT, Cursor, VS Code, Claude Code) can search the guides, read guides and stories, and cite them. Logic is in `lib/mcp.ts`, the transport in `app/mcp/route.ts`. Connection steps are on `/agents`. See ADR-018.
- **Discovery:** `/llms.txt`, `/llms-full.txt`, markdown for every guide and story (`/posts/<slug>.md`, or `Accept: text/markdown`), `robots.txt`, `sitemap.xml`, `/.well-known/mcp/server-card.json`, `Link` headers, and JSON-LD.
- **Adding a guide:** add it to the `GUIDES` registry and add its `SECTION n` to `lib/blogContext.ts`. It then shows up in search, MCP, markdown, llms.txt, and the sitemap.

Try it locally: `npm run build && npm start`, then `claude mcp add --transport http femi9-local http://localhost:3000/mcp`.

## Live AI is off by default

`/api/ask`, `/api/fit-ai`, and `/api/yoga-ai` generate answers only when the **server** env var `ASK_AI_ENABLED` is exactly `true`. Missing or any other value means the route returns a fixed message pointing to the guides and `/learn`, with no provider call, and needs no API key. The homepage shows a Learn & Play card instead of the chat. To enable live AI deliberately:

1. Set `ASK_AI_ENABLED=true` and `ANTHROPIC_API_KEY` (plus the Upstash vars for shared rate limiting) in the Vercel project, then redeploy.
2. Re-run the eval against a preview first: `EVAL_BASE_URL=<preview-url> npm run eval` (this uses paid API calls). Fit AI and Yoga AI have no eval cases yet (ADR-016).

The existing validation, rate limits, guardrails, and 350-token output cap apply unchanged when enabled. See `docs/security/decisions.md` (ADR-015). Eval results on `/security` are historical evidence from when the assistant was live.

## Checks

```bash
npm test          # offline unit tests (retrieval, sanitizer, upstream errors, AI gate with stubs, Learn & Play, MCP server)
npx tsc --noEmit  # type check
npm run build     # production build
```

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
