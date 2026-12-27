"use client";

import Image from "next/image";
import { LogoWordmark } from "@/components/logo";
import { useEffect, useRef, useState } from "react";
import { TRY_URL } from "@/lib/config";

/**
 * "The Open Board" footer.
 * A large dotted-grid board: a gold curve draws the huge SeeBoard wordmark
 * once when it enters view, then visitors can draw on the board themselves
 * (gold / iris / coral / mint) and clear it. On touch screens drawing only
 * starts after tapping "Draw", so scrolling never gets stuck.
 */

const COLORS = [
  { name: "Gold", value: "#FFC145" },
  { name: "Iris", value: "#7B8CFF" },
  { name: "Coral", value: "#FF7A5C" },
  { name: "Mint", value: "#5FE3B5" },
] as const;

type Stroke = { color: string; points: { x: number; y: number }[] };

export function Footer() {
  const boardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const drawingRef = useRef<Stroke | null>(null);
  const [inView, setInView] = useState(false);
  const [color, setColor] = useState<string>(COLORS[0].value);
  const [drawMode, setDrawMode] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);

  // Draw the wordmark once, when the board first enters view.
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paint = () => {
    const canvas = canvasRef.current;
    const board = boardRef.current;
    if (!canvas || !board) return;
    const rect = board.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of strokesRef.current) {
      if (stroke.points.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = 3.5;
      stroke.points.forEach((p, i) => {
        const x = p.x * rect.width;
        const y = p.y * rect.height;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
  };

  useEffect(() => {
    paint();
    const onResize = () => paint();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pointFromEvent = (e: React.PointerEvent) => {
    const rect = boardRef.current!.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  const canDraw = (e: React.PointerEvent) => e.pointerType !== "touch" || drawMode;

  const onPointerDown = (e: React.PointerEvent) => {
    if (!canDraw(e)) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const stroke: Stroke = { color, points: [pointFromEvent(e)] };
    drawingRef.current = stroke;
    strokesRef.current.push(stroke);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const stroke = drawingRef.current;
    if (!stroke) return;
    stroke.points.push(pointFromEvent(e));
    paint();
  };

  const endStroke = () => {
    if (drawingRef.current && drawingRef.current.points.length > 1) setHasDrawing(true);
    drawingRef.current = null;
  };

  const clear = () => {
    strokesRef.current = [];
    drawingRef.current = null;
    setHasDrawing(false);
    paint();
  };

  return (
    <footer className="border-t hairline">
      {/* The board */}
      <div
        ref={boardRef}
        className="board-dots relative overflow-hidden"
        aria-label="Open board — draw on it"
      >
        <div className="mx-auto w-full max-w-6xl px-5 pb-6 pt-14 sm:pt-20">
          <p className="text-center font-serif text-lg italic text-muted">
            This board is open. Draw something.
          </p>

          <svg
            viewBox="0 0 1000 270"
            className="mx-auto mt-2 block h-auto w-full max-w-4xl select-none"
            role="img"
            aria-label="SeeBoard"
          >
            <text
              x="500"
              y="165"
              textAnchor="middle"
              fontSize="158"
              fontWeight="600"
              letterSpacing="-5"
              className={`wordmark ${inView ? "wordmark-in" : ""}`}
            >
              <tspan fontStyle="italic" fontWeight="500" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>See</tspan>
              <tspan dx="14" style={{ fontFamily: "var(--font-jakarta), sans-serif" }}>Board</tspan>
            </text>
            <path
              d="M60,222 Q500,138 940,214"
              fill="none"
              stroke="#FFC145"
              strokeWidth="5"
              strokeLinecap="round"
              pathLength={100}
              className={`wordmark-curve ${inView ? "wordmark-curve-in" : ""}`}
            />
            <circle
              cx="940"
              cy="214"
              r="9"
              fill="#FFC145"
              className={`wordmark-point ${inView ? "wordmark-point-in" : ""}`}
            />
          </svg>

          {/* Controls stay above the drawing canvas and readable. */}
          <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Chalk colour">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  aria-pressed={color === c.value}
                  aria-label={`${c.name} chalk`}
                  className={`grid h-11 w-11 place-items-center rounded-full border transition-colors ${
                    color === c.value ? "border-white/50" : "hairline hover:border-white/30"
                  }`}
                >
                  <span
                    className="block h-5 w-5 rounded-full"
                    style={{ backgroundColor: c.value }}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setDrawMode((v) => !v)}
              aria-pressed={drawMode}
              className={`min-h-11 rounded-full border px-5 font-medium transition-colors ${
                drawMode
                  ? "border-gold/60 text-gold"
                  : "hairline text-ink hover:border-white/30"
              }`}
            >
              {drawMode ? "Done drawing" : "Draw"}
            </button>
            <button
              type="button"
              onClick={clear}
              disabled={!hasDrawing}
              className="min-h-11 rounded-full border hairline px-5 font-medium text-ink transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear board
            </button>
          </div>
          <p className="relative z-20 mt-3 text-center text-sm text-muted">
            {drawMode
              ? "Drawing on — drag on the board. Tap “Done drawing” to scroll again."
              : "On a phone, tap Draw first so scrolling never gets stuck."}
          </p>
        </div>

        {/* Visitor drawing layer */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          className="absolute inset-0 z-10 h-full w-full"
          style={{ touchAction: drawMode ? "none" : "pan-y" }}
        />
      </div>

      {/* Existing footer line + links, kept readable below the board */}
      <div className="border-t hairline bg-board">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-x-6 gap-y-3 px-5 py-8 text-center text-sm text-muted md:flex-row md:flex-wrap md:text-left">
          <span className="flex items-center gap-2 font-semibold text-ink">
            <Image src="/logo.svg" alt="" width={22} height={22} />
            <LogoWordmark className="text-base" />
          </span>
          <span>Ask anything. Watch it drawn and explained.</span>
          <nav className="flex gap-5 md:ml-auto" aria-label="Footer">
            <a href="#top" className="flex min-h-11 items-center hover:text-ink">
              How it works
            </a>
            <a href="#pricing" className="flex min-h-11 items-center hover:text-ink">
              Pricing
            </a>
            <a
              href={TRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center hover:text-ink"
            >
              Open SeeBoard
            </a>
          </nav>
        </div>
        <p className="mx-5 border-t hairline pb-6 pt-5 text-center text-xs text-muted md:mx-auto md:max-w-6xl md:border-0 md:pt-0">© SeeBoard 2026–2027 · All rights reserved</p>
      </div>
    </footer>
  );
}
