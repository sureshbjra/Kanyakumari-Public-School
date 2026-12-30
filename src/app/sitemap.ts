export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { nav, school } from "@/data/school";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: `${school.siteUrl}${n.href === "/" ? "" : n.href}`,
    lastModified: new Date(),
    changeFrequency: n.href === "/news-events" ? "weekly" : "monthly",
    priority: n.href === "/" ? 1 : n.href === "/admissions" ? 0.9 : 0.7,
  }));
}
