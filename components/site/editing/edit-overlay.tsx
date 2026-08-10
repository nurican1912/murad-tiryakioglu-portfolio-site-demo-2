"use client";

/**
 * Düzenleme katmanı.
 *
 * Kalem simgeleri sayfanın İÇİNE gömülmez — sayfanın ÜZERİNDE ayrı bir katmanda
 * durur ve bölümlerin ekrandaki koordinatları ölçülerek konumlandırılır. Sebebi:
 * bir bölüme "içindekiler bana göre hizalansın" özelliği eklemek, o bölümde zaten
 * mutlak konumlanmış öğeleri (hero portresi, yayın satırındaki ok) yerinden oynatır.
 *
 * Bu katman kaldırıldığında site hiçbir şey kaybetmeden çalışmaya devam eder;
 * ileride başka bir düzenleme yöntemine geçilirse yalnızca bu dosya değişir.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";

interface Anchor {
  id: string;
  type: string;
  href: string;
  label: string;
  top: number;
  left: number;
  width: number;
  height: number;
}

export function EditOverlay({
  targets,
}: {
  targets: Record<string, { href: string; label: string }>;
}) {
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let frame = 0;

    function measure() {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-block-id]"),
      );
      const scrollY = window.scrollY;
      const next: Anchor[] = [];

      for (const node of nodes) {
        // display:contents sarmalayıcının kendi kutusu yok; ilk çocuğu ölçülür.
        const box = (node.firstElementChild as HTMLElement | null) ?? node;
        const rect = box.getBoundingClientRect();
        if (rect.height < 40) continue;

        const type = node.dataset.blockType ?? "";
        const target = targets[type];
        if (!target) continue;

        next.push({
          id: node.dataset.blockId ?? "",
          type,
          href: target.href,
          label: target.label,
          top: rect.top + scrollY,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
      }
      setAnchors(next);
      setReady(true);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    // Bölümler kaydırınca beliriyor; ölçüm hareket bitince yapılmalı,
    // yoksa kalem yanlış yere konar. Bu yüzden gecikmeli ilk ölçüm.
    const initial = window.setTimeout(schedule, 700);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      window.clearTimeout(initial);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [targets]);

  if (!ready) return null;

  return (
    <>
      {/* Masaüstü: her bölümün sağ üst köşesinde kalem */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block" aria-hidden={false}>
        {anchors.map((anchor) => (
          <div
            key={anchor.id}
            className="pointer-events-none absolute"
            style={{ top: anchor.top, left: anchor.left, width: anchor.width, height: anchor.height }}
            onMouseEnter={() => setActive(anchor.id)}
            onMouseLeave={() => setActive((current) => (current === anchor.id ? null : current))}
          >
            <span
              className={`absolute inset-0 border-2 border-dashed transition-colors ${
                active === anchor.id ? "border-rust/50" : "border-transparent"
              }`}
            />
            {/* Sabit üst menü ekranın ilk 78 pikselini kaplıyor; kalem onun
                altına konur, yoksa dil değiştiricinin üstüne biner. */}
            <Link
              href={anchor.href}
              className="pointer-events-auto absolute right-3 top-24 inline-flex min-h-11 items-center gap-2 bg-ink px-3 text-xs font-bold text-white shadow-lg transition-opacity hover:bg-rust"
              style={{ opacity: active === anchor.id ? 1 : 0.35 }}
              onFocus={() => setActive(anchor.id)}
              onBlur={() => setActive(null)}
            >
              <Pencil size={14} />
              {anchor.label}
            </Link>
          </div>
        ))}
      </div>

      <MobileEditBar anchors={anchors} />
    </>
  );
}

/**
 * Mobil karşılık: kalemler içeriğin üstünü kapatacağı için, ekranın altında
 * başparmakla erişilebilen bir çubuk. Kaydırdıkça o an ekranda olan bölümü gösterir.
 */
function MobileEditBar({ anchors }: { anchors: Anchor[] }) {
  const [current, setCurrent] = useState<Anchor | null>(null);

  useEffect(() => {
    function pick() {
      const middle = window.scrollY + window.innerHeight / 2;
      const found = anchors.find(
        (anchor) => middle >= anchor.top && middle < anchor.top + anchor.height,
      );
      setCurrent(found ?? anchors[0] ?? null);
    }
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, [anchors]);

  if (!current) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 lg:hidden">
      <Link
        href={current.href}
        className="flex min-h-14 items-center justify-between gap-3 bg-ink px-4 text-white shadow-2xl"
      >
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/75">
            Bu bölümü düzenle
          </span>
          <span className="block truncate text-sm font-semibold">{current.label}</span>
        </span>
        <Pencil size={18} className="shrink-0" />
      </Link>
    </div>
  );
}
