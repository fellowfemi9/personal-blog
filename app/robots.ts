import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/guides";

// Published guides are meant to be read and cited, by people and by agents.
// API routes are AI-generation endpoints and aren't useful to crawl.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
