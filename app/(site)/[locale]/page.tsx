import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePage } from "@/components/site/site-page";
import { StructuredData } from "@/components/site/structured-data";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/data/types";

function isLocale(value: string): value is Locale {
  return value === "tr" || value === "en";
}

export function generateStaticParams() {
  return [{ locale: "tr" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildPageMetadata(locale, "home");
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <StructuredData locale={locale} />
      <SitePage locale={locale} page="home" />
    </>
  );
}
