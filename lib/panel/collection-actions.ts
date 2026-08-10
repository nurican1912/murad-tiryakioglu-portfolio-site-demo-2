"use server";

import { revalidatePath } from "next/cache";
import { isSignedIn } from "@/lib/auth/session";
import { getContent } from "@/lib/content";
import {
  collections,
  readCollection,
  writeCollection,
  type CollectionId,
  type CollectionItem,
} from "@/lib/panel/collections";
import { getStore } from "@/lib/store";
import type { ArchiveEntry, SiteContent } from "@/lib/store/types";

const ARCHIVE_DAYS = 30;

async function load(): Promise<SiteContent> {
  if (!(await isSignedIn())) throw new Error("Bu işlem için giriş gerekiyor.");
  return structuredClone(await getContent());
}

async function persist(content: SiteContent) {
  await getStore().write(content);
  revalidatePath("/", "layout");
}

/** Süresi dolmuş arşiv kayıtlarını temizler. */
function pruneArchive(archive: ArchiveEntry[]): ArchiveEntry[] {
  const cutoff = Date.now() - ARCHIVE_DAYS * 24 * 60 * 60 * 1000;
  return archive.filter((entry) => Date.parse(entry.deletedAt) > cutoff);
}

/** Sıra numaralarını 1'den başlayarak yeniden verir. */
function renumber(items: CollectionItem[]): CollectionItem[] {
  return items.map((item, index) => ({ ...item, display_order: index + 1 }));
}

export async function saveItem(id: CollectionId, item: CollectionItem) {
  const content = await load();
  const definition = collections[id];
  const items = readCollection(content, id);
  const index = items.findIndex((entry) => entry.id === item.id);

  let next = index === -1 ? [...items, item] : items.map((e) => (e.id === item.id ? item : e));

  // "Öne çıkan" sınırı: yeni işaretlenen kayıt öne alınır, en eskisi düşer.
  if (definition.featuredLimit && item.featured) {
    let remaining = definition.featuredLimit - 1;
    next = next.map((entry) => {
      if (entry.id === item.id) return entry;
      if (!entry.featured) return entry;
      if (remaining > 0) {
        remaining -= 1;
        return entry;
      }
      return { ...entry, featured: false };
    });
  }

  await persist(writeCollection(content, id, next));
}

export async function deleteItem(id: CollectionId, itemId: string) {
  const content = await load();
  const items = readCollection(content, id);
  const target = items.find((entry) => entry.id === itemId);
  if (!target) return;

  // Silinen kayıt 30 gün arşivde bekler, panelden geri alınabilir.
  const archive = pruneArchive(content.archive ?? []);
  archive.unshift({
    id: itemId,
    kind: id as ArchiveEntry["kind"],
    deletedAt: new Date().toISOString(),
    payload: target,
  });

  const next = renumber(items.filter((entry) => entry.id !== itemId));
  await persist({ ...writeCollection(content, id, next), archive });
}

export async function restoreItem(itemId: string) {
  const content = await load();
  const archive = pruneArchive(content.archive ?? []);
  const entry = archive.find((candidate) => candidate.id === itemId);
  if (!entry) return;

  const id = entry.kind as CollectionId;
  const items = readCollection(content, id);
  const restored = entry.payload as CollectionItem;
  const next = renumber([...items, { ...restored, display_order: items.length + 1 }]);

  await persist({
    ...writeCollection(content, id, next),
    archive: archive.filter((candidate) => candidate.id !== itemId),
  });
}

export async function moveItem(id: CollectionId, itemId: string, direction: -1 | 1) {
  const content = await load();
  const items = [...readCollection(content, id)].sort(
    (a, b) => a.display_order - b.display_order,
  );
  const index = items.findIndex((entry) => entry.id === itemId);
  const target = index + direction;
  if (index === -1 || target < 0 || target >= items.length) return;

  [items[index], items[target]] = [items[target], items[index]];
  await persist(writeCollection(content, id, renumber(items)));
}

export async function toggleStatus(id: CollectionId, itemId: string) {
  const content = await load();
  const key = collections[id].statusKey;
  const items = readCollection(content, id).map((entry) =>
    entry.id === itemId
      ? { ...entry, [key]: entry[key] === "published" ? "draft" : "published" }
      : entry,
  );
  await persist(writeCollection(content, id, items));
}
