"use client";

// Panelin dış iskeleti. Masaüstünde sabit kenar menü, mobilde çekmece.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  BookOpen,
  CircleUserRound,
  FileText,
  FolderKanban,
  GraduationCap,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Palette,
  Type,
  X,
} from "lucide-react";
import { signOutAction } from "@/lib/panel/actions";

const navigation = [
  { href: "/panel", label: "Genel Bakış", icon: LayoutDashboard },
  { href: "/panel/profil", label: "Profil", icon: CircleUserRound },
  { href: "/panel/icerik/books", label: "Kitaplar", icon: BookOpen },
  { href: "/panel/icerik/publications", label: "Yayınlar", icon: FileText },
  { href: "/panel/icerik/researchAreas", label: "Araştırma Alanları", icon: FolderKanban },
  { href: "/panel/icerik/career", label: "Akademik Kariyer", icon: FolderKanban },
  { href: "/panel/icerik/courses", label: "Dersler", icon: GraduationCap },
  { href: "/panel/icerik/projects", label: "Girişimler", icon: FolderKanban },
  { href: "/panel/metinler", label: "Site Metinleri", icon: Type },
  { href: "/panel/sayfalar", label: "Sayfalar", icon: FolderKanban },
  { href: "/panel/gorunum", label: "Görünüm", icon: Palette },
  { href: "/panel/medya", label: "Medya", icon: ImageIcon },
];

export function PanelShell({
  children,
  storeLabel,
  storeWarning,
}: {
  children: ReactNode;
  storeLabel: string;
  storeWarning: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const menu = (
    <nav className="flex flex-col gap-0.5 p-3" aria-label="Panel menüsü">
      {navigation.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 px-3 text-xs font-semibold transition-colors ${
              active ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon size={16} className="shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f3f1ec] text-ink lg:pl-[260px]">
      {/* Masaüstü kenar menüsü */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col bg-ink lg:flex">
        <div className="flex items-center gap-3 border-b border-white/10 p-5">
          <span className="grid size-10 place-items-center border border-white/40 font-display text-lg text-white">
            MT
          </span>
          <div>
            <p className="font-display text-lg leading-none text-white">Site Yönetimi</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/75">
              depo: {storeLabel}
            </p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">{menu}</div>
        <PanelFooterActions />
      </aside>

      {/* Mobil üst çubuk */}
      <div className="sticky top-0 z-30 flex min-h-14 items-center justify-between gap-3 border-b border-ink/10 bg-white px-4 lg:hidden">
        <span className="font-display text-lg">Site Yönetimi</span>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          className="grid size-11 place-items-center border border-ink/15"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobil çekmece */}
      {open && (
        <>
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
          />
          <div className="fixed inset-y-0 left-0 z-50 flex w-[min(85vw,300px)] flex-col bg-ink lg:hidden">
            <div className="flex min-h-14 items-center justify-between border-b border-white/10 px-4">
              <span className="font-display text-lg text-white">Menü</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menüyü kapat"
                className="grid size-11 place-items-center text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{menu}</div>
            <PanelFooterActions />
          </div>
        </>
      )}

      <main className="px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        {storeWarning && (
          <p
            role="status"
            className="mb-6 border border-amber-300 bg-amber-50 p-4 text-xs leading-5 text-amber-900"
          >
            {storeWarning}
          </p>
        )}
        {children}
      </main>
    </div>
  );
}

function PanelFooterActions() {
  return (
    <div className="border-t border-white/10 p-3">
      <Link
        href="/tr"
        className="flex min-h-11 items-center gap-3 px-3 text-xs font-semibold text-white/75 hover:text-white"
      >
        Siteyi görüntüle
      </Link>
      <form action={signOutAction}>
        <button
          type="submit"
          className="flex min-h-11 w-full items-center gap-3 px-3 text-xs font-semibold text-white/75 hover:text-white"
        >
          <LogOut size={16} />
          Çıkış yap
        </button>
      </form>
    </div>
  );
}
