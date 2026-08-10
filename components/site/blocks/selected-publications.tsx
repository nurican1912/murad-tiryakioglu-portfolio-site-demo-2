// Sunucu bileşeni — veriyi depodan okur, yalnızca satırlar tarayıcı adası.
import { PublicationRow } from "@/components/site/blocks/publication-row";
import { PrimaryCta } from "@/components/site/shared/cta";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { routeFor } from "@/data/site-v2";
import { getPublications, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function SelectedPublications({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const publications = await getPublications();
  const selected = [...publications]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year)
    .slice(0, 3);

  // Boş liste: bölüm tamamen gizlenir, başlık boşta kalmaz.
  if (selected.length === 0) return null;

  return (
    <section className="section-space border-y border-ink/15 bg-paper-light/45">
      <div className="container-editorial">
        <SectionHeading
          title={t.selectedPublications}
          intro={t.publicationsIntro}
        />
        <div className="mt-6 border-t border-ink/15">
          {selected.map((publication) => (
            <PublicationRow
              key={publication.id}
              publication={publication}
              locale={locale}
              labels={{ featured: t.featured, openPublication: t.openPublication }}
            />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <PrimaryCta href={routeFor(locale, "research")}>
            {t.viewAllPublications}
          </PrimaryCta>
        </div>
      </div>
    </section>
  );
}
