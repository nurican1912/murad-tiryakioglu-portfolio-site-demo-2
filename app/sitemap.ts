import type { MetadataRoute } from "next";
import { navigationPages, routeFor } from "@/data/site-v2";
import { siteUrl } from "@/lib/seo";
import type { Locale } from "@/data/types";

/** Arama motorlarına sitedeki tüm sayfaları bildirir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ["tr", "en"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: new URL(routeFor(locale, "home"), siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 1,
    });
    for (const page of navigationPages) {
      entries.push({
        url: new URL(routeFor(locale, page), siteUrl).toString(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }
  return entries;
}
