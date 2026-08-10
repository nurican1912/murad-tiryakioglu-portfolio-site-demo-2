"use client";

// Tarayıcı adası: mobil menünün açılıp kapanması ve kaydırmaya göre
// arka planın değişmesi durum gerektiriyor.
// Metinler sunucuda çözülüp buraya özellik olarak geçirilir.
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navigationPages, pageLabels, routeFor, type PublicPage } from "@/data/site-v2";
import type { Locale } from "@/data/types";

function languageRoute(locale: Locale, page: PublicPage) {
  return routeFor(locale === "tr" ? "en" : "tr", page);
}

export function Header({
  locale,
  page,
  menuLabel,
  closeLabel,
}: {
  locale: Locale;
  page: PublicPage;
  menuLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Escape ile menü kapanır — klavye kullanıcısı menüde kilitli kalmaz.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
                  : "border-transparent text-ink/70 hover:border-ink/30 hover:text-ink"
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
              className={locale === "tr" ? "text-ink" : "text-ink/65"}
            >
              TR
            </Link>
            <span className="h-4 w-px bg-ink/20" />
            <Link
              href={locale === "en" ? routeFor("en", page) : languageRoute(locale, page)}
              className={locale === "en" ? "text-ink" : "text-ink/65"}
            >
              EN
            </Link>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center border border-ink/20 xl:hidden"
            aria-label={open ? closeLabel : menuLabel}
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
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-between border-b border-ink/10 text-sm font-bold"
                >
                  {pageLabels[item][locale]}
                  <span className="font-display text-ink/65">0{index + 1}</span>
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
