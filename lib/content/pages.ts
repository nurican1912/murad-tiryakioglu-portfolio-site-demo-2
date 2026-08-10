import type { PublicPage } from "@/data/site-v2";
import type { ContentStatus } from "@/data/types";
import type { TextKey } from "@/lib/content/texts";

/**
 * Bir sayfanın hangi bölümlerden (blok) oluştuğu.
 *
 * Yeni bir sayfa eklemek için buraya bir kayıt eklemek yeterlidir — mevcut blok
 * tiplerinden oluşuyorsa hiç kod yazılmaz. Yeni bir görünüm gerekiyorsa önce
 * blocks/registry.tsx dosyasına o blok tanımlanır.
 */
export type BlockType =
  | "hero"
  | "srHeading"
  | "researchPreview"
  | "researchIntro"
  | "publicationsList"
  | "selectedPublications"
  | "booksPreview"
  | "booksList"
  | "initiativesPreview"
  | "initiativesSection"
  | "biography"
  | "career"
  | "courses"
  | "contact"
  | "contactStandalone";

export interface PageBlock {
  id: string;
  type: BlockType;
  display_order: number;
  visibility: ContentStatus;
  /** Yalnızca srHeading bloğu için: hangi metin anahtarı okunacak. */
  textKey?: TextKey;
}

export interface PageDefinition {
  page: PublicPage;
  blocks: PageBlock[];
}

export const pageDefinitions: PageDefinition[] = [
  {
    page: "home",
    blocks: [
      { id: "home-hero", type: "hero", display_order: 1, visibility: "published" },
      { id: "home-research", type: "researchPreview", display_order: 2, visibility: "published" },
      { id: "home-publications", type: "selectedPublications", display_order: 3, visibility: "published" },
      { id: "home-books", type: "booksPreview", display_order: 4, visibility: "published" },
      { id: "home-initiatives", type: "initiativesPreview", display_order: 5, visibility: "published" },
      { id: "home-contact", type: "contact", display_order: 6, visibility: "published" },
    ],
  },
  {
    page: "about",
    blocks: [
      { id: "about-biography", type: "biography", display_order: 1, visibility: "published" },
      { id: "about-career", type: "career", display_order: 2, visibility: "published" },
    ],
  },
  {
    page: "research",
    blocks: [
      { id: "research-intro", type: "researchIntro", display_order: 1, visibility: "published" },
      { id: "research-publications", type: "publicationsList", display_order: 2, visibility: "published" },
    ],
  },
  {
    page: "books",
    blocks: [
      {
        id: "books-heading",
        type: "srHeading",
        textKey: "booksPageTitle",
        display_order: 1,
        visibility: "published",
      },
      { id: "books-list", type: "booksList", display_order: 2, visibility: "published" },
    ],
  },
  {
    page: "initiatives",
    blocks: [
      {
        id: "initiatives-heading",
        type: "srHeading",
        textKey: "initiativesPageTitle",
        display_order: 1,
        visibility: "published",
      },
      { id: "initiatives-list", type: "initiativesSection", display_order: 2, visibility: "published" },
    ],
  },
  {
    page: "teaching",
    blocks: [
      { id: "teaching-courses", type: "courses", display_order: 1, visibility: "published" },
    ],
  },
  {
    page: "contact",
    blocks: [
      { id: "contact-main", type: "contactStandalone", display_order: 1, visibility: "published" },
    ],
  },
];

export function getPageBlocks(page: PublicPage): PageBlock[] {
  const definition = pageDefinitions.find((entry) => entry.page === page);
  if (!definition) return [];
  return definition.blocks
    .filter((block) => block.visibility === "published")
    .sort((a, b) => a.display_order - b.display_order);
}
