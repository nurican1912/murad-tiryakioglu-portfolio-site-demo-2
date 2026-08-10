// Sunucu bileşeni — tüm genel sayfaların tek şablonu.
//
// Sayfanın neye benzediği koda değil, depodaki blok listesine bağlı.
// Bu yüzden yeni sayfa eklemek kod değil veri işi.
import { BlockRenderer } from "@/components/site/blocks/registry";
import { EditOverlay } from "@/components/site/editing/edit-overlay";
import { PageFrame } from "@/components/site/shared/page-frame";
import { isSignedIn } from "@/lib/auth/session";
import { getPageBlocks } from "@/lib/content";
import { blockTargets } from "@/lib/panel/block-targets";
import type { PublicPage } from "@/data/site-v2";
import type { Locale } from "@/data/types";

export async function SitePage({
  locale,
  page,
}: {
  locale: Locale;
  page: PublicPage;
}) {
  const blocks = await getPageBlocks(page);
  // Düzenleme katmanı yalnızca giriş yapmış kullanıcıda çalışır ve kontrol
  // sunucuda yapılır — ziyaretçinin aldığı HTML'de hiçbir izi yoktur.
  const editable = await isSignedIn();

  return (
    <PageFrame locale={locale} page={page}>
      <main id="icerik" className={editable ? "relative" : undefined}>
        {blocks.map((block) => (
          <BlockRenderer
            key={block.id}
            block={block}
            locale={locale}
            editable={editable}
          />
        ))}
        {editable && <EditOverlay targets={blockTargets} />}
      </main>
    </PageFrame>
  );
}
