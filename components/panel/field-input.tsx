"use client";

// Alan tanımından form kutusu üretir. Panelde hiçbir form elle yazılmaz.
import { Plus, Trash2 } from "lucide-react";
import { MediaPicker } from "@/components/panel/media-picker";
import type { Field } from "@/lib/panel/fields";

type Value = unknown;

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: Value;
  onChange: (next: Value) => void;
}) {
  if (field.localized) {
    const current = (value ?? { tr: "", en: "" }) as { tr: string; en: string };
    return (
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
          {field.label}
          {field.help && (
            <span className="ml-2 font-normal normal-case tracking-normal text-ink/65">
              {field.help}
            </span>
          )}
        </legend>
        <SingleInput
          field={field}
          suffix="TR"
          value={current.tr}
          onChange={(next) => onChange({ ...current, tr: next })}
        />
        <SingleInput
          field={field}
          suffix="EN"
          value={current.en}
          onChange={(next) => onChange({ ...current, en: next })}
          warnEmpty
        />
      </fieldset>
    );
  }

  switch (field.kind) {
    case "boolean":
      return (
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(event.target.checked)}
            className="size-4"
          />
          <span className="text-sm font-semibold">{field.label}</span>
        </label>
      );

    case "select":
      return (
        <label className="block">
          <FieldLabel field={field} />
          <select
            value={String(value ?? "")}
            onChange={(event) => onChange(event.target.value)}
            className="panel-input"
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      );

    case "image":
      return (
        <div>
          <FieldLabel field={field} />
          <MediaPicker
            value={String(value ?? "")}
            folder={field.folder}
            aspect={field.aspect}
            onChange={(next) => onChange(next)}
          />
        </div>
      );

    case "stringList":
      return (
        <StringListInput
          label={field.label}
          itemLabel={field.itemLabel}
          value={(value as string[]) ?? []}
          onChange={(next) => onChange(next)}
        />
      );

    case "linkList":
      return (
        <LinkListInput
          label={field.label}
          value={(value as LinkItem[]) ?? []}
          onChange={(next) => onChange(next)}
        />
      );

    default:
      return (
        <label className="block">
          <FieldLabel field={field} />
          <SingleInput
            field={field}
            value={String(value ?? "")}
            onChange={(next) => onChange(field.kind === "number" ? Number(next) : next)}
            bare
          />
        </label>
      );
  }
}

function FieldLabel({ field }: { field: Field }) {
  return (
    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
      {field.label}
      {field.help && (
        <span className="ml-2 font-normal normal-case tracking-normal text-ink/65">
          {field.help}
        </span>
      )}
    </span>
  );
}

function SingleInput({
  field,
  value,
  onChange,
  suffix,
  warnEmpty = false,
  bare = false,
}: {
  field: Field;
  value: string;
  onChange: (next: string) => void;
  suffix?: string;
  warnEmpty?: boolean;
  bare?: boolean;
}) {
  const rows = "rows" in field ? field.rows ?? 3 : 3;
  const multiline = field.kind === "textarea" || field.kind === "richtext";
  const over = field.max ? value.length > field.max : false;
  const empty = warnEmpty && value.trim() === "";

  return (
    <div>
      {!bare && suffix && (
        <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-ink/65">
          {suffix}
        </span>
      )}
      {multiline ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="panel-input resize-y"
        />
      ) : (
        <input
          type={field.kind === "number" ? "number" : "text"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="panel-input"
        />
      )}
      <div className="mt-1 flex items-center justify-between gap-3 text-[10px]">
        <span className={empty ? "font-bold text-amber-700" : "text-transparent"}>
          {empty ? "Çeviri eksik" : "."}
        </span>
        {field.max && (
          <span className={over ? "font-bold text-rust" : "text-ink/65"}>
            {value.length}/{field.max}
            {over ? " — önerilen uzunluk aşıldı" : ""}
          </span>
        )}
      </div>
      {field.kind === "richtext" && (
        <p className="text-[10px] text-ink/65">
          Boş satır = yeni paragraf · **kalın** · [metin](adres)
        </p>
      )}
    </div>
  );
}

function StringListInput({
  label,
  itemLabel,
  value,
  onChange,
}: {
  label: string;
  itemLabel: string;
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div>
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
        {label}
      </span>
      <div className="space-y-2">
        {value.map((entry, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={entry}
              onChange={(event) => {
                const next = [...value];
                next[index] = event.target.value;
                onChange(next);
              }}
              className="panel-input"
              aria-label={`${itemLabel} ${index + 1}`}
            />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              aria-label={`${itemLabel} ${index + 1} sil`}
              className="grid size-11 shrink-0 place-items-center border border-ink/15 text-ink/65 hover:border-rust hover:text-rust"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, ""])}
        className="mt-2 inline-flex min-h-10 items-center gap-2 border border-ink/15 px-3 text-xs font-bold hover:border-ink"
      >
        <Plus size={14} />
        {itemLabel} ekle
      </button>
    </div>
  );
}

interface LinkItem {
  label: { tr: string; en: string };
  url: string;
}

function LinkListInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: LinkItem[];
  onChange: (next: LinkItem[]) => void;
}) {
  return (
    <div>
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
        {label}
      </span>
      <div className="space-y-3">
        {value.map((entry, index) => (
          <div key={index} className="grid gap-2 border border-ink/10 bg-[#faf9f6] p-3 sm:grid-cols-[1fr_1fr_auto]">
            <input
              value={entry.label.tr}
              onChange={(event) => {
                const next = [...value];
                next[index] = { ...entry, label: { ...entry.label, tr: event.target.value } };
                onChange(next);
              }}
              placeholder="Bağlantı adı"
              className="panel-input"
              aria-label={`Bağlantı ${index + 1} adı`}
            />
            <input
              value={entry.url}
              onChange={(event) => {
                const next = [...value];
                next[index] = { ...entry, url: event.target.value };
                onChange(next);
              }}
              placeholder="https://"
              className="panel-input"
              aria-label={`Bağlantı ${index + 1} adresi`}
            />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              aria-label={`Bağlantı ${index + 1} sil`}
              className="grid size-11 place-items-center border border-ink/15 text-ink/65 hover:border-rust hover:text-rust"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() =>
          onChange([...value, { label: { tr: "", en: "" }, url: "" }])
        }
        className="mt-2 inline-flex min-h-10 items-center gap-2 border border-ink/15 px-3 text-xs font-bold hover:border-ink"
      >
        <Plus size={14} />
        Bağlantı ekle
      </button>
    </div>
  );
}
