import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Panel ve yükleme uçları arama sonuçlarında görünmemeli.
      disallow: ["/panel", "/panel/"],
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
