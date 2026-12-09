import type { MetadataRoute } from "next";
import { BASE_URL } from "./lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/journey", "/journey/", "/child-journey", "/child-journey/"],
        disallow: [
          "/api",
          "/dashboard",
          "/home",
          "/panel",
          "/sign-in",
          "/signup",
        ],
      },
    ],

    sitemap: `${BASE_URL}/sitemap.xml`,
  };
 }

