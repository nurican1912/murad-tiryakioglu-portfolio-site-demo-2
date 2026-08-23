import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePageV2, StructuredDataV2 } from "@/components/public-site-v2";
import { profile } from "@/data/profile";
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
  const title = locale === "tr" ? "Akademik Portfolyo" : "Academic Portfolio";
  const description =
    locale === "tr"
      ? "Doç. Dr. Murad Tiryakioğlu — kalkınma ekonomisi, sanayi ve teknoloji politikaları."
      : "Assoc. Prof. Murad Tiryakioğlu — development economics, industrial and technology policy.";
  return {
    title,
    description,
    alternates: {
      languages: { tr: "/tr", en: "/en" },
    },
    openGraph: {
      title: `${profile.name} — ${title}`,
      description,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "profile",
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
