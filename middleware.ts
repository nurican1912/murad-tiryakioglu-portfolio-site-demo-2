import { NextResponse, type NextRequest } from "next/server";

/**
 * Kök adres (/) dil önekli adrese kalıcı olarak yönlendirilir.
 *
 * Kalıcı (308) yönlendirme kullanılıyor: geçici yönlendirme arama motorlarına
 * "bu adres ileride değişebilir" mesajı verir ve ana sayfa için istenmez.
 *
 * Tarayıcının dil tercihi dikkate alınır; İngilizce tercih eden ziyaretçi
 * doğrudan /en adresine gider.
 */
export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const prefersEnglish = /^\s*en\b/i.test(accept) && !/^\s*tr\b/i.test(accept);
  const target = prefersEnglish ? "/en" : "/tr";
  return NextResponse.redirect(new URL(target, request.url), 308);
}

export const config = {
  matcher: "/",
};
