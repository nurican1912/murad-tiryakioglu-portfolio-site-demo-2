// Sunucu bileşeni — Hakkında sayfasının biyografi bölümü.
import Image from "next/image";
import { AcademicProfileButtons } from "@/components/site/shared/academic-profiles";
import { Reveal } from "@/components/site/shared/reveal";
import type { Locale } from "@/data/types";
import { getTexts, getProfile } from "@/lib/content";

export async function Biography({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  return (
    <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="container-editorial grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <Reveal className="relative min-h-[460px] lg:min-h-[660px]">
          <Image
            src={(await getProfile()).portrait}
            alt={locale === "tr" ? "Murad Tiryakioğlu portresi" : "Portrait of Murad Tiryakioğlu"}
            fill
            sizes="(max-width: 1024px) 100vw, 38vw"
            className="object-cover grayscale"
          />
        </Reveal>
        <Reveal className="lg:pt-12" delay={0.08}>
          <h1 className="font-display text-5xl sm:text-6xl">{t.biographyTitle}</h1>
          <p className="mt-8 text-lg leading-9 text-ink/70">{(await getProfile()).bio[locale]}</p>
          <div className="mt-10 grid gap-5 border-y border-ink/15 py-6 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/65">
                {t.institution}
              </p>
              <p className="mt-2 text-sm font-semibold">{(await getProfile()).institution[locale]}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/65">
                {locale === "tr" ? "Alan" : "Field"}
              </p>
              <p className="mt-2 text-sm font-semibold">{(await getProfile()).title[locale]}</p>
            </div>
          </div>
          <div className="mt-6">
            <AcademicProfileButtons />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
