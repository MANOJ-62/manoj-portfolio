import { localContent } from "@/lib/content/provider";
const articles = localContent.getArticles();
export const dynamic = "force-static";
const services = localContent.getServices();
import type { MetadataRoute } from "next";
import { site } from "@/config/site";
const projects = localContent.getProjects();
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
