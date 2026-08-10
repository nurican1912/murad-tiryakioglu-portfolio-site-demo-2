// Sunucu bileşeni — dersler ve eğitim yaklaşımı.
import { Reveal } from "@/components/site/shared/reveal";
import type { Locale } from "@/data/types";
import { getTexts, getCourses } from "@/lib/content";

export async function Courses({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const items = await getCourses();
  // Boş liste: bölüm tamamen gizlenir, başlık boşta kalmaz.
  if (items.length === 0) return null;
  return (
    <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="container-editorial grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
        <Reveal>
          <h1 className="font-display text-5xl leading-tight sm:text-6xl">
            {t.educationApproach}
          </h1>
          <p className="mt-6 text-base leading-8 text-ink/70">{t.educationText}</p>
        </Reveal>
        <div className="border-t border-ink/15">
          {items.map((course) => (
            <Reveal
              key={course.id}
              className="border-b border-ink/15 py-8"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-rust">
                  {course.level[locale]} · {course.term[locale]}
                </p>
                <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                  {course.title[locale]}
                </h3>
                <p className="mt-5 text-sm leading-7 text-ink/70">
                  {course.description[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
