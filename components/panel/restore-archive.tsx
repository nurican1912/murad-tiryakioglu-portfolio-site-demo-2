"use client";

// Silinen kayıtlar 30 gün arşivde bekler; buradan geri alınır.
import { useTransition } from "react";
import { Undo2 } from "lucide-react";
import { restoreItem } from "@/lib/panel/collection-actions";
import { collections, type CollectionId } from "@/lib/panel/collections";
import type { ArchiveEntry } from "@/lib/store/types";

export function RestoreArchive({ entries }: { entries: ArchiveEntry[] }) {
  const [pending, startTransition] = useTransition();
  if (entries.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl">Arşiv</h2>
      <p className="mt-1 text-xs text-ink/65">
        Silinen kayıtlar 30 gün burada bekler, sonra kalıcı olarak kaldırılır.
      </p>
      <ul className="mt-4 space-y-2">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="flex flex-wrap items-center justify-between gap-3 border border-ink/10 bg-white p-4"
          >
            <div>
              <p className="text-sm font-semibold">
                {collections[entry.kind as CollectionId]?.label ?? entry.kind}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/65">
                {new Date(entry.deletedAt).toLocaleDateString("tr-TR")} tarihinde silindi
              </p>
            </div>
            <button
              type="button"
              disabled={pending}
              onClick={() => startTransition(() => restoreItem(entry.id))}
              className="inline-flex min-h-11 items-center gap-2 border border-ink/15 px-3 text-xs font-bold hover:border-ink disabled:opacity-50"
            >
              <Undo2 size={14} />
              Geri al
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
