export type Locale = "tr" | "en";
export type LocalizedText = { tr: string; en: string };
export type ContentStatus = "draft" | "published";
export type AcademicRole =
  | "author"
  | "co-author"
  | "editor"
  | "co-editor"
  | "compiler"
  | "chapter-author";

export interface PurchaseLink {
  label: LocalizedText;
  url: string;
}

export interface Book {
  id: string;
  slug: string;
  title_tr: string;
  title_en: string;
  subtitle_tr: string;
  subtitle_en: string;
  description_tr: string;
  description_en: string;
  cover: string;
  contributors: string[];
  academic_role: AcademicRole;
  publisher: string;
  publication_year: number;
  isbn: string;
  page_count: number;
  categories: string[];
  purchase_links: PurchaseLink[];
  featured: boolean;
  display_order: number;
  status: ContentStatus;
}

export type PublicationType = "article" | "chapter" | "conference" | "report";

export interface Publication {
  id: string;
  title_tr: string;
  title_en: string;
  type: PublicationType;
  year: number;
  authors: string[];
  abstract_tr: string;
  abstract_en: string;
  venue_tr: string;
  venue_en: string;
  url: string;
  featured: boolean;
  verified?: boolean;
  status: ContentStatus;
}

export interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  date: string;
  role: LocalizedText;
  status: LocalizedText;
  url: string;
}

export interface Course {
  id: string;
  title: LocalizedText;
  level: LocalizedText;
  term: LocalizedText;
  description: LocalizedText;
  materialUrl: string;
}
