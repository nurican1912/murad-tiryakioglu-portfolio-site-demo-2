"use client";

// Medya kitaplığı: yüklenen görselleri listeler ve siler.
import Image from "next/image";
import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { removeMedia } from "@/lib/panel/actions";
import type { MediaItem } from "@/lib/storage/types";

export function MediaLibrary({
  items,
  writable,
  label,
}: {
  items: MediaItem[];
  writable: boolean;
  label: string;
}) {
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div>
      <header className="border-b border-ink/10 pb-5">
        <h1 className="font-display text-4xl">Medya</h1>
        <p className="mt-2 text-sm text-ink/65">
          Yüklenen görseller · depo: {label} · {items.length} dosya
        </p>
        <p className="mt-2 text-xs text-ink/65">
          Yeni görsel yüklemek için ilgili kaydın düzenleme ekranını kullanın
          (örneğin bir kitabın kapağı için Kitaplar bölümü).
        </p>
      </header>

      {notice && (
        <p role="status" className="mt-4 border border-ink/15 bg-white p-3 text-xs">
          {notice}
        </p>
      )}

      {items.length === 0 ? (
        <p className="mt-6 border border-dashed border-ink/20 p-8 text-center text-sm text-ink/65">
          Henüz görsel yüklenmemiş.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.key} className="border border-ink/10 bg-white p-3">
              <div className="relative aspect-[2/3]">
                <Image src={item.url} alt="" fill className="object-contain" sizes="200px" />
              </div>
              <p className="mt-3 truncate text-[10px] font-bold text-ink/65">
                {item.key.split("/").pop()}
              </p>
              <p className="text-[10px] text-ink/65">{Math.round(item.size / 1024)} KB</p>
              {writable && (
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => {
                    if (!confirm("Bu görsel kalıcı olarak silinecek. Emin misiniz?")) return;
                    startTransition(async () => {
                      try {
                        await removeMedia(item.key);
                        setNotice("Görsel silindi.");
                      } catch (error) {
                        setNotice(error instanceof Error ? error.message : "Silinemedi.");
                      }
                    });
                  }}
                  className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 border border-ink/15 text-xs font-bold hover:border-rust hover:text-rust disabled:opacity-40"
                >
                  <Trash2 size={13} />
                  Sil
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
