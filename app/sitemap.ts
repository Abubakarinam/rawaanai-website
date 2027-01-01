import type { MetadataRoute } from "next";
import { site, work } from "@/lib/site";
import { catalogue } from "@/lib/services";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/abubakar-khan", "/privacy", ...work.map((w) => `/work/${w.slug}`), ...catalogue.map((c) => `/services/${c.slug}`)].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
