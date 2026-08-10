import type { BlockType } from "@/lib/content/pages";

/**
 * Bir bölümün panelde hangi ekrana karşılık geldiği.
 * Kalem simgesine tıklandığında doğrudan burası açılır.
 */
export const blockTargets: Record<BlockType, { href: string; label: string }> = {
  hero: { href: "/panel/profil", label: "Açılış bölümü" },
  srHeading: { href: "/panel/metinler", label: "Sayfa başlığı" },
  researchPreview: { href: "/panel/icerik/researchAreas", label: "Araştırma alanları" },
  researchIntro: { href: "/panel/icerik/researchAreas", label: "Araştırma alanları" },
  publicationsList: { href: "/panel/icerik/publications", label: "Yayınlar" },
  selectedPublications: { href: "/panel/icerik/publications", label: "Seçili yayınlar" },
  booksPreview: { href: "/panel/icerik/books", label: "Kitaplar" },
  booksList: { href: "/panel/icerik/books", label: "Kitaplar" },
  initiativesPreview: { href: "/panel/icerik/projects", label: "Girişimler" },
  initiativesSection: { href: "/panel/icerik/projects", label: "Girişimler" },
  biography: { href: "/panel/profil", label: "Biyografi" },
  career: { href: "/panel/icerik/career", label: "Akademik kariyer" },
  courses: { href: "/panel/icerik/courses", label: "Dersler" },
  contact: { href: "/panel/profil", label: "İletişim bilgileri" },
  contactStandalone: { href: "/panel/profil", label: "İletişim bilgileri" },
};
