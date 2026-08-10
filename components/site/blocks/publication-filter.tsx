"use client";

// Tarayıcı adası: tür filtresi durum gerektiriyor.
// Yayın listesi ve metinler sunucudan hazır gelir; burada yalnızca süzülür.
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  PublicationRow,
  type PublicationRowLabels,
} from "@/components/site/blocks/publication-row";
import type { Locale, Publication, PublicationType } from "@/data/types";

const filterOrder: Array<"all" | PublicationType> = [
  "all",
  "article",
  "chapter",
  "conference",
  "report",
];

export function PublicationFilter({
  publications,
  locale,
  labels,
  typeLabels,
  rowLabels,
}: {
  publications: Publication[];
  locale: Locale;
  labels: { all: string; empty: string; listTitle: string };
  typeLabels: Record<PublicationType, string>;
  rowLabels: PublicationRowLabels;
}) {
  const [filter, setFilter] = useState<"all" | PublicationType>("all");
  const filtered = useMemo(
    () =>
      publications.filter(
        (publication) => filter === "all" || publication.type === filter,
      ),
    [filter, publications],
  );

  return (
    <>
      <div
        className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
        role="group"
        aria-label={labels.listTitle}
      >
        {filterOrder.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`min-h-11 whitespace-nowrap border px-3 text-xs font-bold sm:px-4 ${
              item === "report" ? "col-span-2 sm:col-span-1" : ""
            } ${
              filter === item
                ? "border-ink bg-ink text-white"
                : "border-ink/20 text-ink/70 hover:border-ink"
            }`}
          >
            {item === "all" ? labels.all : typeLabels[item]}
          </button>
        ))}
      </div>
      <div className="mt-5 border-t border-ink/15">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.p
              key={`empty-${filter}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-b border-ink/15 py-12 font-display text-3xl text-ink/65"
            >
              {labels.empty}
            </motion.p>
          ) : (
            filtered.map((publication) => (
              <PublicationRow
                key={publication.id}
                publication={publication}
                locale={locale}
                labels={rowLabels}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
