import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api/",
        "/thank-you/",
        "/*?s="
      ],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
