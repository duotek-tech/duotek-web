import type { MetadataRoute } from "next";
import { services } from "@/content/service-pages";
import { insights } from "@/content/insights";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Date the service pages last had a real content change. Update it when their text changes. */
const servicePagesUpdated = "2026-12-25";
/** Main pages, each with the date of its last real content change. Update the date when that page's text changes. */
const staticPages = [
  { path: "/", updated: "2026-12-26" },
  { path: "/services/", updated: "2026-12-23" },
  { path: "/it-services/", updated: "2026-12-23" },
  { path: "/elv-services/", updated: "2026-12-23" },
  { path: "/industries/", updated: "2026-12-23" },
  { path: "/software/", updated: "2026-12-26" },
  { path: "/about/", updated: "2026-12-23" },
  { path: "/insights/", updated: "2026-12-26" },
  { path: "/careers/", updated: "2026-12-23" },
  { path: "/contact/", updated: "2026-12-23" },
  { path: "/privacy/", updated: "2026-12-23" },
  { path: "/terms/", updated: "2026-12-23" },
];
/** All article titles were rewritten on this date, so no article is older than this. */
const articleTitlesUpdated = "2026-12-23";
const articleUpdated = (modifiedAt = articleTitlesUpdated) => (modifiedAt > articleTitlesUpdated ? modifiedAt : articleTitlesUpdated);
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticPages,
    ...services.map((service) => ({ path: service.path, updated: servicePagesUpdated })),
    ...insights.map((article) => ({ path: `/insights/${article.slug}/`, updated: articleUpdated(article.modifiedAt) })),
  ];
  return routes.map(({ path, updated }) => ({ url: `${site.url}${path}`, lastModified: new Date(updated), changeFrequency: path === "/" || path === "/services/" ? "weekly" : "monthly", priority: path === "/" ? 1 : path.includes("/it-services/") || path.includes("/elv-services/") || path === "/services/" ? 0.8 : 0.6 }));
}
