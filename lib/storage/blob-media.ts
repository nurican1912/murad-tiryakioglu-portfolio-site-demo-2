// Vercel Blob tabanlı görsel deposu — üretim ortamı.
import { del, list, put } from "@vercel/blob";
import type { MediaItem, MediaStore } from "@/lib/storage/types";

function safeName(name: string) {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "gorsel";
}

export function createBlobMediaStore(token: string): MediaStore {
  return {
    label: "vercel blob",
    writable: true,

    async upload(file, folder): Promise<MediaItem> {
      const blob = await put(`${folder}/${safeName(file.name)}`, file, {
        access: "public",
        addRandomSuffix: true,
        token,
      });
      return {
        url: blob.url,
        key: blob.pathname,
        size: file.size,
        uploadedAt: new Date().toISOString(),
      };
    },

    async remove(key): Promise<void> {
      await del(key, { token });
    },

    async list(folder): Promise<MediaItem[]> {
      const result = await list({ prefix: folder ? `${folder}/` : undefined, token });
      return result.blobs
        .map((blob) => ({
          url: blob.url,
          key: blob.pathname,
          size: blob.size,
          uploadedAt: blob.uploadedAt.toISOString(),
        }))
        .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
    },
  };
}
