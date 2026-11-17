import type { MetadataRoute } from "next";
import { getGuides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fairinterviews.org",
      changeFrequency: "weekly",
      priority: 1,
    },
    ...getGuides().map(({ slug, date }) => ({
      url: `https://fairinterviews.org/guides/${slug}`,
      lastModified: new Date(date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
