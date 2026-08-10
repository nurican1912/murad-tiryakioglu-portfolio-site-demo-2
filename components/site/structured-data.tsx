// Sunucu bileşeni — arama motorları için yapılandırılmış veri.
import { getBooks, getProfile } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function StructuredData({ locale }: { locale: Locale }) {
  const profile = await getProfile();
  const books = await getBooks();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.shortName,
    jobTitle: locale === "tr" ? "Doçent" : "Associate Professor",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Afyon Kocatepe University",
    },
    sameAs: [
      profile.links.orcid,
      profile.links.scholar,
      profile.links.dergipark,
      profile.links.yok,
      profile.links.linkedin,
    ],
    author: books.map((book) => ({
      "@type": "Book",
      name: locale === "tr" ? book.title_tr : book.title_en,
      isbn: book.isbn,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
