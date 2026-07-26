"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  FileText,
  Fingerprint,
  GraduationCap,
  Landmark,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useDemoData } from "@/components/demo-data-provider";
import { career, courses, profile, projects, researchAreas } from "@/data/profile";
import {
  academicRoleLabels,
  navigationPages,
  pageLabels,
  publicationTypeLabels,
  routeFor,
  type PublicPage,
} from "@/data/site-v2";
import type { Book, Locale, Publication, PublicationType } from "@/data/types";

const copy = {
  tr: {
    menu: "Menü",
    close: "Menüyü kapat",
    biography: "Özgeçmiş",
    shortBio:
      "Kalkınma ekonomisi, teknolojik yetenek edinimi, yerli üretim ve afetlerin ekonomik etkileri üzerine çalışan Murad Tiryakioğlu, araştırma ile kamusal tartışma arasında bağ kuran bir akademik üretim çizgisi izliyor.",
    researchTitle: "Araştırma Alanları",
    researchIntro:
      "Üretim, teknoloji ve dayanıklılığı kalkınma ekonomisinin ortak soruları olarak ele alan dört çalışma alanı.",
    selectedPublications: "Seçili Yayınlar",
    publicationsIntro: "Son dönem akademik üretiminden öne çıkan üç çalışma.",
    viewAllPublications: "Tüm yayınları gör",
    books: "Kitaplar",
    booksIntro: "Kalkınma, teknoloji, üretim ve afetler üzerine uzun soluklu çalışmalar.",
    viewAllBooks: "Tüm kitapları gör",
    initiatives: "Akademik Girişimler",
    initiativesIntro:
      "Araştırmayı farkındalık, yayın ve politika tartışmalarıyla buluşturan çalışmalar.",
    viewInitiatives: "Tüm girişimleri gör",
    contact: "İletişim",
    contactIntro: "Akademik iletişim ve kurumsal bilgiler.",
    aboutTitle: "Hakkında",
    aboutIntro: "Akademik geçmiş, araştırma yönelimi ve eğitim deneyimi.",
    biographyTitle: "Akademik Biyografi",
    careerTitle: "Akademik Kariyer",
    researchPageTitle: "Araştırmalar",
    researchPageIntro:
      "Araştırma alanları ile seçili akademik yayınların düzenli ve filtrelenebilir görünümü.",
    allPublications: "Yayınlar",
    noPublication: "Bu kategoride henüz bir yayın bulunmuyor.",
    all: "Tümü",
    featured: "Öne Çıkan",
    openPublication: "Yayını aç",
    booksPageTitle: "Kitaplar",
    booksPageIntro:
      "Murad Tiryakioğlu’nun yazarı, editörü veya derleyeni olduğu seçili kitaplar.",
    featuredBook: "Öne Çıkan Kitap",
    allBooks: "Tüm Kitaplar",
    purchase: "Satın alma seçenekleri",
    initiativesPageTitle: "Akademik Girişimler",
    initiativesPageIntro:
      "Akademik bilgiyi ortak üretim, farkındalık ve politika tartışmasına taşıyan girişimler.",
    role: "Rol",
    status: "Durum",
    visit: "İlgili bağlantıyı aç",
    teachingTitle: "Dersler",
    teachingIntro: "Büyüme, kalkınma, teknoloji ve inovasyon ekseninde eğitim çalışmaları.",
    educationApproach: "Eğitim Yaklaşımı",
    educationText:
      "Dersler, iktisadi kuramı güncel teknoloji, üretim ve kalkınma tartışmalarıyla birlikte okumaya odaklanır. Buradaki kayıtlar erişilebilen resmî ders belgelerine dayanan seçili örneklerdir.",
    material: "Ders belgesini aç",
    contactPageTitle: "İletişim",
    contactPageIntro: "Akademik iş birlikleri ve kurumsal iletişim için.",
    email: "E-posta",
    phone: "Telefon",
    officeHours: "Görüşme saati",
    institution: "Kurum",
    name: "Ad soyad",
    subject: "Konu",
    message: "Mesaj",
    send: "Mesajı gönder",
    formSuccess:
      "Teşekkürler. Bu form demo amaçlıdır; mesaj gönderilmedi. İletişim için e-posta bağlantısını kullanabilirsiniz.",
    adminManage: "Siteyi Yönet",
    adminNewBook: "Yeni Kitap",
    adminExit: "Çıkış",
    portfolioPreview: "Akademik portfolyo · Plan 2",
  },
  en: {
    menu: "Menu",
    close: "Close menu",
    biography: "Biography",
    shortBio:
      "Working across development economics, technological capability, domestic production and the economic effects of disasters, Murad Tiryakioğlu connects academic research with public debate.",
    researchTitle: "Research Areas",
    researchIntro:
      "Four lines of inquiry treating production, technology and resilience as connected questions of development.",
    selectedPublications: "Selected Publications",
    publicationsIntro: "Three highlighted works from his recent academic output.",
    viewAllPublications: "View all publications",
    books: "Books",
    booksIntro: "Long-form work on development, technology, production and disasters.",
    viewAllBooks: "View all books",
    initiatives: "Academic Initiatives",
    initiativesIntro:
      "Work connecting research with awareness, publishing and policy debate.",
    viewInitiatives: "View all initiatives",
    contact: "Contact",
    contactIntro: "Academic and institutional contact details.",
    aboutTitle: "About",
    aboutIntro: "Academic background, research direction and teaching experience.",
    biographyTitle: "Academic Biography",
    careerTitle: "Academic Career",
    researchPageTitle: "Research",
    researchPageIntro:
      "A structured, filterable view of research areas and selected academic publications.",
    allPublications: "Publications",
    noPublication: "No publication is available in this category yet.",
    all: "All",
    featured: "Featured",
    openPublication: "Open publication",
    booksPageTitle: "Books",
    booksPageIntro:
      "Selected books authored, edited or compiled by Murad Tiryakioğlu.",
    featuredBook: "Featured Book",
    allBooks: "All Books",
    purchase: "Purchase options",
    initiativesPageTitle: "Academic Initiatives",
    initiativesPageIntro:
      "Initiatives carrying academic knowledge into collective production, awareness and policy debate.",
    role: "Role",
    status: "Status",
    visit: "Open related link",
    teachingTitle: "Teaching",
    teachingIntro: "Teaching across growth, development, technology and innovation.",
    educationApproach: "Teaching Approach",
    educationText:
      "The courses connect economic theory with current debates on technology, production and development. The records shown here are selected examples based on available official course documents.",
    material: "Open course document",
    contactPageTitle: "Contact",
    contactPageIntro: "For academic collaboration and institutional contact.",
    email: "Email",
    phone: "Phone",
    officeHours: "Office hour",
    institution: "Institution",
    name: "Full name",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    formSuccess:
      "Thank you. This is a demonstration form and no message was sent. Please use the email link to get in touch.",
    adminManage: "Manage Site",
    adminNewBook: "New Book",
    adminExit: "Exit",
    portfolioPreview: "Academic portfolio · Plan 2",
  },
} as const;

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function languageRoute(locale: Locale, page: PublicPage) {
  return routeFor(locale === "tr" ? "en" : "tr", page);
}

function Header({ locale, page }: { locale: Locale; page: PublicPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled || open || page === "contact"
          ? "border-b border-ink/10 bg-paper/95 shadow-[0_8px_30px_rgba(20,32,38,.05)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex min-h-[78px] items-center justify-between gap-5">
        <Link href={routeFor(locale, "home")} className="flex items-center gap-3">
          <span className="grid size-11 place-items-center border border-ink/60 font-display text-xl">
            MT
          </span>
          <span className="hidden text-[11px] font-bold uppercase leading-[1.25] tracking-[0.14em] sm:block">
            Murad
            <br />
            Tiryakioğlu
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {navigationPages.map((item) => (
            <Link
              key={item}
              href={routeFor(locale, item)}
              aria-current={page === item ? "page" : undefined}
              className={`border-b py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                page === item
                  ? "border-rust text-rust"
                  : "border-transparent text-ink/62 hover:border-ink/30 hover:text-ink"
              }`}
            >
              {pageLabels[item][locale]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[11px] font-bold">
            <Link
              href={locale === "tr" ? routeFor("tr", page) : languageRoute(locale, page)}
              className={locale === "tr" ? "text-ink" : "text-ink/35"}
            >
              TR
            </Link>
            <span className="h-4 w-px bg-ink/20" />
            <Link
              href={locale === "en" ? routeFor("en", page) : languageRoute(locale, page)}
              className={locale === "en" ? "text-ink" : "text-ink/35"}
            >
              EN
            </Link>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center border border-ink/20 xl:hidden"
            aria-label={open ? t.close : t.menu}
            aria-controls="v2-mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="v2-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-ink/10 bg-paper xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="container-editorial grid py-4 sm:grid-cols-2">
              {navigationPages.map((item, index) => (
                <Link
                  key={item}
                  href={routeFor(locale, item)}
                  className="flex min-h-14 items-center justify-between border-b border-ink/10 text-sm font-bold"
                >
                  {pageLabels[item][locale]}
                  <span className="font-display text-ink/30">0{index + 1}</span>
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function AdminBar({ locale }: { locale: Locale }) {
  const { adminView, setAdminView } = useDemoData();
  if (!adminView) return null;
  const t = copy[locale];
  return (
    <motion.aside
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl items-center justify-end gap-1 bg-ink p-2 text-white shadow-2xl sm:bottom-auto sm:top-2"
      aria-label="Demo administrator"
    >
      <Link href="/panel-preview" className="px-3 py-2 text-xs font-bold hover:bg-white/10">
        {t.adminManage}
      </Link>
      <Link
        href="/panel-preview?new=book"
        className="bg-rust px-3 py-2 text-xs font-bold"
      >
        {t.adminNewBook}
      </Link>
      <button
        type="button"
        onClick={() => setAdminView(false)}
        className="px-3 py-2 text-xs font-bold hover:bg-white/10"
      >
        {t.adminExit}
      </button>
    </motion.aside>
  );
}

function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-ink/15 py-10">
      <div className="container-editorial flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl">Murad Tiryakioğlu</p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/45">
            {copy[locale].portfolioPreview}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-ink/55">
          <Link href={routeFor(locale, "home")}>{pageLabels.home[locale]}</Link>
          <Link href="/panel-preview">Panel preview</Link>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}

function PageFrame({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PublicPage;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <AdminBar locale={locale} />
      <Header locale={locale} page={page} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}

function SectionHeading({
  title,
  intro,
  number,
  level = "h2",
}: {
  title: string;
  intro?: string;
  number?: string;
  level?: "h1" | "h2";
}) {
  const Heading = level;
  return (
    <Reveal className="grid gap-6 border-b border-ink/15 pb-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
      <div>
        {number && (
          <p className="mb-4 font-display text-2xl text-rust" aria-hidden="true">
            {number}
          </p>
        )}
        <Heading className="font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
          {title}
        </Heading>
      </div>
      {intro && <p className="max-w-xl text-base leading-8 text-ink/60 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

const academicProfiles = [
  { key: "orcid", label: "ORCID", icon: Fingerprint },
  { key: "scholar", label: "Google Scholar", icon: GraduationCap },
  { key: "dergipark", label: "DergiPark", icon: BookOpenText },
  { key: "yok", label: "YÖK Akademik", icon: Landmark },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
] as const;

function AcademicProfileButtons() {
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
      {academicProfiles.map(({ key, label, icon: Icon }) => (
        <a
          key={key}
          href={profile.links[key]}
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-14 items-center gap-3 border border-ink/20 bg-paper-light/45 px-3 text-xs font-bold transition-all last:col-span-2 last:justify-center hover:-translate-y-0.5 hover:border-rust hover:bg-rust hover:text-white lg:last:col-span-1 lg:last:justify-start"
        >
          <Icon size={18} />
          <span>{label}</span>
          <ExternalLink size={12} className="ml-auto opacity-45 group-hover:opacity-100" />
        </a>
      ))}
    </div>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="relative min-h-screen border-b border-ink/15 pb-16 pt-28 sm:pt-36">
      <div className="pointer-events-none absolute -right-44 top-16 size-[34rem] rounded-full border border-rust/15" />
      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="col-span-12 border-b border-ink/15 pb-4 lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-rust">
              {profile.title[locale]}
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85 }}
            className="relative col-span-10 col-start-3 h-[300px] overflow-hidden bg-sand sm:col-span-6 sm:col-start-7 sm:h-[430px] lg:absolute lg:right-0 lg:top-14 lg:h-[620px] lg:w-[36%]"
          >
            <Image
              src={profile.portrait}
              alt={locale === "tr" ? "Murad Tiryakioğlu portresi" : "Portrait of Murad Tiryakioğlu"}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 36vw"
              className="object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 right-5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
              {profile.institution[locale]}
            </span>
          </motion.div>

          <Reveal className="col-span-12 mt-2 lg:col-span-9 lg:mt-10">
            <h1 className="font-display text-[clamp(4.5rem,10vw,9.5rem)] font-medium leading-[0.76] tracking-[-0.055em]">
              <span className="block">Murad</span>
              <span className="block lg:ml-[8%]">Tiryakioğlu</span>
            </h1>
          </Reveal>

          <Reveal
            className="col-span-12 mt-3 sm:col-span-8 lg:col-span-6 lg:col-start-2 lg:mt-8"
            delay={0.12}
          >
            <p className="font-display text-3xl leading-[1.08] sm:text-4xl">
              {profile.focus[locale]}
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-ink/64 sm:text-base sm:leading-8">
              {t.shortBio}
            </p>
            <Link
              href={routeFor(locale, "about")}
              className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-ink text-xs font-bold uppercase tracking-[0.09em]"
            >
              {t.biography}
              <FileText size={15} />
            </Link>
          </Reveal>

          <Reveal className="col-span-12 mt-5 lg:col-span-8" delay={0.2}>
            <AcademicProfileButtons />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ResearchPreview({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="section-space">
      <div className="container-editorial">
        <SectionHeading title={t.researchTitle} intro={t.researchIntro} number="01" />
        <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {researchAreas.map((area, index) => (
            <Reveal
              key={area.title.tr}
              className="group grid gap-4 py-7 sm:grid-cols-[72px_1fr_1fr] sm:items-start"
            >
              <span className="font-display text-3xl text-rust">0{index + 1}</span>
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                {area.title[locale]}
              </h3>
              <p className="text-sm leading-7 text-ink/58">{area.description[locale]}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <TextCta href={routeFor(locale, "research")}>
            {pageLabels.research[locale]}
          </TextCta>
        </div>
      </div>
    </section>
  );
}

function PublicationRow({
  publication,
  locale,
}: {
  publication: Publication;
  locale: Locale;
}) {
  const t = copy[locale];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="group relative grid gap-5 border-b border-ink/15 py-8 sm:grid-cols-[100px_1fr_42px] sm:items-start"
    >
      <div>
        <p className="font-display text-4xl text-rust">{publication.year}</p>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.13em] text-ink/45">
          {publicationTypeLabels[locale][publication.type]}
        </p>
      </div>
      <div>
        {publication.featured && (
          <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.13em] text-rust">
            {t.featured}
          </span>
        )}
        <h3 className="max-w-4xl font-display text-3xl leading-tight sm:text-4xl">
          {locale === "tr" ? publication.title_tr : publication.title_en}
        </h3>
        <p className="mt-3 text-xs font-semibold text-ink/48">
          {publication.authors.join(" · ")}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/60">
          {locale === "tr" ? publication.abstract_tr : publication.abstract_en}
        </p>
        <p className="mt-3 text-xs font-bold text-ink/42">
          {locale === "tr" ? publication.venue_tr : publication.venue_en}
        </p>
      </div>
      <a
        href={publication.url}
        target="_blank"
        rel="noreferrer"
        aria-label={t.openPublication}
        className="absolute right-0 top-8 grid size-11 place-items-center border border-ink/20 transition-all group-hover:border-rust group-hover:bg-rust group-hover:text-white sm:static"
      >
        <ArrowRight size={17} />
      </a>
    </motion.article>
  );
}

function SelectedPublications({ locale }: { locale: Locale }) {
  const { publications } = useDemoData();
  const t = copy[locale];
  const selected = publications
    .filter((item) => item.status === "published")
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year)
    .slice(0, 3);
  return (
    <section className="section-space border-y border-ink/15 bg-paper-light/45">
      <div className="container-editorial">
        <SectionHeading
          title={t.selectedPublications}
          intro={t.publicationsIntro}
          number="02"
        />
        <div className="mt-6 border-t border-ink/15">
          {selected.map((publication) => (
            <PublicationRow key={publication.id} publication={publication} locale={locale} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <PrimaryCta href={routeFor(locale, "research")}>
            {t.viewAllPublications}
          </PrimaryCta>
        </div>
      </div>
    </section>
  );
}

function PurchaseMenu({ book, locale }: { book: Book; locale: Locale }) {
  return (
    <details className="group relative inline-block">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-4 bg-ink px-5 text-xs font-bold uppercase tracking-[0.08em] text-white marker:hidden">
        {copy[locale].purchase}
        <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute left-0 top-[calc(100%+.5rem)] z-20 min-w-full border border-ink/15 bg-paper-light p-2 shadow-xl">
        {book.purchase_links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-between gap-6 whitespace-nowrap px-3 text-xs font-semibold hover:bg-ink hover:text-white"
          >
            {link.label[locale]}
            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </details>
  );
}

function FeaturedBook({
  book,
  locale,
  showLabel = true,
}: {
  book: Book;
  locale: Locale;
  showLabel?: boolean;
}) {
  const title = locale === "tr" ? book.title_tr : book.title_en;
  const subtitle = locale === "tr" ? book.subtitle_tr : book.subtitle_en;
  const description = locale === "tr" ? book.description_tr : book.description_en;
  return (
    <article className="grid items-center gap-12 py-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20 lg:py-24">
      <Reveal className="mx-auto w-full max-w-[430px]">
        <motion.div
          whileHover={{ y: -7, rotate: -0.3 }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          className="relative aspect-[2/3] shadow-book"
        >
          <Image
            src={book.cover}
            alt={`${title} — ${locale === "tr" ? "kitap kapağı" : "book cover"}`}
            fill
            sizes="(max-width: 1024px) 80vw, 35vw"
            className="bg-white object-contain"
          />
        </motion.div>
      </Reveal>
      <Reveal delay={0.1}>
        {showLabel && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-rust">
            {copy[locale].featuredBook}
          </p>
        )}
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.13em] text-ink/45">
          {academicRoleLabels[locale][book.academic_role]} · {book.publication_year}
        </p>
        <h3 className="mt-5 max-w-3xl font-display text-[clamp(3.7rem,7vw,7rem)] leading-[0.86] tracking-[-0.04em]">
          {title}
        </h3>
        <p className="mt-6 font-display text-2xl italic text-ink/55 sm:text-3xl">
          {subtitle}
        </p>
        <p className="mt-8 max-w-2xl text-sm leading-8 text-ink/60 sm:text-base">
          {description}
        </p>
        <dl className="mt-8 grid gap-4 border-y border-ink/15 py-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/38">
              {locale === "tr" ? "Yayınevi" : "Publisher"}
            </dt>
            <dd className="mt-2 font-semibold">{book.publisher}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/38">
              ISBN
            </dt>
            <dd className="mt-2 font-semibold">{book.isbn}</dd>
          </div>
        </dl>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <PurchaseMenu book={book} locale={locale} />
          <span className="text-xs text-ink/45">
            {book.page_count} {locale === "tr" ? "sayfa" : "pages"}
          </span>
        </div>
      </Reveal>
    </article>
  );
}

function BooksPreview({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  const t = copy[locale];
  const published = books
    .filter((book) => book.status === "published")
    .sort((a, b) => a.display_order - b.display_order);
  const featured = published.find((book) => book.featured) ?? published[0];
  const compact = published.filter((book) => book.id !== featured?.id).slice(0, 3);

  if (!featured) return null;
  return (
    <section className="section-space bg-[#e8e2d7]">
      <div className="container-editorial">
        <SectionHeading title={t.books} intro={t.booksIntro} number="03" />
        <FeaturedBook book={featured} locale={locale} />
        <div className="grid gap-8 border-t border-ink/15 pt-10 sm:grid-cols-3">
          {compact.map((book) => (
            <Link
              key={book.id}
              href={routeFor(locale, "books")}
              className="group block"
            >
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[250px] transition-transform duration-300 group-hover:-translate-y-1">
                <Image
                  src={book.cover}
                  alt={locale === "tr" ? `${book.title_tr} kitap kapağı` : `${book.title_en} book cover`}
                  fill
                  sizes="(max-width: 640px) 70vw, 25vw"
                  className="bg-white object-contain shadow-[0_15px_30px_rgba(20,32,38,.13)]"
                />
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-rust">
                {book.publication_year} · {academicRoleLabels[locale][book.academic_role]}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
                {locale === "tr" ? book.title_tr : book.title_en}
              </h3>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <PrimaryCta href={routeFor(locale, "books")}>{t.viewAllBooks}</PrimaryCta>
        </div>
      </div>
    </section>
  );
}

function InitiativesPreview({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="section-space">
      <div className="container-editorial">
        <SectionHeading title={t.initiatives} intro={t.initiativesIntro} number="04" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              className="border-t border-ink/20 pt-7"
              delay={index * 0.08}
            >
              <span className="font-display text-4xl text-rust">0{index + 1}</span>
              <h3 className="mt-8 font-display text-4xl leading-tight sm:text-5xl">
                {project.title[locale]}
              </h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-ink/60">
                {project.description[locale]}
              </p>
              <p className="mt-5 text-xs font-bold text-rust">{project.role[locale]}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <TextCta href={routeFor(locale, "initiatives")}>{t.viewInitiatives}</TextCta>
        </div>
      </div>
    </section>
  );
}

function HomeContact({ locale }: { locale: Locale }) {
  return <ContactSection locale={locale} />;
}

function PrimaryCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-14 items-center gap-4 bg-ink px-7 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-rust"
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}

function TextCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center gap-4 border-b border-ink px-1 text-xs font-bold uppercase tracking-[0.1em] hover:text-rust"
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}

export function HomePageV2({ locale }: { locale: Locale }) {
  return (
    <PageFrame locale={locale} page="home">
      <main>
        <Hero locale={locale} />
        <ResearchPreview locale={locale} />
        <SelectedPublications locale={locale} />
        <BooksPreview locale={locale} />
        <InitiativesPreview locale={locale} />
        <HomeContact locale={locale} />
      </main>
    </PageFrame>
  );
}

export function AboutPageV2({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <PageFrame locale={locale} page="about">
      <main>
        <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div className="container-editorial grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <Reveal className="relative min-h-[460px] lg:min-h-[660px]">
              <Image
                src={profile.portrait}
                alt={locale === "tr" ? "Murad Tiryakioğlu portresi" : "Portrait of Murad Tiryakioğlu"}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover grayscale"
              />
            </Reveal>
            <Reveal className="lg:pt-12" delay={0.08}>
              <h1 className="font-display text-5xl sm:text-6xl">{t.biographyTitle}</h1>
              <p className="mt-8 text-lg leading-9 text-ink/68">{profile.bio[locale]}</p>
              <div className="mt-10 grid gap-5 border-y border-ink/15 py-6 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/40">
                    {t.institution}
                  </p>
                  <p className="mt-2 text-sm font-semibold">{profile.institution[locale]}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/40">
                    {locale === "tr" ? "Alan" : "Field"}
                  </p>
                  <p className="mt-2 text-sm font-semibold">{profile.title[locale]}</p>
                </div>
              </div>
              <div className="mt-6">
                <AcademicProfileButtons />
              </div>
            </Reveal>
          </div>
        </section>
        <section className="section-space border-t border-ink/15 bg-paper-light/40">
          <div className="container-editorial">
            <SectionHeading title={t.careerTitle} number="02" />
            <div className="mt-12">
              {career.map((item) => (
                <Reveal
                  key={`${item.period}-${item.role.tr}`}
                  className="grid gap-4 border-t border-ink/15 py-8 sm:grid-cols-[160px_1fr_1fr]"
                >
                  <p className="font-display text-3xl text-rust">{item.period}</p>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                      {item.institution[locale]}
                    </p>
                    <h3 className="mt-2 font-display text-4xl">{item.role[locale]}</h3>
                  </div>
                  <p className="text-sm leading-7 text-ink/60">{item.description[locale]}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

export function ResearchPageV2({ locale }: { locale: Locale }) {
  const { publications } = useDemoData();
  const [filter, setFilter] = useState<"all" | PublicationType>("all");
  const t = copy[locale];
  const filtered = useMemo(
    () =>
      publications
        .filter((publication) => publication.status === "published")
        .filter((publication) => filter === "all" || publication.type === filter)
        .sort((a, b) => b.year - a.year),
    [filter, publications],
  );
  const filters: Array<"all" | PublicationType> = [
    "all",
    "article",
    "chapter",
    "conference",
    "report",
  ];

  return (
    <PageFrame locale={locale} page="research">
      <main>
        <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div className="container-editorial">
            <SectionHeading
              title={t.researchTitle}
              intro={t.researchPageIntro}
              number="01"
              level="h1"
            />
            <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {researchAreas.map((area, index) => (
                <Reveal key={area.title.tr} className="border-t border-ink/20 pt-6">
                  <span className="font-display text-3xl text-rust">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
                    {area.title[locale]}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-ink/60">
                    {area.description[locale]}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section-space border-t border-ink/15 bg-paper-light/45">
          <div className="container-editorial">
            <SectionHeading title={t.allPublications} number="02" />
            <div
              className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
              role="tablist"
              aria-label={t.allPublications}
            >
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  onClick={() => setFilter(item)}
                  className={`min-h-11 whitespace-nowrap border px-3 text-xs font-bold sm:px-4 ${
                    item === "report" ? "col-span-2 sm:col-span-1" : ""
                  } ${
                    filter === item
                      ? "border-ink bg-ink text-white"
                      : "border-ink/20 text-ink/60 hover:border-ink"
                  }`}
                >
                  {item === "all" ? t.all : publicationTypeLabels[locale][item]}
                </button>
              ))}
            </div>
            <div className="mt-5 border-t border-ink/15">
              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <motion.p
                    key={`empty-${filter}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-b border-ink/15 py-12 font-display text-3xl text-ink/50"
                  >
                    {t.noPublication}
                  </motion.p>
                ) : (
                  filtered.map((publication) => (
                    <PublicationRow
                      key={publication.id}
                      publication={publication}
                      locale={locale}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

export function BooksPageV2({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  const t = copy[locale];
  const published = books
    .filter((book) => book.status === "published")
    .sort((a, b) => a.display_order - b.display_order);
  const featured = published.find((book) => book.featured) ?? published[0];
  const remaining = published.filter((book) => book.id !== featured?.id);

  return (
    <PageFrame locale={locale} page="books">
      <main>
        <h1 className="sr-only">{t.booksPageTitle}</h1>
        {featured && (
          <section className="border-b border-ink/15 bg-[#e8e2d7] pt-24 sm:pt-32">
            <div className="container-editorial">
              <FeaturedBook book={featured} locale={locale} />
            </div>
          </section>
        )}
        <section className="section-space">
          <div className="container-editorial">
            <SectionHeading title={t.allBooks} number="01" />
            <div className="mt-8">
              {remaining.map((book) => {
                const title = locale === "tr" ? book.title_tr : book.title_en;
                const subtitle = locale === "tr" ? book.subtitle_tr : book.subtitle_en;
                const description =
                  locale === "tr" ? book.description_tr : book.description_en;
                return (
                  <article
                    key={book.id}
                    className="grid gap-10 border-b border-ink/15 py-14 lg:grid-cols-[.48fr_1fr] lg:items-center lg:gap-20 lg:py-20"
                  >
                    <Reveal className="mx-auto w-full max-w-[300px]">
                      <div className="relative aspect-[2/3] shadow-book">
                        <Image
                          src={book.cover}
                          alt={`${title} — ${locale === "tr" ? "kitap kapağı" : "book cover"}`}
                          fill
                          sizes="(max-width: 1024px) 75vw, 28vw"
                          className="bg-white object-contain"
                        />
                      </div>
                    </Reveal>
                    <Reveal delay={0.08}>
                      <p className="text-xs font-bold uppercase tracking-[0.13em] text-rust">
                        {academicRoleLabels[locale][book.academic_role]} ·{" "}
                        {book.publication_year}
                      </p>
                      <h2 className="mt-4 font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.9] tracking-[-0.035em]">
                        {title}
                      </h2>
                      <p className="mt-5 font-display text-2xl italic text-ink/52">
                        {subtitle}
                      </p>
                      <p className="mt-7 max-w-2xl text-sm leading-8 text-ink/60">
                        {description}
                      </p>
                      <p className="mt-6 text-xs font-semibold text-ink/48">
                        {book.publisher} · {book.page_count}{" "}
                        {locale === "tr" ? "sayfa" : "pages"}
                      </p>
                      <div className="mt-7">
                        <PurchaseMenu book={book} locale={locale} />
                      </div>
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

export function InitiativesPageV2({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <PageFrame locale={locale} page="initiatives">
      <main>
        <h1 className="sr-only">{t.initiativesPageTitle}</h1>
        <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div className="container-editorial">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="grid gap-8 border-b border-ink/15 py-14 lg:grid-cols-[140px_1fr_.65fr] lg:py-20"
              >
                <Reveal>
                  <span className="font-display text-6xl text-rust">0{index + 1}</span>
                </Reveal>
                <Reveal delay={0.06}>
                  <h2 className="font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.9] tracking-[-0.035em]">
                    {project.title[locale]}
                  </h2>
                  <p className="mt-7 max-w-2xl text-base leading-8 text-ink/62">
                    {project.description[locale]}
                  </p>
                </Reveal>
                <Reveal className="border-t border-ink/15 pt-5 lg:mt-12" delay={0.12}>
                  <dl className="space-y-6 text-sm">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/40">
                        {t.role}
                      </dt>
                      <dd className="mt-2 font-semibold">{project.role[locale]}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="mt-8 inline-flex min-h-11 cursor-default items-center gap-3 border-b border-ink/45 text-xs font-bold uppercase tracking-[0.08em] text-ink/55"
                  >
                    {t.visit}
                    <ExternalLink size={15} />
                  </button>
                </Reveal>
              </article>
            ))}
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

export function TeachingPageV2({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <PageFrame locale={locale} page="teaching">
      <main>
        <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div className="container-editorial grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
            <Reveal>
              <h1 className="font-display text-5xl leading-tight sm:text-6xl">
                {t.educationApproach}
              </h1>
              <p className="mt-6 text-base leading-8 text-ink/62">{t.educationText}</p>
            </Reveal>
            <div className="border-t border-ink/15">
              {courses.map((course, index) => (
                <Reveal
                  key={course.id}
                  className="grid gap-5 border-b border-ink/15 py-8 sm:grid-cols-[72px_1fr]"
                >
                  <span className="font-display text-3xl text-rust">0{index + 1}</span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-rust">
                      {course.level[locale]} · {course.term[locale]}
                    </p>
                    <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                      {course.title[locale]}
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-ink/60">
                      {course.description[locale]}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

export function ContactPageV2({ locale }: { locale: Locale }) {
  return (
    <PageFrame locale={locale} page="contact">
      <main>
        <ContactSection locale={locale} standalone />
      </main>
    </PageFrame>
  );
}

function ContactSection({
  locale,
  standalone = false,
}: {
  locale: Locale;
  standalone?: boolean;
}) {
  const t = copy[locale];
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      className={`bg-rust text-white ${
        standalone ? "pb-20 pt-32 sm:pb-28 sm:pt-40" : "section-space"
      }`}
    >
      <div className="container-editorial grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal>
              <Heading className="font-display text-5xl sm:text-6xl">{t.contact}</Heading>
              <p className="mt-5 max-w-md text-base leading-8 text-white/70">
                {t.contactPageIntro}
              </p>
              <dl className="mt-10 space-y-7">
                <ContactLine icon={<Mail size={18} />} label={t.email}>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </ContactLine>
                <ContactLine icon={<Phone size={18} />} label={t.phone}>
                  <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>{profile.phone}</a>
                </ContactLine>
                <ContactLine icon={<Clock3 size={18} />} label={t.officeHours}>
                  {profile.officeHours[locale]}
                </ContactLine>
                <ContactLine icon={<Building2 size={18} />} label={t.institution}>
                  {profile.institution[locale]}
                </ContactLine>
              </dl>
            </Reveal>
            <Reveal delay={0.08}>
              <form onSubmit={submit} className="space-y-6">
                <ContactField label={t.name} name="name" />
                <ContactField label={t.email} name="email" type="email" />
                <ContactField label={t.subject} name="subject" />
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.11em] text-white/70">
                    {t.message}
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none border-0 border-b border-white/35 bg-transparent px-0 py-3 text-white placeholder:text-white/30 focus:border-white focus:ring-0"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex min-h-13 items-center gap-3 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.09em] text-rust"
                >
                  {t.send}
                  <ArrowRight size={16} />
                </button>
                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="status"
                      className="flex gap-3 border border-white/25 p-4 text-sm leading-6 text-white/80"
                    >
                      <Check size={18} className="mt-0.5 shrink-0" />
                      {t.formSuccess}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
      </div>
    </section>
  );
}

function ContactLine({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[28px_1fr] gap-3 border-b border-white/20 pb-5">
      <span className="text-white/65">{icon}</span>
      <div>
        <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
          {label}
        </dt>
        <dd className="mt-2 text-sm font-semibold">{children}</dd>
      </div>
    </div>
  );
}

function ContactField({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.11em] text-white/70">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        className="min-h-12 w-full border-0 border-b border-white/35 bg-transparent px-0 text-white focus:border-white focus:ring-0"
      />
    </label>
  );
}

export function StructuredDataV2({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.shortName,
    jobTitle: locale === "tr" ? "Doçent" : "Associate Professor",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Afyon Kocatepe University",
    },
    sameAs: [
      profile.links.orcid,
      profile.links.scholar,
      profile.links.dergipark,
      profile.links.yok,
      profile.links.linkedin,
    ],
    author: books
      .filter((book) => book.status === "published")
      .map((book) => ({
        "@type": "Book",
        name: locale === "tr" ? book.title_tr : book.title_en,
        isbn: book.isbn,
      })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
