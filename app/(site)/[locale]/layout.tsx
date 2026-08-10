import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { getAppearance } from "@/lib/content";
import { resolveAccent } from "@/lib/panel/accents";
import type { Locale } from "@/data/types";
import "@/app/globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://murad-tiryakioglu-portfolio-site-de.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Doç. Dr. Murad Tiryakioğlu",
    template: "%s — Murad Tiryakioğlu",
  },
  description:
    "Doç. Dr. Murad Tiryakioğlu’nun yerli üretim, teknoloji, afet ve göç ekonomisi üzerine iki dilli akademik portfolyosu.",
};

export function generateStaticParams() {
  return [{ locale: "tr" }, { locale: "en" }];
}

function isLocale(value: string): value is Locale {
  return value === "tr" || value === "en";
}

/**
 * Sitenin kök düzeni. Dil etiketi burada, sunucuda üretiliyor —
 * artık /en sayfaları da doğru dille işaretleniyor.
 */
export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const accent = resolveAccent((await getAppearance()).accent);

  return (
    <html
      lang={locale}
      className={`${displayFont.variable} ${bodyFont.variable}`}
      // Panelden seçilen vurgu rengi tek değişken üzerinden uygulanır.
      style={{ "--rust": accent.channels } as React.CSSProperties}
    >
      <body>{children}</body>
    </html>
  );
}
