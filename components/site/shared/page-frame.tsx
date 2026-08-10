// Sunucu bileşeni — sayfanın dış iskeleti.
// Metinleri burada bir kez çözüp tarayıcı adalarına özellik olarak geçiriyoruz;
// böylece metin sözlüğü tarayıcıya inmiyor.
import type { ReactNode } from "react";
import { AdminBar } from "@/components/site/shared/admin-bar";
import { Footer } from "@/components/site/shared/footer";
import { Header } from "@/components/site/shared/header";
import { getTexts } from "@/lib/content";
import type { PublicPage } from "@/data/site-v2";
import type { Locale } from "@/data/types";

export async function PageFrame({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PublicPage;
  children: ReactNode;
}) {
  const t = await getTexts(locale);
  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      {/* Klavye kullanıcısı menüyü atlayıp doğrudan içeriğe geçebilir. */}
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.1em] focus:text-white"
      >
        {t.skipToContent}
      </a>
      <AdminBar
        labels={{ manage: t.adminManage, newBook: t.adminNewBook }}
      />
      <Header
        locale={locale}
        page={page}
        menuLabel={t.menu}
        closeLabel={t.close}
      />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
