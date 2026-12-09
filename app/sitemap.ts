
import type { MetadataRoute } from "next";
import { BASE_URL } from "./lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const weeks = Array.from({ length: 40 }, (_, index) => {
    const week = index + 1;

    return {
      url: `${BASE_URL}/journey/week_${week}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    };
  });
  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/journey`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/child-journey`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...weeks,
  ];
}

