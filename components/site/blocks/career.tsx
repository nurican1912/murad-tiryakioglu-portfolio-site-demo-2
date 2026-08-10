// Sunucu bileşeni — akademik kariyer kronolojisi.
import { Reveal } from "@/components/site/shared/reveal";
import { SectionHeading } from "@/components/site/shared/section-heading";
import type { Locale } from "@/data/types";
import { getTexts, getCareer } from "@/lib/content";

export async function Career({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const items = await getCareer();
  // Boş liste: bölüm tamamen gizlenir, başlık boşta kalmaz.
  if (items.length === 0) return null;
  return (
    <section className="section-space border-t border-ink/15 bg-paper-light/40">
      <div className="container-editorial">
        <SectionHeading title={t.careerTitle} />
        <div className="mt-12">
          {items.map((item) => (
            <Reveal
              key={item.id}
              className="grid gap-4 border-t border-ink/15 py-8 sm:grid-cols-[160px_1fr_1fr]"
            >
              <p className="font-display text-3xl text-rust">{item.period}</p>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                  {item.institution[locale]}
                </p>
                <h3 className="mt-2 font-display text-4xl">{item.role[locale]}</h3>
              </div>
              <p className="text-sm leading-7 text-ink/70">{item.description[locale]}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
