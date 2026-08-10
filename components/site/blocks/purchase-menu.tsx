// Sunucu bileşeni — açılır menü <details> ile çalışıyor, JavaScript gerektirmiyor.
import { ChevronDown, ExternalLink } from "lucide-react";
import type { Book, Locale } from "@/data/types";
import { getTexts } from "@/lib/content";

export async function PurchaseMenu({ book, locale }: { book: Book; locale: Locale }) {
  return (
    <details className="group relative inline-block">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-4 bg-ink px-5 text-xs font-bold uppercase tracking-[0.08em] text-white marker:hidden">
        {(await getTexts(locale)).purchase}
        <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute left-0 top-[calc(100%+.5rem)] z-20 min-w-full border border-ink/15 bg-paper-light p-2 shadow-xl">
        {book.purchase_links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-between gap-6 whitespace-nowrap px-3 text-xs font-semibold hover:bg-ink hover:text-white"
          >
            {link.label[locale]}
            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </details>
  );
}
