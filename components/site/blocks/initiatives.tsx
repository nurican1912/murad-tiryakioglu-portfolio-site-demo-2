// Sunucu bileşeni — akademik girişimler.
// Ana sayfada özet, Girişimler sayfasında tam liste olarak kullanılır.
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/site/shared/reveal";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { TextCta } from "@/components/site/shared/cta";
import { routeFor } from "@/data/site-v2";
import type { Locale } from "@/data/types";
import { getTexts, getProjects } from "@/lib/content";

export async function InitiativesPreview({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const items = await getProjects();
  // Boş liste: bölüm tamamen gizlenir, başlık boşta kalmaz.
  if (items.length === 0) return null;
  return (
    <section className="section-space">
      <div className="container-editorial">
        <SectionHeading title={t.initiatives} intro={t.initiativesIntro} />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {items.map((project, index) => (
            <Reveal
              key={project.id}
              className="border-t border-ink/20 pt-7"
              delay={index * 0.08}
            >
              <h3 className="font-display text-4xl leading-tight sm:text-5xl">
                {project.title[locale]}
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-ink/70">
                {project.description[locale]}
              </p>
              <p className="mt-5 text-xs font-bold text-rust">{project.role[locale]}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <TextCta href={routeFor(locale, "initiatives")}>{t.viewInitiatives}</TextCta>
        </div>
      </div>
    </section>
  );
}

/** Girişimler sayfasının tam listesi (sayfa bölümü sarmalayıcısıyla birlikte). */
export async function InitiativesSection({ locale }: { locale: Locale }) {
  return (
    <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="container-editorial">
        <InitiativesList locale={locale} />
      </div>
    </section>
  );
}

export async function InitiativesList({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const items = await getProjects();
  if (items.length === 0) return null;
  return (
    <>
      {items.map((project) => (
        <article
          key={project.id}
          className="grid gap-8 border-b border-ink/15 py-14 lg:grid-cols-[1fr_.65fr] lg:py-20"
        >
          <Reveal delay={0.06}>
            <h2 className="font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.9] tracking-[-0.035em]">
              {project.title[locale]}
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-ink/70">
              {project.description[locale]}
            </p>
          </Reveal>
          <Reveal className="border-t border-ink/15 pt-5 lg:mt-12" delay={0.12}>
            <dl className="space-y-6 text-sm">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/65">
                  {t.role}
                </dt>
                <dd className="mt-2 font-semibold">{project.role[locale]}</dd>
              </div>
            </dl>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-8 inline-flex min-h-11 cursor-default items-center gap-3 border-b border-ink/45 text-xs font-bold uppercase tracking-[0.08em] text-ink/70"
            >
              {t.visit}
              <ExternalLink size={15} />
            </button>
          </Reveal>
        </article>
      ))}
    </>
  );
}
