import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1e3f",
          color: "#d9a05b",
          fontSize: 22,
          fontFamily: "Georgia, serif",
        }}
      >
        ✈
      </div>
    ),
    { ...size },
  );
}
