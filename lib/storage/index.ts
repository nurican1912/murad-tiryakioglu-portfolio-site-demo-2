// Görsel deposu seçimi.
// BLOB_READ_WRITE_TOKEN tanımlıysa Vercel Blob, değilse yerel klasör.
import { createBlobMediaStore } from "@/lib/storage/blob-media";
import { createLocalMediaStore } from "@/lib/storage/local-media";
import type { MediaStore } from "@/lib/storage/types";

let instance: MediaStore | null = null;

export function getMediaStore(): MediaStore {
  if (instance) return instance;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  instance = token ? createBlobMediaStore(token) : createLocalMediaStore();
  return instance;
}

export function getMediaStatus() {
  const store = getMediaStore();
  return {
    label: store.label,
    writable: store.writable,
    message: store.writable
      ? null
      : "Görsel yükleme bu ortamda kapalı. BLOB_READ_WRITE_TOKEN tanımlanmalı.",
  };
}

export type { MediaItem, MediaStore } from "@/lib/storage/types";
