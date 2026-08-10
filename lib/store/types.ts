import type { PageDefinition } from "@/lib/content/pages";
import type { SiteTexts } from "@/lib/content/texts";
import type {
  Book,
  CareerItem,
  Course,
  Project,
  Publication,
  ResearchArea,
} from "@/data/types";

/** Panelden düzenlenebilen profil bilgileri. */
export interface Profile {
  name: string;
  shortName: string;
  monogram: string;
  title: { tr: string; en: string };
  institution: { tr: string; en: string };
  focus: { tr: string; en: string };
  bio: { tr: string; en: string };
  portrait: string;
  email: string;
  phone: string;
  officeHours: { tr: string; en: string };
  links: {
    orcid: string;
    scholar: string;
    linkedin: string;
    dergipark: string;
    yok: string;
    department: string;
  };
}

/** Panelden seçilebilen görünüm ayarları. Serbest değer yok, yalnızca seçenek kimliği. */
export interface Appearance {
  accent: string;
}

/**
 * Sitenin tüm içeriği tek bir belge.
 *
 * Neden tek belge: toplam içerik birkaç yüz kilobayt ve her zaman bütün olarak
 * okunuyor. Ayrı tablolara bölmek burada hiçbir şey kazandırmaz, buna karşılık
 * her yeni içerik türü için şema değişikliği gerektirirdi. Tek belge sayesinde
 * yeni bir alan eklemek yalnızca tip değişikliği.
 */
export interface SiteContent {
  version: number;
  profile: Profile;
  texts: SiteTexts;
  researchAreas: ResearchArea[];
  career: CareerItem[];
  courses: Course[];
  projects: Project[];
  books: Book[];
  publications: Publication[];
  pages: PageDefinition[];
  appearance: Appearance;
  /** Silinen kayıtlar 30 gün burada bekler, panelden geri alınabilir. */
  archive: ArchiveEntry[];
}

export interface ArchiveEntry {
  id: string;
  kind: "book" | "publication" | "course" | "project" | "researchArea" | "career";
  deletedAt: string;
  payload: unknown;
}

/**
 * İçerik deposu arayüzü.
 *
 * Uygulamanın geri kalanı yalnızca bu arayüzü tanır. Postgres'e geçmek, dosyaya
 * dönmek ya da başka bir servise taşınmak tek bir dosyayı değiştirmek demek.
 */
export interface ContentStore {
  /** Depo türünü tanıtır — panelde durum göstermek için. */
  readonly label: string;
  /** Yazma desteği var mı? (Vercel'de dosya sistemi salt okunurdur.) */
  readonly writable: boolean;
  read(): Promise<SiteContent>;
  write(content: SiteContent): Promise<void>;
}
