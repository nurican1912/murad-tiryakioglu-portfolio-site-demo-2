// Sunucu bileşeni — veriyi depodan okur, filtreleme kısmı tarayıcı adası.
import { PublicationFilter } from "@/components/site/blocks/publication-filter";
import { SectionHeading } from "@/components/site/shared/section-heading";
import { publicationTypeLabels } from "@/data/site-v2";
import { getPublications, getTexts } from "@/lib/content";
import type { Locale } from "@/data/types";

export async function PublicationsList({ locale }: { locale: Locale }) {
  const t = await getTexts(locale);
  const publications = await getPublications();

  return (
    <section className="section-space border-t border-ink/15 bg-paper-light/45">
      <div className="container-editorial">
        <SectionHeading title={t.allPublications} />
        <PublicationFilter
          publications={publications}
          locale={locale}
          labels={{
            all: t.all,
            empty: t.noPublication,
            listTitle: t.allPublications,
          }}
          typeLabels={publicationTypeLabels[locale]}
          rowLabels={{ featured: t.featured, openPublication: t.openPublication }}
        />
      </div>
    </section>
  );
}
