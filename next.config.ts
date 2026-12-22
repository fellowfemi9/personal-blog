import type { NextConfig } from "next";

// Security headers — see docs/security/README.md (R-06).
// 'unsafe-inline' for scripts/styles is required by Next.js App Router hydration
// and Tailwind inline styles without a nonce pipeline; tracked as accepted residual risk.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

// Agent discovery (ADR-018): every page advertises llms.txt and the MCP server card;
// guides and stories also advertise their markdown version.
const agentLinks = '</llms.txt>; rel="describedby"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"';

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse"],
  poweredByHeader: false,
  // The MCP route reads published stories from disk at request time.
  outputFileTracingIncludes: { "/mcp": ["./content/stories/**/*.json"] },
  // AI tools retired: their non-AI content now lives in guides.
  async redirects() {
    return [
      { source: "/yoga-ai", destination: "/posts/yoga", permanent: false },
      { source: "/fit-ai", destination: "/posts/recipes", permanent: false },
    ];
  },
  async rewrites() {
    // Markdown for agents: /posts/<slug>.md, or the normal URL with Accept: text/markdown.
    const markdown = (section: "posts" | "stories") => [
      { source: `/${section}/:slug([a-z0-9-]+)\\.md`, destination: `/md/${section}/:slug` },
      {
        source: `/${section}/:slug([a-z0-9-]+)`,
        has: [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }],
        destination: `/md/${section}/:slug`,
      },
    ];
    return { beforeFiles: [...markdown("posts"), ...markdown("stories")], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      { source: "/:path*", headers: [...securityHeaders, { key: "Link", value: agentLinks }] },
      ...(["posts", "stories"] as const).map((section) => ({
        source: `/${section}/:slug([a-z0-9-]+)`,
        headers: [
          { key: "Link", value: `</${section}/:slug.md>; rel="alternate"; type="text/markdown", ${agentLinks}` },
          { key: "Vary", value: "Accept" },
        ],
      })),
      // Always revalidate the service worker and manifest so installed apps pick up new versions.
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
      { source: "/manifest.json", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
};

export default nextConfig;
