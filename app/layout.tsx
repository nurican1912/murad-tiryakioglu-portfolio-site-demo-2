import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LanguageAttribute } from "@/components/language-attribute";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Doç. Dr. Murad Tiryakioğlu",
    template: "%s — Murad Tiryakioğlu",
  },
  description:
    "Doç. Dr. Murad Tiryakioğlu’nun yerli üretim, teknoloji, afet ve göç ekonomisi üzerine iki dilli akademik portfolyosu.",
  openGraph: {
    title: "Doç. Dr. Murad Tiryakioğlu",
    description:
      "Murad Tiryakioğlu’nun iki dilli akademik portfolyosu.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <LanguageAttribute />
        {children}
      </body>
    </html>
  );
}
