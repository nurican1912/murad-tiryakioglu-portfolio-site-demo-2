import type { CareerItem, Course, Project, ResearchArea } from "./types";

// Verified sources used for this profile:
// - Afyon Kocatepe University Department of Economics staff page
// - İletişim Publishing author biography
// - DergiPark author profile and publication records
// - İnci Foundation speaker biography
// English copy is an editorial translation of the verified Turkish information.
export const profile = {
  name: "Doç. Dr. Murad Tiryakioğlu",
  shortName: "Murad Tiryakioğlu",
  monogram: "MT",
  title: {
    tr: "İktisadi Gelişme ve Uluslararası İktisat",
    en: "Economic Development & International Economics",
  },
  institution: {
    tr: "Afyon Kocatepe Üniversitesi · İktisat Bölümü",
    en: "Afyon Kocatepe University · Department of Economics",
  },
  focus: {
    tr: "Yerli, yeşil ve yenilikçi üretimden afet ve göç ekonomisine uzanan bir kalkınma gündemi.",
    en: "A development agenda spanning domestic, green and innovative production to the economics of disasters and migration.",
  },
  bio: {
    tr: "Murad Tiryakioğlu, 2001 yılından bu yana Afyon Kocatepe Üniversitesi İktisat Bölümü’nde görev yapmaktadır. Lisans eğitimini 2000 yılında İktisat alanında; yüksek lisans eğitimlerini İşletme ve İktisat alanlarında tamamladı. Teknoloji transferi ve teknolojik yetenek edinimine odaklanan doktora çalışmasını 2013 yılında tamamladı; 2018 yılında doçent unvanını aldı. Akademik çalışmaları yenilik ve yerli üretim ekonomisi, afet ve göç ekonomisi ile yeşil işler üzerinde yoğunlaşmaktadır.",
    en: "Murad Tiryakioğlu has been a member of Afyon Kocatepe University’s Department of Economics since 2001. He completed his undergraduate degree in Economics in 2000, followed by graduate degrees in Business Administration and Economics. His 2013 doctoral research examined technology transfer as a strategic source of technological capability acquisition, and he became an associate professor in 2018. His research focuses on innovation and domestic production, the economics of disasters and migration, and green jobs.",
  },
  portrait: "/portraits/murad-tiryakioglu.jpg",
  email: "tiryakioglum@aku.edu.tr",
  phone: "+90 (272) 218 2153",
  officeHours: { tr: "Salı 13.00–14.00", en: "Tuesday 13:00–14:00" },
  links: {
    orcid: "https://orcid.org/0000-0002-1874-0678",
    scholar: "https://scholar.google.com/citations?user=yTHPtCwAAAAJ&hl=tr",
    linkedin: "https://www.linkedin.com/in/muradtiryakioglu/",
    dergipark: "https://dergipark.org.tr/tr/pub/@murad.tiryakioglu",
    yok: "https://akademik.yok.gov.tr/AkademikArama/AkademisyenGorevOgrenimBilgileri?authorId=3B63BAB66A04DAA4&islem=direct",
    department: "https://iktisat.aku.edu.tr/akademik-kadro/",
  },
};

export const researchAreas: ResearchArea[] = [
  {
    id: "area-innovation",
    title: {
      tr: "Yenilik ve Yerli Üretim Ekonomisi",
      en: "Innovation & Domestic Production",
    },
    description: {
      tr: "Yerli üretim kapasitesi, geç sanayileşme ve yenilik odaklı kalkınma politikaları.",
      en: "Domestic productive capacity, late industrialisation and innovation-led development policy.",
    },
    display_order: 1,
    visibility: "published",
  },
  {
    id: "area-technology",
    title: {
      tr: "Teknoloji Yönetimi ve Öğrenme",
      en: "Technology Management & Learning",
    },
    description: {
      tr: "Teknoloji transferi, teknolojik yetenek edinimi ve firmaların yenilik kapasitesi.",
      en: "Technology transfer, capability acquisition and firms’ capacity to innovate.",
    },
    display_order: 2,
    visibility: "published",
  },
  {
    id: "area-disasters",
    title: {
      tr: "Afet ve Göç Ekonomisi",
      en: "Economics of Disasters & Migration",
    },
    description: {
      tr: "Afetlerin ve zorunlu göçün ekonomik, toplumsal ve kalkınmaya ilişkin sonuçları.",
      en: "The economic, social and developmental consequences of disasters and forced migration.",
    },
    display_order: 3,
    visibility: "published",
  },
  {
    id: "area-green-jobs",
    title: {
      tr: "Yeşil İşler ve Adil Geçiş",
      en: "Green Jobs & Just Transition",
    },
    description: {
      tr: "Yeşil ekonomiye geçişin kapsayıcı istihdam, üretim ve politika boyutları.",
      en: "The employment, production and policy dimensions of an inclusive transition to a green economy.",
    },
    display_order: 4,
    visibility: "published",
  },
];

export const projects: Project[] = [
  {
    id: "project-1",
    title: {
      tr: "Yerli Yeşil Yeni Platformu",
      en: "Domestic Green New Platform",
    },
    description: {
      tr: "Türkiye’nin yerli, yeşil ve yenilikçi üretim örnekleri ile kapasitesi üzerine farkındalık çalışmaları yürüten platform.",
      en: "A platform raising awareness of Türkiye’s domestic, green and innovative production practices and capacity.",
    },
    date: "Süregelen",
    role: { tr: "Kurucu ve koordinatör", en: "Founder and coordinator" },
    status: { tr: "Aktif girişim", en: "Active initiative" },
    url: "",
    display_order: 1,
    visibility: "published",
  },
  {
    id: "project-2",
    title: {
      tr: "Afet Bilinci Derneği",
      en: "Disaster Awareness Association",
    },
    description: {
      tr: "Afet bilincini güçlendirmeye yönelik araştırma, yayın ve toplumsal farkındalık çalışmaları yürüten akademik girişim.",
      en: "An academic initiative conducting research, publishing and public-awareness work to strengthen disaster awareness.",
    },
    date: "Süregelen",
    role: { tr: "Koordinatör", en: "Coordinator" },
    status: { tr: "Aktif girişim", en: "Active initiative" },
    url: "",
    display_order: 2,
    visibility: "published",
  },
];

export const courses: Course[] = [
  {
    id: "course-1",
    title: { tr: "Büyüme ve Kalkınma", en: "Growth and Development" },
    level: { tr: "Doktora", en: "Doctoral" },
    term: { tr: "2020–2021 Güz", en: "Autumn 2020–2021" },
    description: {
      tr: "Ekonomik büyüme ve kalkınma farklılıklarını teorik ve ampirik olarak; büyüme modelleri, yakınsama ve sürdürülebilir büyüme soruları üzerinden inceler.",
      en: "A theoretical and empirical study of economic growth and development through growth models, convergence and the conditions for sustainable growth.",
    },
    materialUrl:
      "https://iktisat.aku.edu.tr/wp-content/uploads/sites/63/2020/09/aku_iktisat_lisansustu_egitim_rehberi_2021.pdf",
    display_order: 1,
    visibility: "published",
  },
  {
    id: "course-2",
    title: {
      tr: "Teknoloji ve İnovasyon Yönetimi",
      en: "Technology and Innovation Management",
    },
    level: { tr: "Lisans", en: "Undergraduate" },
    term: { tr: "2025–2026 Güz", en: "Autumn 2025–2026" },
    description: {
      tr: "Teknoloji, inovasyon ve bilgi yönetimi arasındaki ilişkiye odaklanan ders.",
      en: "A course focused on the relationship between technology, innovation and information management.",
    },
    materialUrl:
      "https://tbf.baskent.edu.tr/kw/upload/220/dosyalar/2025-2026%20G%C3%9CZ%20FINAL%20SINAVI%20PROGRAMI%20%28KES%C4%B0N%20PROGRAM%29.pdf",
    display_order: 2,
    visibility: "published",
  },
];

export const career: CareerItem[] = [
  {
    id: "career-associate-professor",
    period: "2018—",
    institution: {
      tr: "Afyon Kocatepe Üniversitesi · İktisat Bölümü",
      en: "Afyon Kocatepe University · Department of Economics",
    },
    role: { tr: "Doçent", en: "Associate Professor" },
    description: {
      tr: "İktisadi Gelişme ve Uluslararası İktisat alanında araştırma ve eğitim faaliyetlerini sürdürmektedir.",
      en: "Conducts research and teaching in Economic Development and International Economics.",
    },
    display_order: 1,
    visibility: "published",
  },
  {
    id: "career-phd",
    period: "2013",
    institution: {
      tr: "Afyon Kocatepe Üniversitesi",
      en: "Afyon Kocatepe University",
    },
    role: { tr: "Doktora", en: "PhD" },
    description: {
      tr: "Teknoloji transferinin teknolojik yetenek edinimindeki stratejik rolünü ve Türkiye için politika seçeneklerini araştırdı.",
      en: "Examined technology transfer as a strategic source of capability acquisition and its policy implications for Türkiye.",
    },
    display_order: 2,
    visibility: "published",
  },
  {
    id: "career-appointments",
    period: "2001—2018",
    institution: {
      tr: "Afyon Kocatepe Üniversitesi · İktisat Bölümü",
      en: "Afyon Kocatepe University · Department of Economics",
    },
    role: { tr: "Akademik görevler", en: "Academic appointments" },
    description: {
      tr: "2001 yılında araştırma görevlisi olarak başladığı bölümde akademik çalışmalarını sürdürdü.",
      en: "Continued his academic work in the department where he began as a research assistant in 2001.",
    },
    display_order: 3,
    visibility: "published",
  },
  {
    id: "career-education",
    period: "2000—2006",
    institution: {
      tr: "Afyon Kocatepe Üniversitesi",
      en: "Afyon Kocatepe University",
    },
    role: { tr: "Lisans ve yüksek lisans", en: "Undergraduate and graduate study" },
    description: {
      tr: "İktisat lisansını 2000’de; İşletme ve İktisat yüksek lisanslarını sırasıyla 2003 ve 2006’da tamamladı.",
      en: "Completed a BA in Economics in 2000 and graduate degrees in Business Administration and Economics in 2003 and 2006.",
    },
    display_order: 4,
    visibility: "published",
  },
];
