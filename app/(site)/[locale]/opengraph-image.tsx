import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";

// Paylaşım kartı görseli. Sabit bir dosya yerine burada üretiliyor;
// profil bilgisi panelden değiştiğinde kart da kendiliğinden güncelleniyor.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Murad Tiryakioğlu — Akademik Portfolyo";

export default async function OpengraphImage({
  params,
}: {
  params: { locale: string };
}) {
  const profile = await getProfile();
  const locale = params.locale === "en" ? "en" : "tr";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2efe8",
          color: "#142026",
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #142026",
              fontSize: 30,
            }}
          >
            MT
          </div>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#9f4937" }}>
            {profile.title[locale].toLocaleUpperCase(locale)}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Murad</div>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3, marginLeft: 60 }}>
            Tiryakioğlu
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <span>{profile.institution[locale]}</span>
          <span style={{ color: "#9f4937" }}>
            {locale === "tr" ? "Akademik Portfolyo" : "Academic Portfolio"}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
