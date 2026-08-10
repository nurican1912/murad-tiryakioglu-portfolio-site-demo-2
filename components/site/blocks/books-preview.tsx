// Sunucu bileşeni — veriyi depodan okur.
import Image from "next/image";
import Link from "next/link";
import { FeaturedBook } from "@/components/site/blocks/featured-book";
import { PrimaryCta } from "@/components/site/shared/cta";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { academicRoleLabels, routeFor } from "@/data/site-v2";
import { getBooks, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function BooksPreview({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const published = await getBooks();
  const featured = published.find((book) => book.featured) ?? published[0];

  // Boş liste: bölüm tamamen gizlenir, başlık boşta kalmaz.
  if (!featured) return null;

  const compact = published.filter((book) => book.id !== featured.id).slice(0, 3);
  return (
    <section className="section-space bg-[#e8e2d7]">
      <div className="container-editorial">
        <SectionHeading title={t.books} intro={t.booksIntro} />
        <FeaturedBook book={featured} locale={locale} />
        <div className="grid gap-8 border-t border-ink/15 pt-10 sm:grid-cols-3">
          {compact.map((book) => (
            <Link
              key={book.id}
              href={routeFor(locale, "books")}
              className="group block"
            >
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[250px] transition-transform duration-300 group-hover:-translate-y-1">
                <Image
                  src={book.cover}
                  alt={`${locale === "tr" ? book.title_tr : book.title_en} ${t.bookCover}`}
                  fill
                  sizes="(max-width: 640px) 70vw, 25vw"
                  className="bg-white object-contain shadow-[0_15px_30px_rgba(20,32,38,.13)]"
                />
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-rust">
                {book.publication_year} · {academicRoleLabels[locale][book.academic_role]}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
                {locale === "tr" ? book.title_tr : book.title_en}
              </h3>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <PrimaryCta href={routeFor(locale, "books")}>{t.viewAllBooks}</PrimaryCta>
        </div>
      </div>
    </section>
  );
}
