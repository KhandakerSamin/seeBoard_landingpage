import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SeeBoard — Ask anything. Watch it drawn and explained.";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(150deg,#0a1830 0%,#050c17 55%,#0b1e3a 100%)", color: "#EAF1FF", padding: "64px 72px", position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: -80, top: -80, width: 420, height: 420, borderRadius: 999, background: "rgba(47,107,255,.28)", display: "flex" }} />
        <div style={{ position: "absolute", right: 140, bottom: -140, width: 320, height: 320, borderRadius: 999, background: "rgba(255,193,69,.16)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#2160D6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: "#FFC145", fontWeight: 700 }}>∿</div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>SeeBoard</div>
        </div>
        <div style={{ marginTop: 72, fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
          Ask anything. Watch it drawn and explained.
        </div>
        <div style={{ marginTop: 30, fontSize: 32, color: "#A9BCDD", maxWidth: 860, lineHeight: 1.35 }}>
          An AI whiteboard tutor that draws, animates and narrates — in English or Bangla.
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ background: "#2160D6", borderRadius: 999, padding: "14px 30px", fontSize: 26, fontWeight: 600 }}>Try SeeBoard free</div>
          <div style={{ fontSize: 26, color: "#A9BCDD" }}>seeboard.online</div>
        </div>
      </div>
    ),
    size,
  );
}
