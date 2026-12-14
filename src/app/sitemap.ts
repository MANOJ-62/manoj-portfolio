import { articles } from "@/features/articles/content";
export const dynamic = "force-static";
import { services } from "@/features/services/content";
import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    "/experience",
    "/about",
    "/contact",
    ...projects.map((p) => `/work/${p.slug}`),
    ...(site.features.articles && articles.length
      ? ["/notes", ...articles.map((a) => `/notes/${a.slug}`)]
      : []),
    ...(site.features.services
      ? ["/services", ...services.map((s) => `/services/${s.slug}`)]
      : []),
  ].map((path) => ({ url: `${site.url}${path}/` }));
}
