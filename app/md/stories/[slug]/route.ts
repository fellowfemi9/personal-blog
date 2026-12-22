// Markdown view of a published story for agents (see app/md/posts/[slug]/route.ts).
import { storyMarkdown } from "@/lib/agentContent";
import { absoluteUrl } from "@/lib/guides";
import { getAllStories } from "@/lib/stories";

export const dynamicParams = false;
export const generateStaticParams = () => getAllStories().map((s) => ({ slug: s.slug }));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const md = storyMarkdown(slug);
  if (!md) return new Response("Not found", { status: 404 });
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${absoluteUrl(`/stories/${slug}`)}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
