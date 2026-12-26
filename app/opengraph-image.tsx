import { ImageResponse } from "next/og";

export const alt = "SeeBoard — Ask anything. Watch it drawn and explained.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0A0A0C",
          color: "#EDEDEF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#2160D6" />
            <path d="M15 18Q29.5 62 44 18" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M25.84 48.36L45.16 24.11" stroke="#FFC145" strokeWidth="4" strokeLinecap="round" />
            <circle cx="35.5" cy="36.23" r="4.4" fill="#FFC145" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 600 }}>SeeBoard</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 72, lineHeight: 1.1, fontWeight: 600, maxWidth: 980 }}>
          Ask anything. Watch it drawn and explained.
        </div>
        <div style={{ marginTop: 32, fontSize: 32, color: "#8A8A93", maxWidth: 940 }}>
          An AI whiteboard tutor that teaches by drawing, animating and narrating — in English or Bangla.
        </div>
      </div>
    ),
    size,
  );
}
