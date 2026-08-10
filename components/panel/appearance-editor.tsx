"use client";

// Görünüm: yalnızca vurgu rengi. Font, boşluk ve düzen panelde yok.
import { useState, useTransition } from "react";
import { Check, Save } from "lucide-react";
import { accentOptions } from "@/lib/panel/accents";
import { saveAppearance } from "@/lib/panel/document-actions";
import type { Appearance } from "@/lib/store/types";

export function AppearanceEditor({ appearance }: { appearance: Appearance }) {
  const [selected, setSelected] = useState(appearance.accent);
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="max-w-3xl">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
        <div>
          <h1 className="font-display text-4xl">Görünüm</h1>
          <p className="mt-2 text-sm leading-6 text-ink/65">
            Sitenin vurgu rengi: menüdeki aktif sayfa çizgisi, yıl rakamları,
            küçük etiketler ve İletişim bölümünün arka planı.
          </p>
        </div>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              try {
                await saveAppearance({ accent: selected });
                setNotice("Görünüm kaydedildi.");
              } catch (error) {
                setNotice(error instanceof Error ? error.message : "Kaydedilemedi.");
              }
            })
          }
          className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-xs font-bold uppercase tracking-[0.08em] text-white disabled:opacity-50"
        >
          <Save size={15} />
          {pending ? "Kaydediliyor…" : "Kaydet"}
        </button>
      </header>

      {notice && (
        <p role="status" className="mt-4 border border-ink/15 bg-white p-3 text-xs">
          {notice}
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {accentOptions.map((option) => {
          const active = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              aria-pressed={active}
              className={`border p-4 text-left transition-colors ${
                active ? "border-ink" : "border-ink/10 hover:border-ink/40"
              }`}
            >
              <span
                className="flex h-16 items-center justify-center text-xs font-bold uppercase tracking-[0.1em] text-white"
                style={{ backgroundColor: option.hex }}
              >
                Örnek metin
              </span>
              <span className="mt-3 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{option.label}</span>
                {active && <Check size={16} />}
              </span>
              <span className="mt-1 block text-[10px] text-ink/65">
                beyaz yazıyla kontrast {option.contrastOnWhiteText.toFixed(1)}:1
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 border border-ink/10 bg-white p-4 text-xs leading-5 text-ink/65">
        Font, yazı boyutu, boşluk ve sayfa düzeni panelde değiştirilemez. Bu,
        tasarımın bütünlüğünü korumak için bilinçli bir sınırdır.
      </p>
    </div>
  );
}
