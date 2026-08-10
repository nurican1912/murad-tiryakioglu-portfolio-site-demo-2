import type { Locale } from "@/data/types";

/**
 * Sitedeki tüm arayüz metinleri. Kod içinde sabit yazılmaz — hepsi buradan gelir,
 * böylece panelden düzenlenebilir hâle gelebilirler.
 *
 * Her anahtar iki dilli. Yeni bir metin eklemek için buraya bir satır eklemek yeterli;
 * SiteTexts tipi otomatik genişler ve eksik çeviri derleme hatası verir.
 */
export const siteTexts = {
  menu: { tr: "Menü", en: "Menu" },
  skipToContent: { tr: "İçeriğe atla", en: "Skip to content" },
  close: { tr: "Menüyü kapat", en: "Close menu" },
  biography: { tr: "Özgeçmiş", en: "Biography" },
  shortBio: {
    tr: "Kalkınma ekonomisi, teknolojik yetenek edinimi, yerli üretim ve afetlerin ekonomik etkileri üzerine çalışan Murad Tiryakioğlu, araştırma ile kamusal tartışma arasında bağ kuran bir akademik üretim çizgisi izliyor.",
    en: "Working across development economics, technological capability, domestic production and the economic effects of disasters, Murad Tiryakioğlu connects academic research with public debate.",
  },
  researchTitle: { tr: "Araştırma Alanları", en: "Research Areas" },
  researchIntro: {
    tr: "Üretim, teknoloji ve dayanıklılığı kalkınma ekonomisinin ortak soruları olarak ele alan dört çalışma alanı.",
    en: "Four lines of inquiry treating production, technology and resilience as connected questions of development.",
  },
  selectedPublications: { tr: "Seçili Yayınlar", en: "Selected Publications" },
  publicationsIntro: {
    tr: "Son dönem akademik üretiminden öne çıkan üç çalışma.",
    en: "Three highlighted works from his recent academic output.",
  },
  viewAllPublications: { tr: "Tüm yayınları gör", en: "View all publications" },
  books: { tr: "Kitaplar", en: "Books" },
  booksIntro: {
    tr: "Kalkınma, teknoloji, üretim ve afetler üzerine uzun soluklu çalışmalar.",
    en: "Long-form work on development, technology, production and disasters.",
  },
  viewAllBooks: { tr: "Tüm kitapları gör", en: "View all books" },
  initiatives: { tr: "Akademik Girişimler", en: "Academic Initiatives" },
  initiativesIntro: {
    tr: "Araştırmayı farkındalık, yayın ve politika tartışmalarıyla buluşturan çalışmalar.",
    en: "Work connecting research with awareness, publishing and policy debate.",
  },
  viewInitiatives: { tr: "Tüm girişimleri gör", en: "View all initiatives" },
  contact: { tr: "İletişim", en: "Contact" },
  contactIntro: {
    tr: "Akademik iletişim ve kurumsal bilgiler.",
    en: "Academic and institutional contact details.",
  },
  aboutTitle: { tr: "Hakkında", en: "About" },
  aboutIntro: {
    tr: "Akademik geçmiş, araştırma yönelimi ve eğitim deneyimi.",
    en: "Academic background, research direction and teaching experience.",
  },
  biographyTitle: { tr: "Akademik Biyografi", en: "Academic Biography" },
  careerTitle: { tr: "Akademik Kariyer", en: "Academic Career" },
  researchPageTitle: { tr: "Araştırmalar", en: "Research" },
  researchPageIntro: {
    tr: "Araştırma alanları ile seçili akademik yayınların düzenli ve filtrelenebilir görünümü.",
    en: "A structured, filterable view of research areas and selected academic publications.",
  },
  allPublications: { tr: "Yayınlar", en: "Publications" },
  noPublication: {
    tr: "Bu kategoride henüz bir yayın bulunmuyor.",
    en: "No publication is available in this category yet.",
  },
  all: { tr: "Tümü", en: "All" },
  featured: { tr: "Öne Çıkan", en: "Featured" },
  openPublication: { tr: "Yayını aç", en: "Open publication" },
  booksPageTitle: { tr: "Kitaplar", en: "Books" },
  booksPageIntro: {
    tr: "Murad Tiryakioğlu’nun yazarı, editörü veya derleyeni olduğu seçili kitaplar.",
    en: "Selected books authored, edited or compiled by Murad Tiryakioğlu.",
  },
  featuredBook: { tr: "Öne Çıkan Kitap", en: "Featured Book" },
  allBooks: { tr: "Tüm Kitaplar", en: "All Books" },
  purchase: { tr: "Satın alma seçenekleri", en: "Purchase options" },
  initiativesPageTitle: { tr: "Akademik Girişimler", en: "Academic Initiatives" },
  initiativesPageIntro: {
    tr: "Akademik bilgiyi ortak üretim, farkındalık ve politika tartışmasına taşıyan girişimler.",
    en: "Initiatives carrying academic knowledge into collective production, awareness and policy debate.",
  },
  role: { tr: "Rol", en: "Role" },
  status: { tr: "Durum", en: "Status" },
  visit: { tr: "İlgili bağlantıyı aç", en: "Open related link" },
  teachingTitle: { tr: "Dersler", en: "Teaching" },
  teachingIntro: {
    tr: "Büyüme, kalkınma, teknoloji ve inovasyon ekseninde eğitim çalışmaları.",
    en: "Teaching across growth, development, technology and innovation.",
  },
  educationApproach: { tr: "Eğitim Yaklaşımı", en: "Teaching Approach" },
  educationText: {
    tr: "Dersler, iktisadi kuramı güncel teknoloji, üretim ve kalkınma tartışmalarıyla birlikte okumaya odaklanır. Buradaki kayıtlar erişilebilen resmî ders belgelerine dayanan seçili örneklerdir.",
    en: "The courses connect economic theory with current debates on technology, production and development. The records shown here are selected examples based on available official course documents.",
  },
  material: { tr: "Ders belgesini aç", en: "Open course document" },
  contactPageTitle: { tr: "İletişim", en: "Contact" },
  contactPageIntro: {
    tr: "Akademik iş birlikleri ve kurumsal iletişim için.",
    en: "For academic collaboration and institutional contact.",
  },
  email: { tr: "E-posta", en: "Email" },
  phone: { tr: "Telefon", en: "Phone" },
  officeHours: { tr: "Görüşme saati", en: "Office hour" },
  institution: { tr: "Kurum", en: "Institution" },
  name: { tr: "Ad soyad", en: "Full name" },
  subject: { tr: "Konu", en: "Subject" },
  message: { tr: "Mesaj", en: "Message" },
  send: { tr: "Mesajı gönder", en: "Send message" },
  formSuccess: {
    tr: "Teşekkürler. Bu form demo amaçlıdır; mesaj gönderilmedi. İletişim için e-posta bağlantısını kullanabilirsiniz.",
    en: "Thank you. This is a demonstration form and no message was sent. Please use the email link to get in touch.",
  },
  adminManage: { tr: "Siteyi Yönet", en: "Manage Site" },
  adminNewBook: { tr: "Yeni Kitap", en: "New Book" },
  adminExit: { tr: "Çıkış", en: "Exit" },
  portfolioPreview: {
    tr: "Akademik portfolyo",
    en: "Academic portfolio",
  },
  publisher: { tr: "Yayınevi", en: "Publisher" },
  field: { tr: "Alan", en: "Field" },
  pages: { tr: "sayfa", en: "pages" },
  bookCover: { tr: "kitap kapağı", en: "book cover" },
  portraitAlt: {
    tr: "Murad Tiryakioğlu portresi",
    en: "Portrait of Murad Tiryakioğlu",
  },
} as const;

export type TextKey = keyof typeof siteTexts;

/** İki dilli metin sözlüğü — depoda bu biçimde saklanır, panelden düzenlenir. */
export type SiteTexts = Record<TextKey, { tr: string; en: string }>;

/** Bir dil için düzleştirilmiş metin sözlüğü. */
export type Texts = Record<TextKey, string>;

/**
 * İstenen dili çözer. İngilizce karşılık boşsa Türkçeye düşer — panelde o kayda
 * "çeviri eksik" rozeti düşeceği için sessiz kalmaz, ama sayfa da yarım görünmez.
 */
export function resolveTexts(texts: SiteTexts, locale: Locale): Texts {
  const result = {} as Record<string, string>;
  for (const [key, value] of Object.entries(texts)) {
    result[key] = value[locale]?.trim() ? value[locale] : value.tr;
  }
  return result as Texts;
}

/** Panelde eksik çevirileri listelemek için. */
export function missingTranslations(texts: SiteTexts): TextKey[] {
  return (Object.keys(texts) as TextKey[]).filter(
    (key) => !texts[key].en?.trim() || !texts[key].tr?.trim(),
  );
}
