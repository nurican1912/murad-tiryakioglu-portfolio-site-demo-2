// Sunucu bileşeni — yönetici çubuğu yalnızca giriş yapmış kullanıcıya görünür.
// Kontrol sunucuda yapılır; tarayıcı tarafında açılabilecek bir anahtar yoktur.
//
// Konum: sağ altta. Eskiden ekranın üstünde ortalanmıştı ve sabit üst menünün
// tam üzerine oturup site navigasyonunu tamamen kapatıyordu.
// Mobilde hiç gösterilmez — orada ekranın altındaki düzenleme çubuğu zaten
// panele geçiş sağlıyor, ikisi aynı yere denk gelirdi.
import Link from "next/link";
import { isSignedIn } from "@/lib/auth/session";

export async function AdminBar({
  labels,
}: {
  labels: { manage: string; newBook: string };
}) {
  if (!(await isSignedIn())) return null;
  return (
    <aside
      className="fixed bottom-4 right-4 z-50 hidden items-center gap-1 bg-ink p-2 text-white shadow-2xl lg:flex"
      aria-label="Site yönetimi"
    >
      <Link href="/panel" className="px-3 py-2 text-xs font-bold hover:bg-white/10">
        {labels.manage}
      </Link>
      <Link href="/panel/icerik/books" className="bg-rust px-3 py-2 text-xs font-bold">
        {labels.newBook}
      </Link>
    </aside>
  );
}
