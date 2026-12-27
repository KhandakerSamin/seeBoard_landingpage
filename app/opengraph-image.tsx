import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SeeBoard — Ask anything. Watch it drawn and explained.";

const symbols: [string, number, number, number, string][] = [
  ["π", 1010, 60, 64, "rgba(123,140,255,.5)"],
  ["x²", 880, 150, 44, "rgba(255,193,69,.45)"],
  ["√", 1080, 250, 56, "rgba(95,227,181,.4)"],
  ["∫", 950, 360, 60, "rgba(255,122,92,.4)"],
  ["∑", 1060, 470, 48, "rgba(123,140,255,.45)"],
  ["θ", 830, 480, 42, "rgba(169,188,221,.4)"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(150deg,#0a1830 0%,#050c17 60%,#081426 100%)", color: "#EAF1FF", padding: "60px 72px", position: "relative", fontFamily: "sans-serif" }}>
        {/* dotted board grid */}
        {Array.from({ length: 12 }).map((_, r) =>
          Array.from({ length: 20 }).map((_, c) => (
            <div key={`${r}-${c}`} style={{ position: "absolute", left: 40 + c * 58, top: 36 + r * 52, width: 5, height: 5, borderRadius: 999, background: "rgba(169,188,221,.16)", display: "flex" }} />
          )),
        )}
        {/* drawn curve + gold tangent, like the board */}
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M640 560 Q900 120 1160 90" fill="none" stroke="rgba(234,241,255,.85)" strokeWidth="5" strokeLinecap="round" />
          <path d="M820 430 L1080 250" fill="none" stroke="#FFC145" strokeWidth="5" strokeLinecap="round" />
          <circle cx="972" cy="326" r="13" fill="#FFC145" />
          <ellipse cx="972" cy="326" rx="86" ry="56" fill="none" stroke="#FF7A5C" strokeWidth="4" strokeDasharray="12 10" />
        </svg>
        {symbols.map(([t, x, y, fs, col]) => (
          <div key={t} style={{ position: "absolute", left: x, top: y, fontSize: fs, color: col, display: "flex", fontStyle: "italic" }}>{t}</div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 20, position: "relative" }}>
          <svg width="76" height="76" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#2160D6" />
            <path d="M10 48 Q32 6 54 16" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M24 44 L48 22" fill="none" stroke="#FFC145" strokeWidth="4" strokeLinecap="round" />
            <circle cx="40" cy="29" r="5" fill="#FFC145" />
          </svg>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>SeeBoard</div>
        </div>
        <div style={{ marginTop: 64, fontSize: 68, fontWeight: 700, lineHeight: 1.08, maxWidth: 820, position: "relative" }}>
          Ask anything. Watch it drawn and explained.
        </div>
        <div style={{ marginTop: 24, fontSize: 27, color: "#A9BCDD", maxWidth: 760, lineHeight: 1.4, position: "relative" }}>
          An AI whiteboard tutor that draws, animates and narrates — in English or Bangla.
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 18, position: "relative" }}>
          <div style={{ background: "#2160D6", borderRadius: 999, padding: "14px 32px", fontSize: 26, fontWeight: 600 }}>Try SeeBoard free</div>
          <div style={{ fontSize: 26, color: "#A9BCDD" }}>seeboard.online</div>
        </div>
      </div>
    ),
    size,
  );
}
