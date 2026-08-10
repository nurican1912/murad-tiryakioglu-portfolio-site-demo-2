import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";

const bodyFont = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "Site Yönetimi", template: "%s — Site Yönetimi" },
  robots: { index: false, follow: false },
};

/** Panelin kök düzeni. Arama motorlarına kapalı, arayüzü Türkçe. */
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
