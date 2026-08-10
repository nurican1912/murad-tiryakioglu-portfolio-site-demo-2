"use client";

// Sayfa düzeni: her sayfanın bölümlerini gizle/göster ve sırala.
// Bölümlerin hangi sayfada olduğu değiştirilemez — tasarımın korunması için.
import { useTransition } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff } from "lucide-react";
import { moveBlock, toggleBlock } from "@/lib/panel/document-actions";
import type { PageDefinition } from "@/lib/content/pages";

const pageLabels: Record<string, string> = {
  home: "Ana Sayfa",
  about: "Hakkında",
  research: "Araştırmalar",
  books: "Kitaplar",
  initiatives: "Akademik Girişimler",
  teaching: "Dersler",
  contact: "İletişim",
};

const blockLabels: Record<string, string> = {
  hero: "Açılış bölümü",
  srHeading: "Sayfa başlığı (ekran okuyucu)",
  researchPreview: "Araştırma alanları özeti",
  researchIntro: "Araştırma alanları",
  publicationsList: "Yayın listesi",
  selectedPublications: "Seçili yayınlar",
  booksPreview: "Kitaplar özeti",
  booksList: "Kitap listesi",
  initiativesPreview: "Girişimler özeti",
  initiativesSection: "Girişim listesi",
  biography: "Biyografi",
  career: "Akademik kariyer",
  courses: "Dersler",
  contact: "İletişim bölümü",
  contactStandalone: "İletişim sayfası",
};

export function PagesEditor({ pages }: { pages: PageDefinition[] }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="max-w-3xl">
      <header className="border-b border-ink/10 pb-5">
        <h1 className="font-display text-4xl">Sayfalar</h1>
        <p className="mt-2 text-sm leading-6 text-ink/65">
          Her sayfanın bölümlerini gizleyebilir veya sırasını değiştirebilirsiniz.
          Bir bölümü başka sayfaya taşımak mümkün değildir — tasarımın bütünlüğü
          bu şekilde korunur.
        </p>
      </header>

      <div className="mt-6 space-y-6">
        {pages.map((page) => {
          const blocks = [...page.blocks].sort((a, b) => a.display_order - b.display_order);
          return (
            <section key={page.page} className="border border-ink/10 bg-white">
              <h2 className="border-b border-ink/10 px-5 py-4 font-display text-2xl">
                {pageLabels[page.page] ?? page.page}
              </h2>
              <ul className="divide-y divide-ink/5">
                {blocks.map((block, index) => {
                  const visible = block.visibility === "published";
                  return (
                    <li
                      key={block.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
                    >
                      <span
                        className={`text-sm ${visible ? "font-semibold" : "text-ink/65 line-through"}`}
                      >
                        {blockLabels[block.type] ?? block.type}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          aria-label="Yukarı taşı"
                          disabled={index === 0 || pending}
                          onClick={() =>
                            startTransition(() => moveBlock(page.page, block.id, -1))
                          }
                          className="grid size-11 place-items-center border border-ink/15 text-ink/65 disabled:opacity-30"
                        >
                          <ArrowUp size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label="Aşağı taşı"
                          disabled={index === blocks.length - 1 || pending}
                          onClick={() =>
                            startTransition(() => moveBlock(page.page, block.id, 1))
                          }
                          className="grid size-11 place-items-center border border-ink/15 text-ink/65 disabled:opacity-30"
                        >
                          <ArrowDown size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label={visible ? "Gizle" : "Göster"}
                          disabled={pending}
                          onClick={() => startTransition(() => toggleBlock(page.page, block.id))}
                          className="grid size-11 place-items-center border border-ink/15 text-ink/65 disabled:opacity-30"
                        >
                          {visible ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
