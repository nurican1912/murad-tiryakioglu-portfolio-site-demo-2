"use client";

// Her içerik türü için ortak liste + form ekranı.
// Ekranın tamamı koleksiyon tanımından üretilir; tür başına ayrı kod yazılmaz.
import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { FieldInput } from "@/components/panel/field-input";
import {
  deleteItem,
  moveItem,
  saveItem,
  toggleStatus,
} from "@/lib/panel/collection-actions";
import {
  collections,
  type CollectionDefinition,
  type CollectionId,
  type CollectionItem,
} from "@/lib/panel/collections";

export function CollectionManager({
  collectionId,
  items,
}: {
  collectionId: CollectionId;
  items: CollectionItem[];
}) {
  // Tanım fonksiyon içerdiği için sunucudan geçirilemez; burada okunur.
  const definition = collections[collectionId];
  const [editing, setEditing] = useState<CollectionItem | null>(null);
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);

  function run(work: () => Promise<void>, message: string) {
    startTransition(async () => {
      try {
        await work();
        setNotice(message);
      } catch (error) {
        setNotice(error instanceof Error ? error.message : "İşlem başarısız.");
      }
    });
  }

  const featuredCount = items.filter((item) => item.featured).length;

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
        <div>
          <h1 className="font-display text-4xl">{definition.label}</h1>
          <p className="mt-2 text-xs text-ink/65">
            {items.length} kayıt
            {definition.featuredLimit
              ? ` · ${featuredCount}/${definition.featuredLimit} öne çıkan`
              : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(definition.create(items.length + 1))}
          className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-xs font-bold uppercase tracking-[0.08em] text-white"
        >
          <Plus size={15} />
          Yeni ekle
        </button>
      </header>

      {notice && (
        <p role="status" className="mt-4 border border-ink/15 bg-white p-3 text-xs">
          {notice}
        </p>
      )}

      <ul className="mt-6 space-y-2">
        {items.length === 0 && (
          <li className="border border-dashed border-ink/20 p-8 text-center text-sm text-ink/65">
            Henüz kayıt yok. “Yeni ekle” ile başlayabilirsiniz.
          </li>
        )}
        {items.map((item, index) => {
          const published = item[definition.statusKey] === "published";
          return (
            <li
              key={item.id}
              className="grid gap-3 border border-ink/10 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold">{definition.titleOf(item)}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em]">
                  <span className={published ? "text-emerald-700" : "text-amber-700"}>
                    {published ? "Yayında" : "Taslak"}
                  </span>
                  {Boolean(item.featured) && <span className="text-rust">Öne çıkan</span>}
                  <span className="text-ink/65">sıra {item.display_order}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                <IconButton
                  label="Yukarı taşı"
                  disabled={index === 0 || pending}
                  onClick={() => run(() => moveItem(definition.id, item.id, -1), "Sıra değişti.")}
                >
                  <ArrowUp size={15} />
                </IconButton>
                <IconButton
                  label="Aşağı taşı"
                  disabled={index === items.length - 1 || pending}
                  onClick={() => run(() => moveItem(definition.id, item.id, 1), "Sıra değişti.")}
                >
                  <ArrowDown size={15} />
                </IconButton>
                <IconButton
                  label={published ? "Taslağa al" : "Yayına al"}
                  disabled={pending}
                  onClick={() =>
                    run(
                      () => toggleStatus(definition.id, item.id),
                      published ? "Taslağa alındı." : "Yayına alındı.",
                    )
                  }
                >
                  {published ? <EyeOff size={15} /> : <Eye size={15} />}
                </IconButton>
                <IconButton label="Düzenle" onClick={() => setEditing(item)}>
                  <Pencil size={15} />
                </IconButton>
                <IconButton
                  label="Sil"
                  tone="danger"
                  disabled={pending}
                  onClick={() => {
                    if (!confirm("Bu kayıt arşive taşınacak. 30 gün içinde geri alınabilir.")) return;
                    run(() => deleteItem(definition.id, item.id), "Arşive taşındı.");
                  }}
                >
                  <Trash2 size={15} />
                </IconButton>
              </div>
            </li>
          );
        })}
      </ul>

      {editing && (
        <ItemEditor
          definition={definition}
          item={editing}
          onClose={() => setEditing(null)}
          onSave={(next) => {
            run(() => saveItem(definition.id, next), "Kaydedildi.");
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function IconButton({
  children,
  label,
  onClick,
  disabled = false,
  tone = "neutral",
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  tone?: "neutral" | "danger";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid size-11 place-items-center border transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
        tone === "danger"
          ? "border-ink/15 text-ink/65 hover:border-rust hover:bg-rust hover:text-white"
          : "border-ink/15 text-ink/65 hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function ItemEditor({
  definition,
  item,
  onClose,
  onSave,
}: {
  definition: CollectionDefinition;
  item: CollectionItem;
  onClose: () => void;
  onSave: (next: CollectionItem) => void;
}) {
  const [draft, setDraft] = useState<CollectionItem>(item);

  return (
    <div className="fixed inset-0 z-50 flex bg-ink/45 p-0 backdrop-blur-sm sm:p-6">
      <div className="ml-auto flex h-full w-full max-w-2xl flex-col bg-[#f8f7f3]">
        <header className="flex min-h-14 items-center justify-between gap-3 border-b border-ink/10 bg-white px-4">
          <h2 className="font-display text-xl">{definition.titleOf(draft) || "Yeni kayıt"}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="grid size-11 place-items-center border border-ink/15"
          >
            <X size={17} />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">
          {definition.fields.map((field) => (
            <FieldInput
              key={field.key}
              field={field}
              value={draft[field.key]}
              onChange={(next) => setDraft((current) => ({ ...current, [field.key]: next }))}
            />
          ))}
        </div>

        <footer className="flex flex-wrap gap-2 border-t border-ink/10 bg-white p-4">
          <button
            type="button"
            onClick={() => onSave({ ...draft, [definition.statusKey]: "published" })}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-ink px-4 text-xs font-bold uppercase tracking-[0.08em] text-white"
          >
            <Save size={15} />
            Kaydet ve yayınla
          </button>
          <button
            type="button"
            onClick={() => onSave({ ...draft, [definition.statusKey]: "draft" })}
            className="inline-flex min-h-12 items-center justify-center border border-ink/20 px-4 text-xs font-bold uppercase tracking-[0.08em]"
          >
            Taslak kaydet
          </button>
        </footer>
      </div>
    </div>
  );
}
