// Sunucu bileşenleri — bağlantıdan ibaret, tarayıcıya kod inmez.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function PrimaryCta({ href, children }: { href: string; children: ReactNode }) {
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

export function TextCta({ href, children }: { href: string; children: ReactNode }) {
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
