/**
 * Vurgu rengi seçenekleri.
 *
 * Serbest renk seçici bilinçli olarak yok: İletişim bölümünde renk tüm ekranı
 * kaplıyor ve üstündeki beyaz yazının okunabilir kalması gerekiyor. Buradaki
 * seçeneklerin hepsi beyaz metinle en az 4.5:1 kontrast verecek şekilde seçildi.
 */
export interface AccentOption {
  id: string;
  label: string;
  hex: string;
  /** CSS değişkeni için kanal değeri. */
  channels: string;
  /** Beyaz metinle kontrast oranı — seçim yapılırken gösterilir. */
  contrastOnWhiteText: number;
}

export const accentOptions: AccentOption[] = [
  { id: "rust", label: "Kiremit", hex: "#9f4937", channels: "159 73 55", contrastOnWhiteText: 6.03 },
  { id: "indigo", label: "Lacivert", hex: "#2f4470", channels: "47 68 112", contrastOnWhiteText: 8.72 },
  { id: "moss", label: "Yosun yeşili", hex: "#3d5544", channels: "61 85 68", contrastOnWhiteText: 8.16 },
  { id: "plum", label: "Erik", hex: "#6b3a55", channels: "107 58 85", contrastOnWhiteText: 8.24 },
  { id: "slate", label: "Antrasit", hex: "#3f4a52", channels: "63 74 82", contrastOnWhiteText: 8.5 },
];

export function resolveAccent(id: string): AccentOption {
  return accentOptions.find((option) => option.id === id) ?? accentOptions[0];
}
