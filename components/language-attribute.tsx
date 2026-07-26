"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function LanguageAttribute() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "tr";
  }, [pathname]);

  return null;
}
