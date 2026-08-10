import Link from "next/link";
import { getContent } from "@/lib/content";
import { collectionOrder, collections, readCollection } from "@/lib/panel/collections";
import { missingTranslations } from "@/lib/content/texts";
import { RestoreArchive } from "@/components/panel/restore-archive";

export default async function PanelOverviewPage() {
  const content = await getContent();
  const missing = missingTranslations(content.texts);

  return (
    <div>
      <h1 className="font-display text-4xl">Genel Bakış</h1>
      <p className="mt-2 text-sm text-ink/60">
        Sitedeki içeriğin özeti. Düzenlemek için soldaki menüyü kullanın.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {collectionOrder.map((id) => {
          const definition = collections[id];
          const items = readCollection(content, id);
          const published = items.filter(
            (item) => item[definition.statusKey] === "published",
          ).length;
          return (
            <Link
              key={id}
              href={`/panel/icerik/${id}`}
              className="border border-ink/10 bg-white p-5 transition-colors hover:border-ink/40"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">
                {definition.label}
              </p>
              <p className="mt-3 font-display text-4xl">{items.length}</p>
              <p className="mt-1 text-xs text-ink/50">{published} yayında</p>
            </Link>
          );
        })}
      </div>

      {missing.length > 0 && (
        <div className="mt-8 border border-amber-300 bg-amber-50 p-5">
          <p className="text-sm font-semibold text-amber-900">
            {missing.length} site metninde çeviri eksik
          </p>
          <p className="mt-2 text-xs leading-5 text-amber-900/80">
            Eksik karşılıklar için Türkçe metin gösteriliyor.{" "}
            <Link href="/panel/metinler" className="underline">
              Site Metinleri
            </Link>{" "}
            bölümünden tamamlayabilirsiniz.
          </p>
        </div>
      )}

      <RestoreArchive entries={content.archive ?? []} />
    </div>
  );
}
