/** Yüklenmiş bir görselin kaydı. */
export interface MediaItem {
  /** Sitede kullanılacak adres. */
  url: string;
  /** Silme işleminde kullanılan anahtar. */
  key: string;
  size: number;
  uploadedAt: string;
}

/**
 * Görsel deposu arayüzü.
 *
 * İçerik deposunda olduğu gibi: uygulamanın geri kalanı yalnızca bu arayüzü
 * tanır. Yerel klasörden Vercel Blob'a geçmek tek dosyayı değiştirmek demek.
 */
export interface MediaStore {
  readonly label: string;
  readonly writable: boolean;
  upload(file: File, folder: "covers" | "portraits"): Promise<MediaItem>;
  remove(key: string): Promise<void>;
  list(folder?: "covers" | "portraits"): Promise<MediaItem[]>;
}
