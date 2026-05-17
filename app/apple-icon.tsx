import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #0b1e3f 0%, #1e3a6b 100%)",
          color: "#d9a05b",
          fontSize: 110,
          fontFamily: "Georgia, serif",
        }}
      >
        ✈
      </div>
    ),
    { ...size },
  );
}
