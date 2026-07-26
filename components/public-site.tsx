"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useDemoData } from "@/components/demo-data-provider";
import {
  career,
  courses,
  news,
  profile,
  projects,
  researchAreas,
} from "@/data/profile";
import {
  academicRoleLabels,
  publicationTypeLabels,
  ui,
} from "@/data/translations";
import type { Book, Locale, PublicationType } from "@/data/types";

const publicationFilters: ("all" | PublicationType)[] = [
  "all",
  "article",
  "chapter",
  "conference",
  "report",
];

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
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function LanguageSwitch({
  locale,
  booksPage = false,
}: {
  locale: Locale;
  booksPage?: boolean;
}) {
  const trHref = booksPage ? "/tr/kitaplar" : "/tr";
  const enHref = booksPage ? "/en/books" : "/en";
  return (
    <div className="flex items-center gap-1 text-[11px] font-bold tracking-[0.16em]" aria-label="Language">
      <Link
        href={trHref}
        className={`min-w-10 px-2 py-3 text-center transition-opacity ${locale === "tr" ? "opacity-100" : "opacity-35 hover:opacity-70"}`}
        aria-current={locale === "tr" ? "page" : undefined}
      >
        TR
      </Link>
      <span className="h-4 w-px bg-ink/20" />
      <Link
        href={enHref}
        className={`min-w-10 px-2 py-3 text-center transition-opacity ${locale === "en" ? "opacity-100" : "opacity-35 hover:opacity-70"}`}
        aria-current={locale === "en" ? "page" : undefined}
      >
        EN
      </Link>
    </div>
  );
}

function Header({ locale, booksPage = false }: { locale: Locale; booksPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = ui[locale];
  const home = `/${locale}`;
  const bookHref = locale === "tr" ? "/tr/kitaplar" : "/en/books";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    [t.nav.about, `${home}#about`],
    [t.nav.research, `${home}#research`],
    [t.nav.publications, `${home}#publications`],
    [t.nav.books, bookHref],
    [t.nav.projects, `${home}#projects`],
    [t.nav.courses, `${home}#courses`],
    [t.nav.contact, `${home}#contact`],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-ink/10 bg-paper/95 shadow-[0_8px_35px_rgba(20,32,38,.04)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-editorial flex h-[76px] items-center justify-between">
        <Link href={home} className="flex items-center gap-3" aria-label={profile.shortName}>
          <span className="grid size-10 place-items-center border border-ink/70 font-display text-lg font-semibold">
            {profile.monogram}
          </span>
          <span className="hidden text-[11px] font-bold uppercase leading-tight tracking-[0.16em] sm:block">
            Murad
            <br />
            Tiryakioğlu
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="relative py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/65 transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:w-0 after:bg-rust after:transition-all hover:text-ink hover:after:w-full"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} booksPage={booksPage} />
          <button
            type="button"
            className="grid size-11 place-items-center xl:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="border-t border-ink/10 bg-paper px-4 pb-7 pt-3 xl:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
          >
            {navItems.map(([label, href], index) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between border-b border-ink/10 py-3 font-display text-2xl"
                >
                  {label}
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function AdminBar({ locale }: { locale: Locale }) {
  const { adminView, setAdminView } = useDemoData();
  const t = ui[locale].common;
  if (!adminView) return null;
  return (
    <motion.aside
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 bottom-3 z-50 mx-auto flex w-[calc(100%-1.5rem)] max-w-3xl items-center justify-between gap-2 border border-white/10 bg-ink px-3 py-2 text-paper shadow-xl sm:bottom-auto sm:top-2"
      aria-label={t.adminMode}
    >
      <span className="hidden px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-paper/50 sm:block">
        {t.adminMode}
      </span>
      <div className="flex w-full items-center justify-end gap-1 overflow-x-auto">
        <Link
          href="/panel-preview"
          className="whitespace-nowrap px-3 py-2 text-xs font-semibold hover:bg-white/10"
        >
          {t.manage}
        </Link>
        <Link
          href="/panel-preview?section=profile"
          className="hidden whitespace-nowrap px-3 py-2 text-xs font-semibold hover:bg-white/10 sm:block"
        >
          {t.editSection}
        </Link>
        <Link
          href="/panel-preview?new=book"
          className="whitespace-nowrap bg-rust px-3 py-2 text-xs font-semibold"
        >
          {t.newBook}
        </Link>
        <button
          type="button"
          onClick={() => setAdminView(false)}
          className="whitespace-nowrap px-3 py-2 text-xs font-semibold hover:bg-white/10"
        >
          {t.exit}
        </button>
      </div>
    </motion.aside>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <section className="relative min-h-[760px] overflow-hidden border-b border-ink/15 pb-20 pt-32 lg:min-h-screen lg:pb-16 lg:pt-40">
      <div className="pointer-events-none absolute -right-36 top-24 size-[36rem] rounded-full border border-rust/15" />
      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-x-4">
          <Reveal className="col-span-12 flex items-center justify-between border-b border-ink/20 pb-5 lg:col-span-8">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
              2026 / {locale.toUpperCase()}
            </span>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative col-span-10 col-start-3 mt-10 h-[295px] overflow-hidden bg-moss sm:col-span-7 sm:col-start-6 sm:h-[390px] lg:absolute lg:right-0 lg:top-16 lg:h-[600px] lg:w-[35%]"
          >
            <Image
              src={profile.portrait}
              alt={t.hero.portrait}
              fill
              priority
              sizes="(max-width: 1024px) 75vw, 35vw"
              className="object-cover object-center grayscale"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(20,32,38,.55))]" />
            <span className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper/70">
              {profile.institution[locale]}
            </span>
            <span className="absolute right-4 top-4 font-display text-6xl text-paper/15">MT</span>
          </motion.div>

          <div className="col-span-12 mt-9 lg:col-span-9 lg:mt-14">
            <Reveal>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-rust">
                {profile.title[locale]}
              </p>
              <h1 className="text-balance font-display text-[clamp(4rem,10vw,9.5rem)] font-medium leading-[0.76] tracking-[-0.055em]">
                <span className="block">Murad</span>
                <span className="block lg:ml-[10%]">Tiryakioğlu</span>
              </h1>
            </Reveal>
          </div>

          <Reveal
            className="col-span-12 mt-10 sm:col-span-7 lg:col-span-5 lg:col-start-2 lg:mt-16"
            delay={0.18}
          >
            <p className="font-display text-3xl leading-[1.08] sm:text-4xl">
              {profile.focus[locale]}
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-ink/60">
              {profile.institution[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="#research"
                className="group inline-flex min-h-12 items-center gap-4 bg-ink px-5 text-xs font-bold uppercase tracking-[0.1em] text-paper"
              >
                {t.hero.explore}
                <ArrowDown size={15} className="transition-transform group-hover:translate-y-1" />
              </Link>
              <Link
                href="#career"
                className="inline-flex min-h-12 items-center gap-2 border-b border-ink text-xs font-bold uppercase tracking-[0.1em]"
              >
                {t.hero.cv}
                <FileText size={15} />
              </Link>
            </div>
            <div className="mt-9 flex gap-5 text-xs font-semibold text-ink/55">
              <a href={profile.links.orcid} target="_blank" rel="noreferrer" className="hover:text-rust">
                ORCID
              </a>
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noreferrer"
                className="hover:text-rust"
              >
                Scholar
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-rust"
              >
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  kicker,
  title,
  index,
  dark = false,
}: {
  kicker: string;
  title: string;
  index: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="grid grid-cols-12 gap-4">
      <div className="col-span-12 flex items-center justify-between border-b border-current/20 pb-5">
        <span className="eyebrow">{kicker}</span>
        <span className={`font-display text-2xl ${dark ? "text-paper/35" : "text-ink/30"}`}>
          {index}
        </span>
      </div>
      <h2 className="text-balance col-span-12 mt-7 max-w-5xl font-display text-[clamp(3.2rem,7vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.035em] lg:col-span-10">
        {title}
      </h2>
    </Reveal>
  );
}

function AboutResearch({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <section id="about" className="section-space">
        <div className="container-editorial">
          <SectionIntro
            kicker={t.sections.aboutKicker}
            title={t.sections.aboutTitle}
            index="01"
          />
          <div className="mt-16 grid grid-cols-12 gap-4 lg:mt-24">
            <Reveal className="col-span-12 lg:col-span-2">
              <span className="font-display text-7xl text-rust">“</span>
            </Reveal>
            <Reveal className="col-span-12 lg:col-span-7" delay={0.1}>
              <p className="font-display text-3xl leading-[1.22] sm:text-4xl">
                {profile.bio[locale]}
              </p>
            </Reveal>
            <Reveal className="col-span-12 mt-8 lg:col-span-2 lg:col-start-11 lg:mt-0" delay={0.2}>
              <p className="border-t border-ink/20 pt-4 text-xs leading-6 text-ink/50">
                {locale === "tr"
                  ? "Profil bilgileri AKÜ, İletişim Yayınları ve DergiPark kayıtlarıyla derlenmiştir."
                  : "Profile details are compiled from AKU, İletişim Publishing and DergiPark records."}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="research" className="section-space bg-ink text-paper">
        <div className="container-editorial">
          <SectionIntro
            kicker={t.sections.researchKicker}
            title={t.sections.researchTitle}
            index="02"
            dark
          />
          <div className="mt-16 border-t border-paper/20">
            {researchAreas.map((area, index) => (
              <Reveal key={area.title.tr} delay={index * 0.05}>
                <article className="group grid grid-cols-12 gap-4 border-b border-paper/20 py-8 sm:py-10">
                  <span className="col-span-2 font-display text-3xl text-rust sm:col-span-1">
                    0{index + 1}
                  </span>
                  <h3 className="col-span-10 font-display text-3xl leading-none transition-transform duration-500 group-hover:translate-x-2 sm:col-span-5 sm:text-5xl">
                    {area.title[locale]}
                  </h3>
                  <p className="col-span-10 col-start-3 mt-4 max-w-xl text-sm leading-7 text-paper/60 sm:col-span-4 sm:col-start-8 sm:mt-0">
                    {area.description[locale]}
                  </p>
                  <MoveUpRight
                    size={20}
                    className="col-span-1 hidden justify-self-end text-paper/30 sm:block"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Publications({ locale }: { locale: Locale }) {
  const { publications } = useDemoData();
  const [filter, setFilter] = useState<"all" | PublicationType>("all");
  const t = ui[locale];
  const filtered = publications
    .filter((publication) => publication.status === "published")
    .filter((publication) => filter === "all" || publication.type === filter);

  return (
    <section id="publications" className="section-space">
      <div className="container-editorial">
        <SectionIntro
          kicker={t.sections.publicationsKicker}
          title={t.sections.publicationsTitle}
          index="03"
        />
        <div
          className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-3"
          role="tablist"
          aria-label={t.nav.publications}
        >
          {publicationFilters.map((item) => {
            const label =
              item === "all" ? t.common.all : publicationTypeLabels[locale][item];
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={`min-h-11 whitespace-nowrap border px-4 text-xs font-bold transition-colors ${
                  filter === item
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 text-ink/60 hover:border-ink/60 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="mt-8 border-t border-ink/20">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 && (
              <motion.p
                key={`empty-${filter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="border-b border-ink/20 py-12 font-display text-2xl text-ink/55 sm:text-3xl"
              >
                {locale === "tr"
                  ? "Bu kategoride henüz doğrulanmış bir kayıt bulunmuyor."
                  : "No verified record is available in this category yet."}
              </motion.p>
            )}
            {filtered.map((publication) => (
              <motion.article
                layout
                key={publication.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="group grid grid-cols-12 gap-x-4 gap-y-4 border-b border-ink/20 py-8 sm:py-10"
              >
                <div className="col-span-3 sm:col-span-2">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-rust">
                    {publicationTypeLabels[locale][publication.type]}
                  </span>
                  <p className="mt-2 font-display text-3xl">{publication.year}</p>
                </div>
                <div className="col-span-9 sm:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {publication.featured && (
                      <span className="bg-rust/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-rust">
                        {t.common.featured}
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
                      {publication.verified ? t.common.verified : t.common.demo}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl leading-tight transition-colors group-hover:text-rust sm:text-4xl">
                    {locale === "tr" ? publication.title_tr : publication.title_en}
                  </h3>
                  <p className="mt-4 text-xs font-semibold leading-6 text-ink/55">
                    {publication.authors.join(" · ")}
                  </p>
                </div>
                <div className="col-span-9 col-start-4 sm:col-span-3 sm:col-start-auto">
                  <p className="text-sm leading-7 text-ink/60">
                    {locale === "tr" ? publication.abstract_tr : publication.abstract_en}
                  </p>
                  <p className="mt-3 text-xs font-bold text-ink/45">
                    {locale === "tr" ? publication.venue_tr : publication.venue_en}
                  </p>
                </div>
                <div className="col-span-1 hidden justify-self-end sm:block">
                  <a
                    href={publication.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={locale === "tr" ? "Yayını aç" : "Open publication"}
                    className="grid size-10 place-items-center border border-ink/20 text-ink/40 transition-all group-hover:border-rust group-hover:bg-rust group-hover:text-paper"
                  >
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function PurchaseMenu({ book, locale }: { book: Book; locale: Locale }) {
  const t = ui[locale];
  return (
    <details className="group relative inline-block">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-4 bg-ink px-5 text-xs font-bold uppercase tracking-[0.08em] text-paper marker:hidden">
        {t.common.purchase}
        <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute left-0 top-[calc(100%+.5rem)] z-20 min-w-full border border-ink/15 bg-paper-light p-2 shadow-xl">
        {book.purchase_links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center justify-between gap-6 whitespace-nowrap px-3 text-xs font-semibold hover:bg-ink hover:text-paper"
          >
            {link.label[locale]}
            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </details>
  );
}

export function BookFeature({
  book,
  locale,
  reverse = false,
  compact = false,
}: {
  book: Book;
  locale: Locale;
  reverse?: boolean;
  compact?: boolean;
}) {
  const t = ui[locale];
  const title = locale === "tr" ? book.title_tr : book.title_en;
  const subtitle = locale === "tr" ? book.subtitle_tr : book.subtitle_en;
  const description = locale === "tr" ? book.description_tr : book.description_en;

  return (
    <article
      className={`grid grid-cols-12 items-center gap-x-4 gap-y-12 border-t border-ink/15 py-16 sm:py-24 ${
        compact ? "lg:py-20" : "lg:min-h-[720px]"
      }`}
    >
      <Reveal
        className={`col-span-10 col-start-2 sm:col-span-6 sm:col-start-4 lg:col-span-4 ${
          reverse ? "lg:col-start-8" : "lg:col-start-2"
        }`}
      >
        <motion.div
          whileHover={{ y: -8, rotate: reverse ? 1 : -1 }}
          transition={{ type: "spring", stiffness: 170, damping: 20 }}
          className="relative mx-auto aspect-[2/3] w-full max-w-[340px] bg-[#f8f5ef] shadow-book"
        >
          <Image
            src={book.cover}
            alt={`${title} — ${locale === "tr" ? "kitap kapağı" : "book cover"}`}
            fill
            sizes="(max-width: 768px) 75vw, 340px"
            className="object-contain"
          />
          <span className="absolute -right-3 top-2 h-[96%] w-3 origin-left skew-y-[-24deg] bg-ink/15" />
        </motion.div>
      </Reveal>
      <Reveal
        className={`col-span-12 sm:col-span-10 sm:col-start-2 lg:col-span-5 ${
          reverse ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-7"
        }`}
        delay={0.12}
      >
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-rust">
          <span>{academicRoleLabels[locale][book.academic_role]}</span>
          <span className="h-px w-8 bg-rust/40" />
          <span>{book.publication_year}</span>
          {book.featured && <span>· {t.common.featured}</span>}
        </div>
        <h3
          className={`text-balance mt-5 font-display font-medium leading-[0.98] tracking-[-0.035em] ${
            compact ? "text-5xl sm:text-6xl" : "text-[clamp(3.5rem,6vw,6.5rem)]"
          }`}
        >
          {title}
        </h3>
        <p className="mt-5 font-display text-2xl italic text-ink/55">{subtitle}</p>
        <p className="mt-7 max-w-xl text-sm leading-7 text-ink/65">{description}</p>
        <dl className="mt-7 grid max-w-xl grid-cols-2 gap-4 border-y border-ink/15 py-4 text-xs">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
              {t.common.publisher}
            </dt>
            <dd className="mt-1 font-semibold">{book.publisher}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40">
              {t.common.isbn}
            </dt>
            <dd className="mt-1 font-semibold">{book.isbn}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PurchaseMenu book={book} locale={locale} />
          <span className="text-xs font-semibold text-ink/50">
            {book.page_count} {t.common.pages}
          </span>
        </div>
      </Reveal>
    </article>
  );
}

function BooksSection({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  const t = ui[locale];
  const published = useMemo(
    () =>
      books
        .filter((book) => book.status === "published")
        .sort((a, b) => a.display_order - b.display_order),
    [books],
  );
  const featured = published.filter((book) => book.featured).slice(0, 2);
  const shelf = published.filter((book) => !featured.some((item) => item.id === book.id));
  const booksHref = locale === "tr" ? "/tr/kitaplar" : "/en/books";

  return (
    <section id="books" className="section-space bg-[#e8e2d7]">
      <div className="container-editorial">
        <SectionIntro
          kicker={t.sections.booksKicker}
          title={t.sections.booksTitle}
          index="04"
        />
        <div className="mt-10">
          {featured.map((book, index) => (
            <BookFeature key={book.id} book={book} locale={locale} reverse={index % 2 === 1} />
          ))}
        </div>
        {shelf.length > 0 && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 border-t border-ink/15 pt-16 sm:grid-cols-3 lg:grid-cols-5">
            {shelf.map((book, index) => {
              const title = locale === "tr" ? book.title_tr : book.title_en;
              return (
                <Reveal key={book.id} delay={index * 0.06}>
                  <article className="group">
                    <div className="relative aspect-[2/3] overflow-hidden bg-ink/5 shadow-[0_15px_30px_rgba(20,32,38,.12)]">
                      <Image
                        src={book.cover}
                        alt={`${title} — ${locale === "tr" ? "kitap kapağı" : "book cover"}`}
                        fill
                        sizes="(max-width: 640px) 45vw, 220px"
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.14em] text-rust">
                      {book.publication_year} · {academicRoleLabels[locale][book.academic_role]}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight">{title}</h3>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
        <div className="mt-16 flex justify-end">
          <Link
            href={booksHref}
            className="group inline-flex min-h-12 items-center gap-5 border-b border-ink text-xs font-bold uppercase tracking-[0.1em]"
          >
            {t.common.viewAllBooks}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectsTeaching({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <section id="projects" className="section-space">
        <div className="container-editorial">
          <SectionIntro
            kicker={t.sections.projectsKicker}
            title={t.sections.projectsTitle}
            index="05"
          />
          <div className="mt-16 grid grid-cols-12 gap-4">
            {projects.map((project, index) => (
              <Reveal
                key={project.id}
                className={`col-span-12 border-t border-ink/20 pt-5 ${
                  index % 2 === 0
                    ? "lg:col-span-5 lg:col-start-2"
                    : "mt-10 lg:col-span-5 lg:col-start-7 lg:mt-32"
                }`}
              >
                <span className="font-display text-5xl text-rust">0{index + 1}</span>
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/45">
                  {project.date} · {project.status[locale]}
                </p>
                <h3 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                  {project.title[locale]}
                </h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-ink/60">
                  {project.description[locale]}
                </p>
                <p className="mt-5 text-xs font-bold text-rust">{project.role[locale]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="section-space bg-moss text-paper">
        <div className="container-editorial">
          <SectionIntro
            kicker={t.sections.teachingKicker}
            title={t.sections.teachingTitle}
            index="06"
            dark
          />
          <div className="mt-16 grid gap-4 lg:grid-cols-2">
            {courses.map((course, index) => (
              <Reveal key={course.id} delay={index * 0.08}>
                <article className="min-h-[340px] border border-paper/20 p-7 sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl text-paper/30">0{index + 1}</span>
                    <BookOpen size={21} className="text-rust" />
                  </div>
                  <h3 className="mt-14 max-w-lg font-display text-4xl leading-tight sm:text-5xl">
                    {course.title[locale]}
                  </h3>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-paper/60">
                    {course.description[locale]}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-[0.13em] text-paper/55">
                    <span>{course.level[locale]}</span>
                    <span>·</span>
                    <span>{course.term[locale]}</span>
                    <a
                      href={course.materialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-paper/30 pb-1 text-paper/80 hover:border-paper"
                    >
                      {t.common.material}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CareerNewsProfiles({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const profiles = [
    { name: "ORCID", href: profile.links.orcid, icon: UserRound },
    { name: "Google Scholar", href: profile.links.scholar, icon: BookOpen },
    { name: "DergiPark", href: profile.links.dergipark, icon: FileText },
    { name: "YÖK Akademik", href: profile.links.yok, icon: GraduationCap },
    { name: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  ];
  return (
    <>
      <section id="career" className="section-space">
        <div className="container-editorial">
          <SectionIntro
            kicker={t.sections.careerKicker}
            title={t.sections.careerTitle}
            index="07"
          />
          <div className="relative mt-16 lg:ml-[8.33%] lg:w-10/12">
            <div className="absolute bottom-0 left-[5px] top-0 w-px bg-ink/20 sm:left-[25%]" />
            {career.map((item, index) => (
              <Reveal key={`${item.period}-${index}`}>
                <article className="relative grid grid-cols-12 gap-4 pb-14">
                  <span className="absolute left-0 top-2 size-[11px] rounded-full border-2 border-paper bg-rust ring-1 ring-rust sm:left-[calc(25%-5px)]" />
                  <p className="col-span-12 pl-8 font-display text-2xl text-rust sm:col-span-3 sm:pl-0">
                    {item.period}
                  </p>
                  <div className="col-span-12 pl-8 sm:col-span-8 sm:col-start-5 sm:pl-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/45">
                      {item.institution[locale]}
                    </p>
                    <h3 className="mt-2 font-display text-4xl">{item.role[locale]}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-ink/55">
                      {item.description[locale]}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-ink/15 bg-[#e8e2d7]">
        <div className="container-editorial grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-4">
            <span className="eyebrow">{t.sections.newsKicker}</span>
            <h2 className="text-balance mt-7 font-display text-5xl leading-none sm:text-6xl">
              {t.sections.newsTitle}
            </h2>
          </div>
          <div className="col-span-12 mt-10 border-t border-ink/20 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {news.map((item) => (
              <article
                key={item.date}
                className="group grid grid-cols-12 gap-4 border-b border-ink/20 py-7"
              >
                <time className="col-span-3 text-xs font-bold text-rust">{item.date}</time>
                <div className="col-span-8">
                  <p className="font-display text-2xl leading-tight sm:text-3xl">
                    {item.title[locale]}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
                    {item.label[locale]}
                  </p>
                </div>
                <MoveUpRight
                  size={16}
                  className="col-span-1 justify-self-end text-ink/30 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-5">
              <span className="eyebrow">{t.sections.profilesKicker}</span>
              <h2 className="text-balance mt-7 font-display text-5xl leading-none sm:text-6xl">
                {t.sections.profilesTitle}
              </h2>
            </div>
            <div className="col-span-12 mt-10 border-t border-ink/20 lg:col-span-6 lg:col-start-7 lg:mt-0">
              {profiles.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-20 items-center justify-between border-b border-ink/20"
                >
                  <span className="flex items-center gap-4 font-display text-3xl">
                    <Icon size={19} className="text-rust" />
                    {name}
                  </span>
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Contact({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const t = ui[locale];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <section id="contact" className="section-space bg-rust text-paper">
      <div className="container-editorial grid grid-cols-12 gap-4">
        <Reveal className="col-span-12 lg:col-span-5">
          <span className="eyebrow">{t.sections.contactKicker}</span>
          <h2 className="text-balance mt-8 font-display text-[clamp(3.8rem,7vw,7rem)] leading-[0.9]">
            {t.sections.contactTitle}
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-3 border-b border-paper/50 pb-2 text-sm"
          >
            <Mail size={17} />
            {profile.email}
          </a>
          <p className="mt-6 max-w-sm text-xs leading-6 text-paper/60">
            {profile.institution[locale]}
            <br />
            {profile.officeHours[locale]}
          </p>
        </Reveal>
        <Reveal className="col-span-12 mt-14 lg:col-span-5 lg:col-start-8 lg:mt-0" delay={0.1}>
          <form onSubmit={submit} className="space-y-7">
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-paper/65">
                {t.common.name}
              </span>
              <input
                required
                name="name"
                className="mt-2 min-h-12 w-full border-0 border-b border-paper/35 bg-transparent px-0 text-paper placeholder:text-paper/35 focus:border-paper focus:ring-0"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-paper/65">
                {t.common.email}
              </span>
              <input
                required
                type="email"
                name="email"
                className="mt-2 min-h-12 w-full border-0 border-b border-paper/35 bg-transparent px-0 text-paper focus:border-paper focus:ring-0"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-paper/65">
                {t.common.message}
              </span>
              <textarea
                required
                name="message"
                rows={4}
                className="mt-2 w-full resize-none border-0 border-b border-paper/35 bg-transparent px-0 text-paper focus:border-paper focus:ring-0"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center gap-4 bg-paper px-5 text-xs font-bold uppercase tracking-[0.1em] text-ink"
            >
              {t.common.send}
              <ArrowRight size={15} />
            </button>
            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 border border-paper/25 p-4 text-xs leading-6 text-paper/80"
                  role="status"
                >
                  <Check size={16} className="mt-1 shrink-0" />
                  {t.common.messageSent}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-ink py-10 text-paper">
      <div className="container-editorial flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-4xl">Murad Tiryakioğlu</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-paper/45">
            {profile.title[locale]} · Academic portfolio preview
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs text-paper/55">
          <Link href={`/${locale}`}>{locale === "tr" ? "Ana sayfa" : "Home"}</Link>
          <Link href="/panel-preview">Panel preview</Link>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}

function StructuredData({ locale, books }: { locale: Locale; books: Book[] }) {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.shortName,
      jobTitle: profile.title[locale],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: locale === "tr" ? "Afyon Kocatepe Üniversitesi" : "Afyon Kocatepe University",
        url: profile.links.department,
      },
      sameAs: [
        profile.links.orcid,
        profile.links.scholar,
        profile.links.dergipark,
        profile.links.yok,
        profile.links.linkedin,
      ],
    },
    ...books.map((book) => ({
      "@context": "https://schema.org",
      "@type": "Book",
      name: locale === "tr" ? book.title_tr : book.title_en,
      isbn: book.isbn,
      datePublished: String(book.publication_year),
      author: { "@type": "Person", name: profile.shortName },
      publisher: book.publisher,
    })),
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PublicSite({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  return (
    <>
      <StructuredData locale={locale} books={books.filter((book) => book.status === "published")} />
      <AdminBar locale={locale} />
      <Header locale={locale} />
      <main>
        <Hero locale={locale} />
        <AboutResearch locale={locale} />
        <Publications locale={locale} />
        <BooksSection locale={locale} />
        <ProjectsTeaching locale={locale} />
        <CareerNewsProfiles locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function BooksPage({ locale }: { locale: Locale }) {
  const { books } = useDemoData();
  const t = ui[locale];
  const published = books
    .filter((book) => book.status === "published")
    .sort((a, b) => a.display_order - b.display_order);
  return (
    <>
      <StructuredData locale={locale} books={published} />
      <AdminBar locale={locale} />
      <Header locale={locale} booksPage />
      <main className="pb-20 pt-32 sm:pt-40">
        <div className="container-editorial">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-ink/55 hover:text-rust"
          >
            <ArrowRight size={15} className="rotate-180" />
            {t.booksPage.back}
          </Link>
          <div className="mt-12 grid grid-cols-12 gap-4 border-b border-ink/20 pb-16">
            <div className="col-span-12 lg:col-span-3">
              <span className="eyebrow">{t.booksPage.kicker}</span>
            </div>
            <div className="col-span-12 mt-6 lg:col-span-8 lg:mt-0">
              <h1 className="font-display text-[clamp(5rem,12vw,11rem)] leading-[0.72] tracking-[-0.05em]">
                {t.booksPage.title}
              </h1>
              <p className="mt-10 max-w-2xl text-lg leading-8 text-ink/60">
                {t.booksPage.intro}
              </p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.15em] text-rust">
                {published.length} {locale === "tr" ? "doğrulanmış eser" : "verified works"}
              </p>
            </div>
          </div>
          <div>
            {published.map((book, index) => (
              <BookFeature
                key={book.id}
                book={book}
                locale={locale}
                reverse={index % 2 === 1}
                compact
              />
            ))}
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
