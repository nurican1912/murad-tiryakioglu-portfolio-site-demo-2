// Sunucu bileşeni — veriyi depodan okur.
import Image from "next/image";
import { FeaturedBook } from "@/components/site/blocks/featured-book";
import { PurchaseMenu } from "@/components/site/blocks/purchase-menu";
import { Reveal } from "@/components/site/shared/reveal";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { academicRoleLabels } from "@/data/site-v2";
import { getBooks, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function BooksList({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const published = await getBooks();

  // Boş liste: bölüm tamamen gizlenir.
  if (published.length === 0) return null;

  const featured = published.find((book) => book.featured) ?? published[0];
  const remaining = published.filter((book) => book.id !== featured?.id);

  return (
    <>
      {featured && (
        <section className="border-b border-ink/15 bg-[#e8e2d7] pt-24 sm:pt-32">
          <div className="container-editorial">
            <FeaturedBook book={featured} locale={locale} />
          </div>
        </section>
      )}
      <section className="section-space">
        <div className="container-editorial">
          <SectionHeading title={t.allBooks} />
          <div className="mt-8">
            {remaining.map((book) => {
              const title = locale === "tr" ? book.title_tr : book.title_en;
              const subtitle = locale === "tr" ? book.subtitle_tr : book.subtitle_en;
              const description =
                locale === "tr" ? book.description_tr : book.description_en;
              return (
                <article
                  key={book.id}
                  className="grid gap-10 border-b border-ink/15 py-14 lg:grid-cols-[.48fr_1fr] lg:items-center lg:gap-20 lg:py-20"
                >
                  <Reveal className="mx-auto w-full max-w-[300px]">
                    <div className="relative aspect-[2/3] shadow-book">
                      <Image
                        src={book.cover}
                        alt={`${title} — ${t.bookCover}`}
                        fill
                        sizes="(max-width: 1024px) 75vw, 28vw"
                        className="bg-white object-contain"
                      />
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <p className="text-xs font-bold uppercase tracking-[0.13em] text-rust">
                      {academicRoleLabels[locale][book.academic_role]} ·{" "}
                      {book.publication_year}
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.9] tracking-[-0.035em]">
                      {title}
                    </h2>
                    <p className="mt-5 font-display text-2xl italic text-ink/65">
                      {subtitle}
                    </p>
                    <p className="mt-7 max-w-2xl text-sm leading-8 text-ink/70">
                      {description}
                    </p>
                    <p className="mt-6 text-xs font-semibold text-ink/65">
                      {book.publisher} · {book.page_count} {t.pages}
                    </p>
                    <div className="mt-7">
                      <PurchaseMenu book={book} locale={locale} />
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
