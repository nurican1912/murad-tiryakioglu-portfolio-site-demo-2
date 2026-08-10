"use client";

// Tarayıcı adası: filtreleme sırasında sıra geçişleri animasyonlu.
// Metinler sunucuda çözülüp özellik olarak geçirilir.
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { publicationTypeLabels } from "@/data/site-v2";
import type { Locale, Publication } from "@/data/types";

export interface PublicationRowLabels {
  featured: string;
  openPublication: string;
}

export function PublicationRow({
  publication,
  locale,
  labels,
}: {
  publication: Publication;
  locale: Locale;
  labels: PublicationRowLabels;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="group relative grid gap-5 border-b border-ink/15 py-8 sm:grid-cols-[100px_1fr_42px] sm:items-start"
    >
      <div>
        <p className="font-display text-4xl text-rust">{publication.year}</p>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.13em] text-ink/65">
          {publicationTypeLabels[locale][publication.type]}
        </p>
      </div>
      <div>
        {publication.featured && (
          <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.13em] text-rust">
            {labels.featured}
          </span>
        )}
        <h3 className="max-w-4xl font-display text-3xl leading-tight sm:text-4xl">
          {locale === "tr" ? publication.title_tr : publication.title_en}
        </h3>
        <p className="mt-3 text-xs font-semibold text-ink/65">
          {publication.authors.join(" · ")}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/70">
          {locale === "tr" ? publication.abstract_tr : publication.abstract_en}
        </p>
        <p className="mt-3 text-xs font-bold text-ink/65">
          {locale === "tr" ? publication.venue_tr : publication.venue_en}
        </p>
      </div>
      <a
        href={publication.url}
        target="_blank"
        rel="noreferrer"
        aria-label={labels.openPublication}
        className="absolute right-0 top-8 grid size-11 place-items-center border border-ink/20 transition-all group-hover:border-rust group-hover:bg-rust group-hover:text-white sm:static"
      >
        <ArrowRight size={17} />
      </a>
    </motion.article>
  );
}
