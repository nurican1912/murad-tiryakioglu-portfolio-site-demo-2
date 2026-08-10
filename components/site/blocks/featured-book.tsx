// Sunucu bileşeni — yalnızca kapak kutusu tarayıcı adası.
import { BookCover } from "@/components/site/blocks/book-cover";
import { PurchaseMenu } from "@/components/site/blocks/purchase-menu";
import { Reveal } from "@/components/site/shared/reveal";
import { academicRoleLabels } from "@/data/site-v2";
import { getTexts } from "@/lib/content";
import type { Book, Locale } from "@/data/types";

export async function FeaturedBook({
  book,
  locale,
  showLabel = true,
}: {
  book: Book;
  locale: Locale;
  showLabel?: boolean;
}) {
  const t = await getTexts(locale);
  const title = locale === "tr" ? book.title_tr : book.title_en;
  const subtitle = locale === "tr" ? book.subtitle_tr : book.subtitle_en;
  const description = locale === "tr" ? book.description_tr : book.description_en;
  return (
    <article className="grid items-center gap-12 py-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20 lg:py-24">
      <Reveal className="mx-auto w-full max-w-[430px]">
        <BookCover src={book.cover} alt={`${title} — ${t.bookCover}`} />
      </Reveal>
      <Reveal delay={0.1}>
        {showLabel && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-rust">
            {t.featuredBook}
          </p>
        )}
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.13em] text-ink/65">
          {academicRoleLabels[locale][book.academic_role]} · {book.publication_year}
        </p>
        <h3 className="mt-5 max-w-3xl font-display text-[clamp(3.7rem,7vw,7rem)] leading-[0.86] tracking-[-0.04em]">
          {title}
        </h3>
        <p className="mt-6 font-display text-2xl italic text-ink/70 sm:text-3xl">
          {subtitle}
        </p>
        <p className="mt-8 max-w-2xl text-sm leading-8 text-ink/70 sm:text-base">
          {description}
        </p>
        <dl className="mt-8 grid gap-4 border-y border-ink/15 py-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
              {t.publisher}
            </dt>
            <dd className="mt-2 font-semibold">{book.publisher}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
              ISBN
            </dt>
            <dd className="mt-2 font-semibold">{book.isbn}</dd>
          </div>
        </dl>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <PurchaseMenu book={book} locale={locale} />
          <span className="text-xs text-ink/65">
            {book.page_count} {t.pages}
          </span>
        </div>
      </Reveal>
    </article>
  );
}
