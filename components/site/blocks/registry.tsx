// Blok kayıt defteri.
//
// Yeni bir bölüm eklemek için: bileşeni yaz, aşağıdaki eşlemeye bir satır ekle,
// lib/content/pages.ts içindeki BlockType birleşimine adını yaz. Başka hiçbir
// dosyaya dokunmak gerekmez.
import type { ReactNode } from "react";
import { Biography } from "@/components/site/blocks/biography";
import { BooksList } from "@/components/site/blocks/books-list";
import { BooksPreview } from "@/components/site/blocks/books-preview";
import { Career } from "@/components/site/blocks/career";
import { ContactSection } from "@/components/site/blocks/contact-section";
import { Courses } from "@/components/site/blocks/courses";
import { Hero } from "@/components/site/blocks/hero";
import {
  InitiativesPreview,
  InitiativesSection,
} from "@/components/site/blocks/initiatives";
import { PublicationsList } from "@/components/site/blocks/publications-list";
import {
  ResearchIntro,
  ResearchPreview,
} from "@/components/site/blocks/research-areas";
import { SelectedPublications } from "@/components/site/blocks/selected-publications";
import { getTexts } from "@/lib/content";
import type { BlockType, PageBlock } from "@/lib/content/pages";
import type { Locale } from "@/data/types";

/** Yalnızca ekran okuyucular için başlık — görsel olarak gizli. */
async function ScreenReaderHeading({
  locale,
  block,
}: {
  locale: Locale;
  block: PageBlock;
}) {
  if (!block.textKey) return null;
  const texts = await getTexts(locale);
  return <h1 className="sr-only">{texts[block.textKey]}</h1>;
}

type BlockProps = { locale: Locale; block: PageBlock };
type BlockComponent = (props: BlockProps) => ReactNode | Promise<ReactNode>;

const registry: Record<BlockType, BlockComponent> = {
  hero: ({ locale }) => <Hero locale={locale} />,
  srHeading: ({ locale, block }) => <ScreenReaderHeading locale={locale} block={block} />,
  researchPreview: ({ locale }) => <ResearchPreview locale={locale} />,
  researchIntro: ({ locale }) => <ResearchIntro locale={locale} />,
  publicationsList: ({ locale }) => <PublicationsList locale={locale} />,
  selectedPublications: ({ locale }) => <SelectedPublications locale={locale} />,
  booksPreview: ({ locale }) => <BooksPreview locale={locale} />,
  booksList: ({ locale }) => <BooksList locale={locale} />,
  initiativesPreview: ({ locale }) => <InitiativesPreview locale={locale} />,
  initiativesSection: ({ locale }) => <InitiativesSection locale={locale} />,
  biography: ({ locale }) => <Biography locale={locale} />,
  career: ({ locale }) => <Career locale={locale} />,
  courses: ({ locale }) => <Courses locale={locale} />,
  contact: ({ locale }) => <ContactSection locale={locale} />,
  contactStandalone: ({ locale }) => <ContactSection locale={locale} standalone />,
};

export function BlockRenderer({
  block,
  locale,
  editable = false,
}: BlockProps & { editable?: boolean }) {
  const Component = registry[block.type];
  if (!Component) return null;
  const content = <>{Component({ locale, block })}</>;

  // Ziyaretçiye giden HTML'de bu sarmalayıcı hiç yok. Yalnızca giriş yapmış
  // kullanıcıda ekleniyor ve display:contents olduğu için yerleşimi etkilemiyor.
  if (!editable) return content;
  return (
    <div
      data-block-id={block.id}
      data-block-type={block.type}
      style={{ display: "contents" }}
    >
      {content}
    </div>
  );
}
