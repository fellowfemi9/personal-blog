// Markdown view of a guide for agents. Reached via /posts/<slug>.md or
// /posts/<slug> with `Accept: text/markdown` (rewrites in next.config.ts).
import { guideMarkdown } from "@/lib/agentContent";
import { GUIDES, absoluteUrl } from "@/lib/guides";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const md = guideMarkdown(slug);
  if (!md) return new Response("Not found", { status: 404 });
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${absoluteUrl(`/posts/${slug}`)}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
