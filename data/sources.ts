export interface ContentSource {
  id: string;
  label: string;
  url: string;
  supports: string[];
  note?: string;
}

/**
 * Editorial provenance for the demo seed data.
 * The application never fetches these URLs at runtime.
 */
export const contentSources: ContentSource[] = [
  {
    id: "aku-staff",
    label: "Afyon Kocatepe Üniversitesi İktisat Bölümü — Akademik Kadro",
    url: "https://iktisat.aku.edu.tr/akademik-kadro/",
    supports: ["current institution", "department", "academic field", "email", "telephone"],
  },
  {
    id: "iletisim-author",
    label: "İletişim Yayınları — Murad Tiryakioğlu",
    url: "https://iletisim.com.tr/kisi/murad-tiryakioglu/15600",
    supports: ["education", "career chronology", "research interests", "selected books"],
  },
  {
    id: "dergipark-profile",
    label: "DergiPark — Murad Tiryakioğlu",
    url: "https://dergipark.org.tr/tr/pub/@murad.tiryakioglu",
    supports: ["research fields", "verified publication records", "DOI links"],
  },
  {
    id: "yok-profile",
    label: "YÖK Akademik — Murad Tiryakioğlu",
    url: "https://akademik.yok.gov.tr/AkademikArama/AkademisyenGorevOgrenimBilgileri?authorId=3B63BAB66A04DAA4&islem=direct",
    supports: ["official academic profile"],
  },
  {
    id: "aku-graduate-guide",
    label: "AKÜ İktisat Lisansüstü Eğitim Rehberi",
    url: "https://iktisat.aku.edu.tr/wp-content/uploads/sites/63/2020/09/aku_iktisat_lisansustu_egitim_rehberi_2021.pdf",
    supports: ["Growth and Development course"],
  },
  {
    id: "kitapyurdu-author",
    label: "Kitapyurdu — Murad Tiryakioğlu kitapları",
    url: "https://www.kitapyurdu.com/yazar/murad-tiryakioglu/184958.html",
    supports: ["book titles", "publishers", "publication years", "ISBN", "page counts"],
    note: "Used once during preparation; there is no runtime scraping or synchronisation.",
  },
];
