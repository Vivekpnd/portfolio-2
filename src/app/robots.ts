import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const site = process.env.SITE_ORIGIN;
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: site ? new URL("/sitemap.xml", site).href : undefined,
  };
}
