// Sunucu bileşeni — etkileşim yok, tarayıcıya kod inmez.
import Link from "next/link";
import { pageLabels, routeFor } from "@/data/site-v2";
import type { Locale } from "@/data/types";
import { getTexts } from "@/lib/content";

export async function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-ink/15 py-10">
      <div className="container-editorial flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl">Murad Tiryakioğlu</p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/65">
            {(await getTexts(locale)).portfolioPreview}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-ink/70">
          <Link href={routeFor(locale, "home")}>{pageLabels.home[locale]}</Link>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
