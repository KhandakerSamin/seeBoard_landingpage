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

export default async function OpengraphImage() {
  const [playfair, jakarta] = await Promise.all([
    fetch("https://fonts.gstatic.com/s/playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf").then((r) => r.arrayBuffer()),
    fetch("https://fonts.gstatic.com/s/plusjakartasans/v12/LDIbaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_TknNSg.ttf").then((r) => r.arrayBuffer()),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(150deg,#0a1830 0%,#050c17 60%,#081426 100%)", color: "#EAF1FF", padding: "60px 72px", position: "relative", fontFamily: "Jakarta" }}>
        {/* dotted board grid */}
        {Array.from({ length: 12 }).map((_, r) =>
          Array.from({ length: 20 }).map((_, c) => (
            <div key={`${r}-${c}`} style={{ position: "absolute", left: 40 + c * 58, top: 36 + r * 52, width: 5, height: 5, borderRadius: 999, background: "rgba(169,188,221,.16)", display: "flex" }} />
          )),
        )}
        {/* drawn curve + gold tangent, like the board */}
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
                    <path d="M960 450 L1140 300" fill="none" stroke="#FFC145" strokeWidth="5" strokeLinecap="round" />
          <circle cx="1058" cy="368" r="13" fill="#FFC145" />
          <ellipse cx="1058" cy="368" rx="86" ry="56" fill="none" stroke="#FF7A5C" strokeWidth="4" strokeDasharray="12 10" />
        </svg>
        {symbols.map(([t, x, y, fs, col]) => (
          <div key={t} style={{ position: "absolute", left: x, top: y, fontSize: fs, color: col, display: "flex", fontStyle: "italic" }}>{t}</div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 20, position: "relative" }}>
          <svg width="84" height="84" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#2160D6" /><path d="M15 18Q29.5 62 44 18" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" /><path d="M25.84 48.36L45.16 24.11" stroke="#FFC145" strokeWidth="4" strokeLinecap="round" /><circle cx="35.5" cy="36.23" r="4.4" fill="#FFC145" stroke="#FFFFFF" strokeWidth="2" /></svg>
          <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}><span style={{ fontSize: 60, fontFamily: "Playfair" }}>See</span><span style={{ fontSize: 52, fontWeight: 600, letterSpacing: -1 }}>Board</span></div>
        </div>
        <div style={{ marginTop: 64, fontSize: 62, fontWeight: 700, lineHeight: 1.08, maxWidth: 780, position: "relative" }}>
          Ask anything. Watch it drawn and explained.
        </div>
        <div style={{ marginTop: 24, fontSize: 27, color: "#A9BCDD", maxWidth: 760, lineHeight: 1.4, position: "relative" }}>
          An AI whiteboard tutor that draws, animates and narrates — in English or Bangla.
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, position: "relative" }}>
          <div style={{ background: "#2160D6", borderRadius: 999, padding: "14px 32px", fontSize: 26, fontWeight: 600 }}>Try SeeBoard free</div>
          <div style={{ fontSize: 26, fontWeight: 600, color: "#EAF1FF", border: "2.5px solid #FFC145", background: "rgba(255,193,69,.14)", borderRadius: 999, padding: "12px 28px", display: "flex" }}>seeboard.online</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Playfair", data: playfair, style: "italic" as const, weight: 500 as const },
        { name: "Jakarta", data: jakarta, style: "normal" as const, weight: 500 as const },
      ],
    },
  );
}
