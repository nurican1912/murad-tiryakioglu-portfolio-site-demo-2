/**
 * Panelde yönetilen içerik türleri.
 *
 * Yeni bir tür eklemek için buraya bir tanım eklemek yeterlidir — panelin liste
 * ekranı, formu, sıralaması ve doğrulaması bu tanımdan üretilir.
 */
import type { Field } from "@/lib/panel/fields";
import type { SiteContent } from "@/lib/store/types";

export type CollectionId =
  | "books"
  | "publications"
  | "researchAreas"
  | "career"
  | "courses"
  | "projects";

/** Listelenebilir her kaydın taşıması gereken en az bilgi. */
export interface CollectionItem {
  id: string;
  display_order: number;
  [key: string]: unknown;
}

export interface CollectionDefinition {
  id: CollectionId;
  label: string;
  /** Kayıtların listede görünen adı. */
  titleOf: (item: CollectionItem) => string;
  fields: Field[];
  /** Yeni kayıt şablonu. */
  create: (order: number) => CollectionItem;
  /** "Öne çıkan" işaretlenebilecek azami kayıt sayısı. */
  featuredLimit?: number;
  /** Yayında/taslak alanının adı — türler arasında farklı olabiliyor. */
  statusKey: "status" | "visibility";
}

const roleOptions = [
  { value: "author", label: "Yazar" },
  { value: "co-author", label: "Ortak yazar" },
  { value: "editor", label: "Editör" },
  { value: "co-editor", label: "Ortak editör" },
  { value: "compiler", label: "Derleyen" },
  { value: "chapter-author", label: "Bölüm yazarı" },
];

const publicationTypeOptions = [
  { value: "article", label: "Makale" },
  { value: "chapter", label: "Kitap Bölümü" },
  { value: "conference", label: "Bildiri" },
  { value: "report", label: "Rapor" },
];

export const collections: Record<CollectionId, CollectionDefinition> = {
  books: {
    id: "books",
    label: "Kitaplar",
    statusKey: "status",
    featuredLimit: 1,
    titleOf: (item) => String(item.title_tr || "Adsız kitap"),
    fields: [
      { kind: "image", key: "cover", label: "Kapak", folder: "covers", aspect: "2/3" },
      { kind: "text", key: "title_tr", label: "Başlık (TR)", max: 60 },
      { kind: "text", key: "title_en", label: "Başlık (EN)", max: 60 },
      { kind: "text", key: "subtitle_tr", label: "Alt başlık (TR)", max: 80 },
      { kind: "text", key: "subtitle_en", label: "Alt başlık (EN)", max: 80 },
      { kind: "richtext", key: "description_tr", label: "Açıklama (TR)", rows: 5, max: 400 },
      { kind: "richtext", key: "description_en", label: "Açıklama (EN)", rows: 5, max: 400 },
      { kind: "select", key: "academic_role", label: "Akademik rol", options: roleOptions },
      { kind: "text", key: "publisher", label: "Yayınevi" },
      { kind: "number", key: "publication_year", label: "Yayın yılı", min: 1900, max: 2100 },
      { kind: "text", key: "isbn", label: "ISBN" },
      { kind: "number", key: "page_count", label: "Sayfa sayısı", min: 0 },
      { kind: "stringList", key: "categories", label: "Kategoriler", itemLabel: "Kategori" },
      { kind: "linkList", key: "purchase_links", label: "Satın alma bağlantıları" },
      { kind: "boolean", key: "featured", label: "Öne çıkan" },
    ],
    create: (order) => ({
      id: `book-${Date.now()}`,
      slug: `yeni-kitap-${Date.now()}`,
      title_tr: "",
      title_en: "",
      subtitle_tr: "",
      subtitle_en: "",
      description_tr: "",
      description_en: "",
      cover: "",
      contributors: ["Murad Tiryakioğlu"],
      academic_role: "author",
      publisher: "",
      publication_year: new Date().getFullYear(),
      isbn: "",
      page_count: 0,
      categories: [],
      purchase_links: [],
      featured: false,
      display_order: order,
      status: "draft",
    }),
  },

  publications: {
    id: "publications",
    label: "Yayınlar",
    statusKey: "status",
    featuredLimit: 3,
    titleOf: (item) => String(item.title_tr || "Adsız yayın"),
    fields: [
      { kind: "text", key: "title_tr", label: "Başlık (TR)", max: 120 },
      { kind: "text", key: "title_en", label: "Başlık (EN)", max: 120 },
      { kind: "select", key: "type", label: "Tür", options: publicationTypeOptions },
      { kind: "number", key: "year", label: "Yıl", min: 1900, max: 2100 },
      { kind: "stringList", key: "authors", label: "Yazarlar", itemLabel: "Yazar" },
      { kind: "textarea", key: "abstract_tr", label: "Özet (TR)", rows: 4, max: 300 },
      { kind: "textarea", key: "abstract_en", label: "Özet (EN)", rows: 4, max: 300 },
      { kind: "text", key: "venue_tr", label: "Yayın yeri (TR)" },
      { kind: "text", key: "venue_en", label: "Yayın yeri (EN)" },
      { kind: "text", key: "url", label: "Bağlantı (DOI veya adres)" },
      { kind: "boolean", key: "featured", label: "Öne çıkan" },
    ],
    create: (order) => ({
      id: `publication-${Date.now()}`,
      title_tr: "",
      title_en: "",
      type: "article",
      year: new Date().getFullYear(),
      authors: ["Murad Tiryakioğlu"],
      abstract_tr: "",
      abstract_en: "",
      venue_tr: "",
      venue_en: "",
      url: "",
      featured: false,
      display_order: order,
      status: "draft",
    }),
  },

  researchAreas: {
    id: "researchAreas",
    label: "Araştırma Alanları",
    statusKey: "visibility",
    titleOf: (item) => {
      const title = item.title as { tr?: string } | undefined;
      return title?.tr || "Adsız alan";
    },
    fields: [
      { kind: "text", key: "title", label: "Başlık", localized: true, max: 50 },
      { kind: "textarea", key: "description", label: "Açıklama", localized: true, rows: 3, max: 160 },
    ],
    create: (order) => ({
      id: `area-${Date.now()}`,
      title: { tr: "", en: "" },
      description: { tr: "", en: "" },
      display_order: order,
      visibility: "draft",
    }),
  },

  career: {
    id: "career",
    label: "Akademik Kariyer",
    statusKey: "visibility",
    titleOf: (item) => {
      const role = item.role as { tr?: string } | undefined;
      return `${item.period ?? ""} · ${role?.tr ?? ""}`.trim();
    },
    fields: [
      { kind: "text", key: "period", label: "Dönem", max: 20, help: "Örnek: 2018— veya 2001—2018" },
      { kind: "text", key: "institution", label: "Kurum", localized: true },
      { kind: "text", key: "role", label: "Görev", localized: true, max: 40 },
      { kind: "textarea", key: "description", label: "Açıklama", localized: true, rows: 3, max: 200 },
    ],
    create: (order) => ({
      id: `career-${Date.now()}`,
      period: "",
      institution: { tr: "", en: "" },
      role: { tr: "", en: "" },
      description: { tr: "", en: "" },
      display_order: order,
      visibility: "draft",
    }),
  },

  courses: {
    id: "courses",
    label: "Dersler",
    statusKey: "visibility",
    titleOf: (item) => {
      const title = item.title as { tr?: string } | undefined;
      return title?.tr || "Adsız ders";
    },
    fields: [
      { kind: "text", key: "title", label: "Ders adı", localized: true, max: 60 },
      { kind: "text", key: "level", label: "Düzey", localized: true, help: "Lisans, Yüksek Lisans, Doktora" },
      { kind: "text", key: "term", label: "Dönem", localized: true },
      { kind: "textarea", key: "description", label: "Açıklama", localized: true, rows: 3, max: 300 },
      { kind: "text", key: "materialUrl", label: "Ders belgesi bağlantısı" },
    ],
    create: (order) => ({
      id: `course-${Date.now()}`,
      title: { tr: "", en: "" },
      level: { tr: "", en: "" },
      term: { tr: "", en: "" },
      description: { tr: "", en: "" },
      materialUrl: "",
      display_order: order,
      visibility: "draft",
    }),
  },

  projects: {
    id: "projects",
    label: "Akademik Girişimler",
    statusKey: "visibility",
    titleOf: (item) => {
      const title = item.title as { tr?: string } | undefined;
      return title?.tr || "Adsız girişim";
    },
    fields: [
      { kind: "text", key: "title", label: "Girişim adı", localized: true, max: 60 },
      { kind: "textarea", key: "description", label: "Açıklama", localized: true, rows: 4, max: 300 },
      { kind: "text", key: "role", label: "Rol", localized: true, max: 40 },
      { kind: "text", key: "status", label: "Durum", localized: true, max: 30 },
      { kind: "text", key: "date", label: "Tarih", max: 20 },
      { kind: "text", key: "url", label: "Bağlantı" },
    ],
    create: (order) => ({
      id: `project-${Date.now()}`,
      title: { tr: "", en: "" },
      description: { tr: "", en: "" },
      role: { tr: "", en: "" },
      status: { tr: "", en: "" },
      date: "",
      url: "",
      display_order: order,
      visibility: "draft",
    }),
  },
};

export const collectionOrder: CollectionId[] = [
  "books",
  "publications",
  "researchAreas",
  "career",
  "courses",
  "projects",
];

/** İçerikten bir koleksiyonu okur. */
export function readCollection(
  content: SiteContent,
  id: CollectionId,
): CollectionItem[] {
  return content[id] as unknown as CollectionItem[];
}

/** İçeriğe bir koleksiyonu yazar. */
export function writeCollection(
  content: SiteContent,
  id: CollectionId,
  items: CollectionItem[],
): SiteContent {
  return { ...content, [id]: items } as SiteContent;
}
