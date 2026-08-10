import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePage } from "@/components/site/site-page";
import { StructuredData } from "@/components/site/structured-data";
import { buildPageMetadata } from "@/lib/seo";
import { navigationPages, resolvePage, slugFor } from "@/data/site-v2";
import type { Locale } from "@/data/types";

function isLocale(locale: string): locale is Locale {
  return locale === "tr" || locale === "en";
}

/** 12 alt sayfanın (6 sayfa × 2 dil) tamamı önceden üretilir. */
export function generateStaticParams() {
  const locales: Locale[] = ["tr", "en"];
  return locales.flatMap((locale) =>
    navigationPages.map((page) => ({ locale, booksSlug: slugFor(locale, page) })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; booksSlug: string }>;
}): Promise<Metadata> {
  const { locale, booksSlug } = await params;
  if (!isLocale(locale)) return {};
  const page = resolvePage(locale, booksSlug);
  if (!page) return {};
  return buildPageMetadata(locale, page);
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ locale: string; booksSlug: string }>;
}) {
  const { locale, booksSlug } = await params;
  if (!isLocale(locale)) notFound();
  const page = resolvePage(locale, booksSlug);
  if (!page || page === "home") notFound();
  return (
    <>
      <StructuredData locale={locale} />
      <SitePage locale={locale} page={page} />
    </>
  );
}
