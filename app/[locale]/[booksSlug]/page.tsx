import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AboutPageV2,
  BooksPageV2,
  ContactPageV2,
  InitiativesPageV2,
  ResearchPageV2,
  StructuredDataV2,
  TeachingPageV2,
} from "@/components/public-site-v2";
import { profile } from "@/data/profile";
import { pageLabels, resolvePage } from "@/data/site-v2";
import type { Locale } from "@/data/types";

function isLocale(locale: string): locale is Locale {
  return locale === "tr" || locale === "en";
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
  const title = pageLabels[page][locale];
  const description = `Murad Tiryakioğlu — ${title}.`;
  return {
    title,
    description,
    openGraph: {
      title: `${profile.name} — ${title}`,
      description,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "profile",
    },
  };
}

export default async function LocalizedBooksPage({
  params,
}: {
  params: Promise<{ locale: string; booksSlug: string }>;
}) {
  const { locale, booksSlug } = await params;
  if (!isLocale(locale)) notFound();
  const page = resolvePage(locale, booksSlug);
  if (!page) notFound();
  if (page === "home") notFound();

  const content = {
    about: <AboutPageV2 locale={locale} />,
    research: <ResearchPageV2 locale={locale} />,
    books: <BooksPageV2 locale={locale} />,
    initiatives: <InitiativesPageV2 locale={locale} />,
    teaching: <TeachingPageV2 locale={locale} />,
    contact: <ContactPageV2 locale={locale} />,
  }[page];

  if (!content) notFound();
  return (
    <>
      <StructuredDataV2 locale={locale} />
      {content}
    </>
  );
}
