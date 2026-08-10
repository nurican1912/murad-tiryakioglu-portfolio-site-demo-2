// Sunucu bileşeni — araştırma alanları listesi.
// Ana sayfada özet (önizleme), Araştırmalar sayfasında ızgara olarak kullanılır.
import { Reveal } from "@/components/site/shared/reveal";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { TextCta } from "@/components/site/shared/cta";
import { pageLabels, routeFor } from "@/data/site-v2";
import type { Locale } from "@/data/types";
import { getTexts, getResearchAreas } from "@/lib/content";

export async function ResearchPreview({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const areas = await getResearchAreas();
  // Boş liste: başlık boşta kalmasın diye bölüm tamamen gizlenir.
  if (areas.length === 0) return null;
  return (
    <section className="section-space">
      <div className="container-editorial">
        <SectionHeading title={t.researchTitle} intro={t.researchIntro} />
        <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {areas.map((area) => (
            <Reveal
              key={area.id}
              className="group grid gap-4 py-7 sm:grid-cols-[1fr_1fr] sm:items-start"
            >
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                {area.title[locale]}
              </h3>
              <p className="text-sm leading-7 text-ink/70">{area.description[locale]}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <TextCta href={routeFor(locale, "research")}>
            {pageLabels.research[locale]}
          </TextCta>
        </div>
      </div>
    </section>
  );
}

/** Araştırmalar sayfasının giriş bölümü: büyük başlık + alan ızgarası. */
export async function ResearchIntro({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  return (
    <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="container-editorial">
        <SectionHeading
          title={t.researchTitle}
          intro={t.researchPageIntro}
          level="h1"
        />
        <ResearchAreaGrid locale={locale} />
      </div>
    </section>
  );
}

export async function ResearchAreaGrid({ locale }: { locale: Locale }) {
  const areas = await getResearchAreas();
  if (areas.length === 0) return null;
  return (
    <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
      {areas.map((area) => (
        <Reveal key={area.id} className="border-t border-ink/20 pt-6">
          <h3 className="font-display text-4xl leading-tight sm:text-5xl">
            {area.title[locale]}
          </h3>
          <p className="mt-5 text-sm leading-7 text-ink/70">
            {area.description[locale]}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
