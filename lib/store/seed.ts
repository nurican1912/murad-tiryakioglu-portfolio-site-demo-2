// Başlangıç içeriği: mevcut veri dosyalarından derlenir.
// Depo boşsa bu içerik yazılır; panelden "başlangıç verisine dön" de bunu kullanır.
import { seedBooks } from "@/data/books";
import { career, courses, profile, projects, researchAreas } from "@/data/profile";
import { seedPublications } from "@/data/publications";
import { pageDefinitions } from "@/lib/content/pages";
import { siteTexts } from "@/lib/content/texts";
import type { SiteContent } from "@/lib/store/types";

export const CONTENT_VERSION = 1;

export function createSeedContent(): SiteContent {
  return structuredClone({
    version: CONTENT_VERSION,
    profile,
    texts: siteTexts,
    researchAreas,
    career,
    courses,
    projects,
    books: seedBooks,
    publications: seedPublications,
    pages: pageDefinitions,
    appearance: { accent: "rust" },
    archive: [],
  }) as SiteContent;
}
