import type { MetadataRoute } from "next";
import { GUIDES, absoluteUrl, guidePath } from "@/lib/guides";
import { storyPath } from "@/lib/agentContent";
import { getAllStories } from "@/lib/stories";

const PAGES = ["/", "/agents", "/learn", "/posts/yoga", "/posts/recipes", "/toddler-meal-planner", "/stories", "/fruit-guide", "/security", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: absoluteUrl(p) })),
    ...GUIDES.map((g) => ({ url: absoluteUrl(guidePath(g)), priority: 0.9 })),
    ...getAllStories().map((s) => ({ url: absoluteUrl(storyPath(s)), lastModified: s.publishedAt })),
  ];
}
