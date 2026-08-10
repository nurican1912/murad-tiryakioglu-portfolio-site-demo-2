// Depo seçimi.
//
// DATABASE_URL tanımlıysa Postgres, değilse dosya deposu kullanılır.
// Uygulamanın geri kalanı hangisinin seçildiğini bilmez — tek bilmesi gereken
// ContentStore arayüzü.
import { createFileStore } from "@/lib/store/file-store";
import { createPostgresStore } from "@/lib/store/postgres-store";
import type { ContentStore } from "@/lib/store/types";

let instance: ContentStore | null = null;

export function getStore(): ContentStore {
  if (instance) return instance;
  const url = process.env.DATABASE_URL;
  instance = url ? createPostgresStore(url) : createFileStore();
  return instance;
}

/** Panelde "içerik nerede saklanıyor, düzenlenebilir mi" bilgisini göstermek için. */
export function getStoreStatus() {
  const store = getStore();
  return {
    label: store.label,
    writable: store.writable,
    message: store.writable
      ? null
      : "Veritabanı bağlı değil ve bu ortamda dosyaya yazılamıyor. Değişiklikler kalıcı olmaz.",
  };
}

export type { ContentStore };
