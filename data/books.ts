import type { Book } from "./types";

// One-time bibliographic reference: Kitapyurdu author listing and product pages.
// Covers are user-provided local reference images; no remote hotlinking is used.
export const seedBooks: Book[] = [
  {
    id: "book-1",
    slug: "devletle-kalkinma",
    title_tr: "Devletle Kalkınma",
    title_en: "Development with the State",
    subtitle_tr: "Fikret Şenses’e Armağan",
    subtitle_en: "Essays in Honour of Fikret Şenses",
    description_tr:
      "Devletin iktisadi kalkınmadaki değişen fakat önemini yitirmeyen rolünü Türkiye ve farklı ülke deneyimleri üzerinden ele alan çok yazarlı bir derleme.",
    description_en:
      "A multi-author volume examining the state’s evolving yet persistent role in economic development through Türkiye and comparative country experiences.",
    cover: "/covers/devletle-kalkinma.jpg",
    contributors: ["Murad Tiryakioğlu"],
    academic_role: "compiler",
    publisher: "İletişim Yayınları",
    publication_year: 2020,
    isbn: "9789750529948",
    page_count: 415,
    categories: ["Kalkınma Ekonomisi", "Politik Ekonomi"],
    purchase_links: [
      {
        label: { tr: "Kitapyurdu", en: "Kitapyurdu" },
        url: "https://www.kitapyurdu.com/kitap/devletle-kalkinma-fikret-sensese-armagan/560637.html",
      },
      {
        label: { tr: "Yayınevi", en: "Publisher" },
        url: "https://iletisim.com.tr/",
      },
    ],
    featured: true,
    display_order: 1,
    status: "published",
  },
  {
    id: "book-2",
    slug: "afetlerle-kalkinma",
    title_tr: "Afetlerle Kalkınma",
    title_en: "Development amid Disasters",
    subtitle_tr: "Tecrübeler, Politikalar ve Beklentiler",
    subtitle_en: "Experiences, Policies and Expectations",
    description_tr:
      "Afetleri kalkınma politikalarının çevresel bir başlığı değil, merkezî bir tasarım meselesi olarak tartışan disiplinlerarası çalışma.",
    description_en:
      "An interdisciplinary volume that treats disasters not as a peripheral concern, but as a central question in development policy design.",
    cover: "/covers/afetlerle-kalkinma.jpg",
    contributors: ["Murad Tiryakioğlu"],
    academic_role: "editor",
    publisher: "Efil Yayınevi",
    publication_year: 2016,
    isbn: "9786054160686",
    page_count: 412,
    categories: ["Afet Çalışmaları", "Kalkınma"],
    purchase_links: [
      {
        label: { tr: "Kitapyurdu", en: "Kitapyurdu" },
        url: "https://www.kitapyurdu.com/kitap/afetlerle-kalkinma-tecrubeler-politikalar-ve-beklentiler/394992.html",
      },
      { label: { tr: "Yayınevi", en: "Publisher" }, url: "https://www.efilyayinevi.com/" },
    ],
    featured: true,
    display_order: 2,
    status: "published",
  },
  {
    id: "book-3",
    slug: "afetlerle-yoksullasma",
    title_tr: "Afetlerle Yoksullaşma",
    title_en: "Impoverishment through Disasters",
    subtitle_tr: "Salgınlar, Göçler ve Eşitsizlikler",
    subtitle_en: "Pandemics, Migration and Inequalities",
    description_tr:
      "Salgın, iklim krizi, göç ve eşitsizlikleri yoksullaşma süreçleriyle birlikte okuyan, 24 yazarın katkısıyla hazırlanmış çok disiplinli bir çalışma.",
    description_en:
      "A multidisciplinary collection connecting pandemics, climate crisis, migration and inequalities to processes of impoverishment.",
    cover: "/covers/afetlerle-yoksullasma.jpg",
    contributors: ["Murad Tiryakioğlu", "24 contributing authors"],
    academic_role: "compiler",
    publisher: "İstanbul Bilgi Üniversitesi Yayınları",
    publication_year: 2021,
    isbn: "9786053995760",
    page_count: 379,
    categories: ["Afet Çalışmaları", "Eşitsizlik"],
    purchase_links: [
      {
        label: { tr: "Kitapyurdu", en: "Kitapyurdu" },
        url: "https://www.kitapyurdu.com/kitap/afetlerle-yoksullasma-salginlar-gocler-ve-esitsizlikler/591956.html",
      },
      {
        label: { tr: "Yayınevi", en: "Publisher" },
        url: "https://bilgiyay.com/",
      },
    ],
    featured: false,
    display_order: 3,
    status: "published",
  },
  {
    id: "book-4",
    slug: "teknolojik-yetenek-transferi",
    title_tr: "Teknolojik Yetenek Transferi",
    title_en: "Technological Capability Transfer",
    subtitle_tr: "Türkiye İçin Alternatif Bir Politika Arayışı",
    subtitle_en: "In Search of an Alternative Policy for Türkiye",
    description_tr:
      "Teknoloji transferini öğrenme, özümseme ve ulusal teknolojik çaba ekseninde inceleyen; geç kalkınma deneyimlerinden politika dersleri çıkaran çalışma.",
    description_en:
      "A study of technology transfer through learning, absorption and national effort, drawing policy lessons from late-industrialisation experiences.",
    cover: "/covers/teknolojik-yetenek-transferi.jpg",
    contributors: ["Murad Tiryakioğlu"],
    academic_role: "author",
    publisher: "Orion Kitabevi",
    publication_year: 2015,
    isbn: "9786055145644",
    page_count: 240,
    categories: ["Teknoloji Politikası", "Sanayileşme"],
    purchase_links: [
      {
        label: { tr: "Kitapyurdu", en: "Kitapyurdu" },
        url: "https://www.kitapyurdu.com/kitap/teknolojik-yetenek-transferi-turkiye-icin-alternatif-bir-politika-arayisi/383024.html",
      },
    ],
    featured: false,
    display_order: 4,
    status: "published",
  },
  {
    id: "book-5",
    slug: "turkiyenin-yerli-uretimi",
    title_tr: "Türkiye’nin Yerli Üretimi ve Politik Ekonomisi",
    title_en: "Türkiye’s Domestic Production and Political Economy",
    subtitle_tr: "Sanayileşme, teknoloji ve üretim politikaları",
    subtitle_en: "Industrialisation, technology and production policies",
    description_tr:
      "Yerli, yeşil ve yenilikçi üretimi; sanayileşme, teknolojik gelişme ve devletin rolü bağlamında çok sayıda uzmanın katkısıyla tartışan kapsamlı bir derleme.",
    description_en:
      "A wide-ranging collection discussing domestic, green and innovative production through industrialisation, technological change and the role of the state.",
    cover: "/covers/yerli-uretim-politik-ekonomi.jpg",
    contributors: ["Murad Tiryakioğlu", "Cem Tüzün"],
    academic_role: "compiler",
    publisher: "İstanbul Bilgi Üniversitesi Yayınları",
    publication_year: 2021,
    isbn: "9786053995616",
    page_count: 598,
    categories: ["Politik Ekonomi", "Sanayi Politikası"],
    purchase_links: [
      {
        label: { tr: "Kitapyurdu", en: "Kitapyurdu" },
        url: "https://www.kitapyurdu.com/kitap/turkiyenin-yerli-uretimi-ve-politik-ekonomisi/576801.html",
      },
      {
        label: { tr: "Yayınevi", en: "Publisher" },
        url: "https://bilgiyay.com/",
      },
    ],
    featured: false,
    display_order: 5,
    status: "published",
  },
];
