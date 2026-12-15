import type { MetadataRoute } from "next";
import { services } from "@/content/service-pages";
import { insights } from "@/content/insights";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const staticRoutes = ["/", "/services/", "/it-services/", "/elv-services/", "/industries/", "/software/", "/about/", "/insights/", "/careers/", "/contact/", "/privacy/", "/terms/"];
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...staticRoutes, ...services.map((service) => service.path), ...insights.map((article) => `/insights/${article.slug}/`)];
  return routes.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date("2026-12-15"), changeFrequency: path === "/" || path === "/services/" ? "weekly" : "monthly", priority: path === "/" ? 1 : path.includes("/it-services/") || path.includes("/elv-services/") || path === "/services/" ? 0.8 : 0.6 }));
}
