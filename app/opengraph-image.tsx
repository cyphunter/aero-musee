import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";
export const alt = `${siteConfig.name} — Musée aéronautique et spatial`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "linear-gradient(135deg, #0b1e3f 0%, #1e3a6b 60%, #0a0a0a 100%)",
          color: "#fafaf7",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#b87333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0b1e3f",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            ✈
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase" }}>
              Morbihan Aéro Musée
            </div>
            <div style={{ fontSize: 18, color: "#d9a05b", marginTop: 4 }}>
              Vannes-Monterblanc · Bretagne
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.05,
              fontWeight: 600,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            Un siècle d'aviation, préservé.
          </div>
          <div
            style={{
              marginTop: 32,
              fontSize: 28,
              color: "rgba(250,250,247,0.7)",
              maxWidth: 800,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Trois hangars de 1940, une collection d'avions militaires, la conquête spatiale.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "rgba(250,250,247,0.5)",
            fontFamily: "system-ui, sans-serif",
            borderTop: "1px solid rgba(250,250,247,0.15)",
            paddingTop: 24,
          }}
        >
          <div>morbihan-aero-musee.fr</div>
          <div>Ouvert mai–septembre · 14h–18h30</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
