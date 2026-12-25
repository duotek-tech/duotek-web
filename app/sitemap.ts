import type { MetadataRoute } from "next";
import { services } from "@/content/service-pages";
import { insights } from "@/content/insights";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Date the service pages last had a real content change. Update it when their text changes. */
const servicePagesUpdated = "2026-12-25";
const staticRoutes = ["/", "/services/", "/it-services/", "/elv-services/", "/industries/", "/software/", "/about/", "/insights/", "/careers/", "/contact/", "/privacy/", "/terms/"];
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes.map((path) => ({ path, updated: "2026-12-15" })),
    ...services.map((service) => ({ path: service.path, updated: servicePagesUpdated })),
    ...insights.map((article) => ({ path: `/insights/${article.slug}/`, updated: article.modifiedAt ?? "2026-12-15" })),
  ];
  return routes.map(({ path, updated }) => ({ url: `${site.url}${path}`, lastModified: new Date(updated), changeFrequency: path === "/" || path === "/services/" ? "weekly" : "monthly", priority: path === "/" ? 1 : path.includes("/it-services/") || path.includes("/elv-services/") || path === "/services/" ? 0.8 : 0.6 }));
}
