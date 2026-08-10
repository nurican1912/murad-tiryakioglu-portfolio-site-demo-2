// Dosya tabanlı depo — geliştirme ortamı ve veritabanı bağlanmadan önceki durum için.
//
// Vercel'de çalışan sunucunun dosya sistemi salt okunurdur; orada bu depo yalnızca
// okuma yapar, yazma isteği açık bir hata verir. Üretimde yazma için Postgres gerekir.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createSeedContent } from "@/lib/store/seed";
import type { ContentStore, SiteContent } from "@/lib/store/types";

const FILE = join(process.cwd(), "content", "site-content.json");

/** Yazılabilir bir dosya sistemi var mı? Vercel'in çalışma ortamında yoktur. */
function canWrite() {
  return process.env.VERCEL !== "1";
}

export function createFileStore(): ContentStore {
  return {
    label: "dosya",
    writable: canWrite(),

    async read(): Promise<SiteContent> {
      try {
        const raw = await readFile(FILE, "utf8");
        return JSON.parse(raw) as SiteContent;
      } catch {
        // Dosya henüz yoksa başlangıç içeriğiyle başla.
        return createSeedContent();
      }
    },

    async write(content: SiteContent): Promise<void> {
      if (!canWrite()) {
        throw new Error(
          "Bu ortamda dosyaya yazılamaz. Kalıcı düzenleme için DATABASE_URL tanımlayın.",
        );
      }
      await mkdir(dirname(FILE), { recursive: true });
      await writeFile(FILE, JSON.stringify(content, null, 2), "utf8");
    },
  };
}
