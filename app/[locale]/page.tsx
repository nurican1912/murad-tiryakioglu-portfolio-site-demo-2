import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePageV2, StructuredDataV2 } from "@/components/public-site-v2";
import type { Locale } from "@/data/types";

function isLocale(value: string): value is Locale {
  return value === "tr" || value === "en";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "tr" ? "Akademik Portfolyo" : "Academic Portfolio",
    description:
      locale === "tr"
        ? "Doç. Dr. Murad Tiryakioğlu — kalkınma ekonomisi, sanayi ve teknoloji politikaları."
        : "Assoc. Prof. Murad Tiryakioğlu — development economics, industrial and technology policy.",
    alternates: {
      languages: { tr: "/tr", en: "/en" },
    },
  };
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <StructuredDataV2 locale={locale} />
      <HomePageV2 locale={locale} />
    </>
  );
}
