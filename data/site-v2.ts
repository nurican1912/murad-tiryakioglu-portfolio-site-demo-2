import type { Locale, LocalizedText } from "./types";

export type PublicPage =
  | "home"
  | "about"
  | "research"
  | "books"
  | "initiatives"
  | "teaching"
  | "contact";

export const pageLabels: Record<PublicPage, LocalizedText> = {
  home: { tr: "Ana Sayfa", en: "Home" },
  about: { tr: "Hakkında", en: "About" },
  research: { tr: "Araştırmalar", en: "Research" },
  books: { tr: "Kitaplar", en: "Books" },
  initiatives: { tr: "Akademik Girişimler", en: "Academic Initiatives" },
  teaching: { tr: "Dersler", en: "Teaching" },
  contact: { tr: "İletişim", en: "Contact" },
};

const slugs: Record<Exclude<PublicPage, "home">, LocalizedText> = {
  about: { tr: "hakkinda", en: "about" },
  research: { tr: "arastirmalar-yayinlar", en: "research-publications" },
  books: { tr: "kitaplar", en: "books" },
  initiatives: { tr: "akademik-girisimler", en: "academic-initiatives" },
  teaching: { tr: "dersler", en: "teaching" },
  contact: { tr: "iletisim", en: "contact" },
};

export const navigationPages: Exclude<PublicPage, "home">[] = [
  "about",
  "research",
  "books",
  "initiatives",
  "teaching",
  "contact",
];

export function routeFor(locale: Locale, page: PublicPage) {
  if (page === "home") return `/${locale}`;
  return `/${locale}/${slugs[page][locale]}`;
}

/** Bir sayfanın belirli dildeki adres parçası. */
export function slugFor(locale: Locale, page: Exclude<PublicPage, "home">) {
  return slugs[page][locale];
}

export function resolvePage(locale: Locale, slug: string): PublicPage | null {
  const entry = Object.entries(slugs).find(
    ([, localizedSlug]) => localizedSlug[locale] === slug,
  );
  return (entry?.[0] as PublicPage | undefined) ?? null;
}

export const academicRoleLabels = {
  tr: {
    author: "Yazar",
    "co-author": "Ortak yazar",
    editor: "Editör",
    "co-editor": "Ortak editör",
    compiler: "Derleyen",
    "chapter-author": "Bölüm yazarı",
  },
  en: {
    author: "Author",
    "co-author": "Co-author",
    editor: "Editor",
    "co-editor": "Co-editor",
    compiler: "Compiler",
    "chapter-author": "Chapter author",
  },
} as const;

export const publicationTypeLabels = {
  tr: {
    article: "Makale",
    chapter: "Kitap Bölümü",
    conference: "Bildiri",
    report: "Rapor",
  },
  en: {
    article: "Article",
    chapter: "Book Chapter",
    conference: "Conference Paper",
    report: "Report",
  },
} as const;
