import type { Metadata } from "next";
import { pageLabels, routeFor, type PublicPage } from "@/data/site-v2";
import { getProfile, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://murad-tiryakioglu-portfolio-site-de.vercel.app";

const locales: Locale[] = ["tr", "en"];

/**
 * Sayfa üst bilgilerini üretir.
 *
 * Dil eşleştirmeleri (hreflang) tam adres olarak yazılır — göreli adresler
 * arama motorları tarafından geçersiz sayılıyor — ve her sayfada bulunur.
 */
export async function buildPageMetadata(
  locale: Locale,
  page: PublicPage,
): Promise<Metadata> {
  const t = await getTexts(locale);
  const profile = await getProfile();

  const title =
    page === "home"
      ? locale === "tr"
        ? "Akademik Portfolyo"
        : "Academic Portfolio"
      : pageLabels[page][locale];

  const description =
    page === "home"
      ? t.shortBio
      : `${profile.shortName} — ${pageLabels[page][locale]}. ${profile.title[locale]}.`;

  const canonical = routeFor(locale, page);
  const languages = Object.fromEntries(
    locales.map((code) => [code, new URL(routeFor(code, page), siteUrl).toString()]),
  );

  return {
    // Ana sayfa, başlık şablonuyla aynı katmanda olduğu için şablon
    // uygulanmaz; tam başlığı burada veriyoruz.
    title: page === "home" ? { absolute: `${title} — ${profile.shortName}` } : title,
    description,
    alternates: {
      canonical,
      languages: { ...languages, "x-default": new URL(routeFor("tr", page), siteUrl).toString() },
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? "en_US" : "tr_TR",
      url: new URL(canonical, siteUrl).toString(),
      siteName: profile.shortName,
      title: `${title} — ${profile.shortName}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${profile.shortName}`,
      description,
    },
  };
}
