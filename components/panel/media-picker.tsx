"use client";

// Görsel seçici: yüklü görsellerden seçme veya yeni yükleme.
// Yükleme sırasında oran kontrolü yapılır; yanlış oranlı görsel tasarımı bozar.
import Image from "next/image";
import { useEffect, useRef, useState, useTransition } from "react";
import { ImageIcon, Upload } from "lucide-react";
import { uploadMedia } from "@/lib/panel/actions";
import { listMedia } from "@/lib/panel/media-actions";
import type { MediaItem } from "@/lib/storage/types";

function parseAspect(aspect: string) {
  const [w, h] = aspect.split("/").map(Number);
  return w && h ? w / h : 1;
}

export function MediaPicker({
  value,
  folder,
  aspect,
  onChange,
}: {
  value: string;
  folder: "covers" | "portraits";
  aspect: string;
  onChange: (url: string) => void;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const target = parseAspect(aspect);

  useEffect(() => {
    listMedia(folder).then(setItems).catch(() => setItems([]));
  }, [folder]);

  async function handleFile(file: File) {
    setMessage(null);

    // Oran ve çözünürlük kontrolü — yüklemeden önce, tarayıcıda.
    const bitmap = await createImageBitmap(file).catch(() => null);
    if (bitmap) {
      const ratio = bitmap.width / bitmap.height;
      if (Math.abs(ratio - target) > 0.04) {
        setMessage(
          `Bu görselin oranı ${ratio.toFixed(2)}, beklenen ${target.toFixed(2)} (${aspect}). Kırpılmadan yüklerseniz kenarlarda boşluk kalır.`,
        );
      } else if (bitmap.width < 800) {
        setMessage(
          `Görsel ${bitmap.width} piksel genişliğinde. En az 800 piksel önerilir, daha küçüğü bulanık görünür.`,
        );
      }
    }

    const form = new FormData();
    form.set("file", file);
    form.set("folder", folder);
    startTransition(async () => {
      try {
        const item = await uploadMedia(form);
        setItems((current) => [item, ...current]);
        onChange(item.url);
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Yükleme başarısız.");
      }
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-start gap-4">
        <div
          className="relative w-24 shrink-0 border border-ink/10 bg-white"
          style={{ aspectRatio: aspect }}
        >
          {value ? (
            <Image src={value} alt="Seçili görsel" fill className="object-contain" sizes="96px" />
          ) : (
            <span className="grid h-full place-items-center text-ink/65">
              <ImageIcon size={20} />
            </span>
          )}
        </div>

        <div className="flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleFile(file);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={pending}
            className="inline-flex min-h-11 items-center gap-2 border border-ink/15 px-3 text-xs font-bold hover:border-ink disabled:opacity-50"
          >
            <Upload size={14} />
            {pending ? "Yükleniyor…" : "Görsel yükle"}
          </button>
          <p className="mt-2 text-[10px] text-ink/65">
            Önerilen oran {aspect}, en az 800 piksel genişlik.
          </p>
          {message && (
            <p role="status" className="mt-2 border border-amber-300 bg-amber-50 p-2 text-[11px] text-amber-900">
              {message}
            </p>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.url)}
              aria-label="Bu görseli seç"
              aria-pressed={value === item.url}
              className={`relative border bg-white transition-colors ${
                value === item.url ? "border-rust" : "border-ink/10 hover:border-ink/40"
              }`}
              style={{ aspectRatio: aspect }}
            >
              <Image src={item.url} alt="" fill className="object-contain" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
