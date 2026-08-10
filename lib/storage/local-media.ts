// Yerel görsel deposu — geliştirme ortamı için.
// Dosyalar public/uploads altına yazılır. Vercel'de dosya sistemi salt okunur
// olduğu için orada bu depo yazma yapmaz; üretimde Blob deposu kullanılır.
import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { MediaItem, MediaStore } from "@/lib/storage/types";

const ROOT = join(process.cwd(), "public", "uploads");

function canWrite() {
  return process.env.VERCEL !== "1";
}

/** Dosya adını güvenli hâle getirir: yol ayracı ve beklenmedik karakter bırakmaz. */
function safeName(name: string) {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return `${Date.now()}-${cleaned || "gorsel"}`;
}

export function createLocalMediaStore(): MediaStore {
  return {
    label: "yerel klasör",
    writable: canWrite(),

    async upload(file, folder): Promise<MediaItem> {
      if (!canWrite()) {
        throw new Error(
          "Bu ortamda dosya yüklenemez. Görsel yükleme için BLOB_READ_WRITE_TOKEN tanımlayın.",
        );
      }
      const dir = join(ROOT, folder);
      await mkdir(dir, { recursive: true });
      const name = safeName(file.name);
      const bytes = Buffer.from(await file.arrayBuffer());
      await writeFile(join(dir, name), bytes);
      return {
        url: `/uploads/${folder}/${name}`,
        key: `${folder}/${name}`,
        size: bytes.byteLength,
        uploadedAt: new Date().toISOString(),
      };
    },

    async remove(key): Promise<void> {
      if (!canWrite()) throw new Error("Bu ortamda dosya silinemez.");
      // Yol dışına çıkmaya çalışan anahtarları reddet.
      if (key.includes("..")) throw new Error("Geçersiz dosya anahtarı.");
      await unlink(join(ROOT, key));
    },

    async list(folder): Promise<MediaItem[]> {
      const folders: Array<"covers" | "portraits"> = folder
        ? [folder]
        : ["covers", "portraits"];
      const items: MediaItem[] = [];
      for (const current of folders) {
        const dir = join(ROOT, current);
        let names: string[];
        try {
          names = await readdir(dir);
        } catch {
          continue;
        }
        for (const name of names) {
          const info = await stat(join(dir, name));
          items.push({
            url: `/uploads/${current}/${name}`,
            key: `${current}/${name}`,
            size: info.size,
            uploadedAt: info.mtime.toISOString(),
          });
        }
      }
      return items.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
    },
  };
}
