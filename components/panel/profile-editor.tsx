"use client";

// Profil düzenleyici. Alanlar silinemez, yalnızca içerikleri değişir.
import { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { MediaPicker } from "@/components/panel/media-picker";
import { saveProfile } from "@/lib/panel/document-actions";
import type { Profile } from "@/lib/store/types";

const localizedFields: { key: keyof Profile; label: string; rows?: number; max?: number }[] = [
  { key: "title", label: "Akademik alan", max: 60 },
  { key: "institution", label: "Kurum", max: 70 },
  { key: "focus", label: "Ana sayfa tanıtım cümlesi", rows: 3, max: 110 },
  { key: "bio", label: "Biyografi", rows: 8, max: 900 },
  { key: "officeHours", label: "Görüşme saati", max: 40 },
];

const plainFields: { key: keyof Profile; label: string; type?: string }[] = [
  { key: "email", label: "E-posta", type: "email" },
  { key: "phone", label: "Telefon" },
];

const linkFields: { key: keyof Profile["links"]; label: string }[] = [
  { key: "orcid", label: "ORCID" },
  { key: "scholar", label: "Google Scholar" },
  { key: "dergipark", label: "DergiPark" },
  { key: "yok", label: "YÖK Akademik" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "department", label: "Bölüm sayfası" },
];

export function ProfileEditor({ profile }: { profile: Profile }) {
  const [draft, setDraft] = useState<Profile>(profile);
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);

  function save() {
    startTransition(async () => {
      try {
        await saveProfile(draft);
        setNotice("Profil kaydedildi.");
      } catch (error) {
        setNotice(error instanceof Error ? error.message : "Kaydedilemedi.");
      }
    });
  }

  return (
    <div className="max-w-3xl">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
        <div>
          <h1 className="font-display text-4xl">Profil</h1>
          <p className="mt-2 text-sm text-ink/65">
            Bu alanlar silinemez; sitede sabit bir yerleri var.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={pending}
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

      <div className="mt-6 space-y-6 border border-ink/10 bg-white p-5">
        <div>
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
            Portre
          </span>
          <MediaPicker
            value={draft.portrait}
            folder="portraits"
            aspect="1/1"
            onChange={(url) => setDraft((current) => ({ ...current, portrait: url }))}
          />
        </div>

        {localizedFields.map((field) => {
          const value = draft[field.key] as { tr: string; en: string };
          return (
            <fieldset key={String(field.key)} className="grid gap-3 sm:grid-cols-2">
              <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                {field.label}
              </legend>
              {(["tr", "en"] as const).map((locale) => (
                <label key={locale} className="block">
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-ink/65">
                    {locale.toUpperCase()}
                  </span>
                  {field.rows ? (
                    <textarea
                      rows={field.rows}
                      value={value[locale]}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          [field.key]: { ...value, [locale]: event.target.value },
                        }))
                      }
                      className="panel-input resize-y"
                    />
                  ) : (
                    <input
                      value={value[locale]}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          [field.key]: { ...value, [locale]: event.target.value },
                        }))
                      }
                      className="panel-input"
                    />
                  )}
                  {field.max && (
                    <span
                      className={`mt-1 block text-right text-[10px] ${
                        value[locale].length > field.max ? "font-bold text-rust" : "text-ink/65"
                      }`}
                    >
                      {value[locale].length}/{field.max}
                    </span>
                  )}
                </label>
              ))}
            </fieldset>
          );
        })}

        <div className="grid gap-3 sm:grid-cols-2">
          {plainFields.map((field) => (
            <label key={String(field.key)} className="block">
              <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                {field.label}
              </span>
              <input
                type={field.type ?? "text"}
                value={String(draft[field.key])}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                }
                className="panel-input"
              />
            </label>
          ))}
        </div>

        <div>
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
            Akademik profil bağlantıları
          </span>
          <div className="grid gap-3 sm:grid-cols-2">
            {linkFields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-ink/65">
                  {field.label}
                </span>
                <input
                  value={draft.links[field.key]}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      links: { ...current.links, [field.key]: event.target.value },
                    }))
                  }
                  className="panel-input"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
