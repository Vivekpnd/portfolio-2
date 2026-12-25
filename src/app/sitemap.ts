import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_ORIGIN;
  if (!base) return [];
  return [
    "/",
    "/about",
    "/work",
    ...projects.map((p) => "/work/" + p.slug),
  ].map((path) => ({ url: new URL(path, base).href }));
}
