"use client";

// Site metinleri: ~90 arayüz metninin iki dilli düzenleyicisi.
import { useMemo, useState, useTransition } from "react";
import { Save, Search } from "lucide-react";
import { saveTexts } from "@/lib/panel/document-actions";
import type { SiteTexts, TextKey } from "@/lib/content/texts";

export function TextsEditor({ texts }: { texts: SiteTexts }) {
  const [draft, setDraft] = useState<SiteTexts>(texts);
  const [query, setQuery] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);

  const keys = useMemo(() => {
    const all = Object.keys(draft) as TextKey[];
    const needle = query.trim().toLocaleLowerCase("tr");
    return all.filter((key) => {
      if (onlyMissing && draft[key].tr.trim() && draft[key].en.trim()) return false;
      if (!needle) return true;
      return (
        key.toLocaleLowerCase("tr").includes(needle) ||
        draft[key].tr.toLocaleLowerCase("tr").includes(needle) ||
        draft[key].en.toLocaleLowerCase("tr").includes(needle)
      );
    });
  }, [draft, query, onlyMissing]);

  const missingCount = (Object.keys(draft) as TextKey[]).filter(
    (key) => !draft[key].tr.trim() || !draft[key].en.trim(),
  ).length;

  return (
    <div>
      <header className="border-b border-ink/10 pb-5">
        <h1 className="font-display text-4xl">Site Metinleri</h1>
        <p className="mt-2 text-sm text-ink/65">
          Bölüm başlıkları, buton yazıları ve form etiketleri. Toplam{" "}
          {Object.keys(draft).length} metin
          {missingCount > 0 ? ` · ${missingCount} tanesinde çeviri eksik` : ""}.
        </p>
      </header>

      <div className="sticky top-14 z-10 -mx-4 mb-4 mt-5 flex flex-wrap gap-3 bg-[#f3f1ec] px-4 py-3 lg:top-0 lg:mx-0 lg:px-0">
        <label className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/65" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Metin ara…"
            aria-label="Metin ara"
            className="panel-input pl-9"
          />
        </label>
        <label className="flex min-h-11 items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            checked={onlyMissing}
            onChange={(event) => setOnlyMissing(event.target.checked)}
            className="size-4"
          />
          Yalnızca eksik çeviriler
        </label>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              try {
                await saveTexts(draft);
                setNotice("Metinler kaydedildi.");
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
      </div>

      {notice && (
        <p role="status" className="mb-4 border border-ink/15 bg-white p-3 text-xs">
          {notice}
        </p>
      )}

      <div className="space-y-3">
        {keys.map((key) => {
          const missing = !draft[key].tr.trim() || !draft[key].en.trim();
          return (
            <div
              key={key}
              className={`border bg-white p-4 ${missing ? "border-amber-300" : "border-ink/10"}`}
            >
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                {key}
                {missing && <span className="text-amber-700">çeviri eksik</span>}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <LocaleBox
                  suffix="TR"
                  value={draft[key].tr}
                  onChange={(value) =>
                    setDraft((current) => ({ ...current, [key]: { ...current[key], tr: value } }))
                  }
                />
                <LocaleBox
                  suffix="EN"
                  value={draft[key].en}
                  onChange={(value) =>
                    setDraft((current) => ({ ...current, [key]: { ...current[key], en: value } }))
                  }
                />
              </div>
            </div>
          );
        })}
        {keys.length === 0 && (
          <p className="border border-dashed border-ink/20 p-8 text-center text-sm text-ink/65">
            Aramaya uyan metin yok.
          </p>
        )}
      </div>
    </div>
  );
}

function LocaleBox({
  suffix,
  value,
  onChange,
}: {
  suffix: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const long = value.length > 90;
  return (
    <label className="block">
      <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-ink/65">
        {suffix}
      </span>
      {long ? (
        <textarea
          rows={4}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="panel-input resize-y"
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="panel-input"
        />
      )}
    </label>
  );
}
