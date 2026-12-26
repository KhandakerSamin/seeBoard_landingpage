"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LIVE_URL } from "@/lib/config";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Wake the sleeping Render free server as soon as the landing page loads. */
export function WakeServer() {
  useEffect(() => {
    fetch(LIVE_URL, { mode: "no-cors" }).catch(() => {});
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* Hero: a board that draws itself, then lets you circle your doubt.  */
/* ------------------------------------------------------------------ */

type HotspotId = "curve" | "tangent" | "point";

const HOTSPOTS: Record<
  HotspotId,
  { x: number; y: number; label: string; question: string; answer: string }
> = {
  curve: {
    x: 150,
    y: 150,
    label: "Ask about the curve",
    question: "Why does the curve bend?",
    answer:
      "Because its slope keeps changing. On the left it falls steeply, at the bottom it is flat, then it climbs. A derivative measures that slope at every single point.",
  },
  point: {
    x: 350,
    y: 262,
    label: "Ask about the gold point",
    question: "What is this point?",
    answer:
      "That is the exact spot we are asking about. SeeBoard answers from the part you circled and the step you were on — you never have to describe where you got lost.",
  },
  tangent: {
    x: 430,
    y: 198,
    label: "Ask about the gold line",
    question: "Why this straight line?",
    answer:
      "It is the tangent: the straight line that just touches the curve at the gold point. Its slope is the derivative — how fast the curve is rising right there.",
  },
};

export function HeroBoard() {
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<HotspotId | null>(null);
  const [stroke, setStroke] = useState<{ x: number; y: number }[]>([]);
  const drawing = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setReady(false);
    const t = setTimeout(() => setReady(true), reduced ? 0 : 2600);
    return () => clearTimeout(t);
  }, [run, reduced]);

  const toSvg = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 560,
      y: ((e.clientY - r.top) / r.height) * 380,
    };
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || !ready) return; // touch: hotspots, scroll stays free
    drawing.current = true;
    setStroke([toSvg(e)]);
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    setStroke((s) => [...s, toSvg(e)]);
  };
  const onUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    if (stroke.length < 6) {
      setStroke([]);
      return;
    }
    const cx = stroke.reduce((a, p) => a + p.x, 0) / stroke.length;
    const cy = stroke.reduce((a, p) => a + p.y, 0) / stroke.length;
    const nearest = (Object.keys(HOTSPOTS) as HotspotId[]).sort(
      (a, b) =>
        Math.hypot(HOTSPOTS[a].x - cx, HOTSPOTS[a].y - cy) -
        Math.hypot(HOTSPOTS[b].x - cx, HOTSPOTS[b].y - cy),
    )[0];
    setSelected(nearest);
  };

  const replay = () => {
    setSelected(null);
    setStroke([]);
    setRun((r) => r + 1);
  };

  return (
    <div>
      <div className="board-dots relative overflow-hidden rounded-2xl border hairline bg-surface">
        <span className="absolute left-4 top-4 z-10 rounded-full border hairline bg-board/70 px-3 py-1 text-xs text-muted">
          Interactive demo
        </span>
        <button
          type="button"
          onClick={replay}
          className="absolute right-3 top-3 z-10 min-h-11 rounded-full px-3 text-xs text-muted transition-colors hover:text-ink"
        >
          ↻ Replay
        </button>

        <div className="relative" key={run}>
          <svg
            ref={svgRef}
            viewBox="0 0 560 380"
            className="block h-auto w-full cursor-crosshair"
            style={{ touchAction: "pan-y" }}
            role="img"
            aria-label="A curve with its gold tangent line and point, drawn step by step on a whiteboard"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {/* axes */}
            <motion.path
              d="M60 330 H510 M60 330 V40"
              fill="none"
              stroke="var(--hairline)"
              strokeWidth="1.5"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: EASE }}
            />
            {/* the curve */}
            <motion.path
              d="M80 60 Q280 520 480 60"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: reduced ? 0 : 0.5, ease: EASE }}
            />
            {/* the tangent */}
            <motion.path
              d="M270 326 L450 182"
              fill="none"
              stroke="#FFC145"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: reduced ? 0 : 1.9, ease: EASE }}
            />
            {/* the point */}
            <motion.circle
              cx="350"
              cy="262"
              r="9"
              fill="#FFC145"
              stroke="var(--board)"
              strokeWidth="3"
              initial={{ opacity: reduced ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: reduced ? 0 : 2.3 }}
            />
            <motion.text
              x="368"
              y="252"
              fill="var(--muted)"
              fontSize="15"
              fontStyle="italic"
              fontFamily="var(--font-serif)"
              initial={{ opacity: reduced ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 2.4 }}
            >
              slope here?
            </motion.text>
            {/* highlight around the chosen part */}
            {selected && (
              <ellipse
                cx={HOTSPOTS[selected].x}
                cy={HOTSPOTS[selected].y}
                rx="58"
                ry="42"
                fill="none"
                stroke="#FF7A5C"
                strokeWidth="2.5"
                strokeDasharray="7 6"
                className="drawn"
                style={{ "--dash": 320, "--draw-time": "0.7s" } as React.CSSProperties}
              />
            )}
            {/* the visitor's own circle */}
            {stroke.length > 1 && (
              <polyline
                points={stroke.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke="#FF7A5C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            )}
          </svg>

          {/* tappable / keyboard hotspots */}
          {ready &&
            (Object.keys(HOTSPOTS) as HotspotId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-label={HOTSPOTS[id].label}
                aria-pressed={selected === id}
                onClick={() => {
                  setStroke([]);
                  setSelected(id);
                }}
                className={`absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-colors ${
                  selected === id
                    ? "border-coral bg-coral/20"
                    : "hairline bg-board/40 hover:border-coral"
                } ${!selected ? "hotspot-pulse" : ""}`}
                style={{
                  left: `${(HOTSPOTS[id].x / 560) * 100}%`,
                  top: `${(HOTSPOTS[id].y / 380) * 100}%`,
                }}
              >
                <span className="h-2 w-2 rounded-full bg-coral" />
              </button>
            ))}
        </div>

        <p className="min-h-14 px-5 pb-5 pt-1 text-center font-serif text-lg italic text-ink/90 sm:text-xl" aria-live="polite">
          {selected
            ? HOTSPOTS[selected].question
            : ready
              ? "Confused about a part? Circle it — or tap a point — and ask."
              : "This curve keeps changing its slope. Watch…"}
        </p>
      </div>

      <div aria-live="polite" className="min-h-6">
        {selected && (
          <p className="fade-in mt-4 rounded-xl border hairline bg-surface px-5 py-4 text-[15px] leading-relaxed text-ink/90">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-coral">
              SeeBoard answers from your circle
            </span>
            {HOTSPOTS[selected].answer}
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* How it works: one board, five steps.                               */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    title: "Ask",
    text: "Type it, say it, sketch it, or upload your notes. No perfect wording needed — ask the way you would ask a teacher.",
  },
  {
    title: "Plan",
    text: "The AI never draws directly. It writes a lesson plan as data — a few steps of narration and drawing actions — and SeeBoard checks every step before anything appears.",
  },
  {
    title: "Draw",
    text: "The board draws and narrates the lesson step by step, with captions. Pause, replay, or drag a slider and watch the drawing change.",
  },
  {
    title: "Circle your doubt",
    text: "Still confused about one part? Circle it and ask. The tutor sees what you circled and which step you were on, so the answer starts from your exact doubt.",
  },
  {
    title: "Quiz",
    text: "A short quiz checks understanding. Wrong answers get explained, then you can go simpler, go deeper, or ask for an example.",
  },
];

function StepBoard({ step }: { step: number }) {
  const common = {
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 520 320" className="block h-auto w-full" role="img" aria-label={`Step ${step + 1}: ${STEPS[step].title}`}>
      <g key={step}>
        {step === 0 && (
          <>
            <rect x="90" y="90" width="340" height="72" rx="36" {...common} stroke="var(--hairline)" strokeWidth="2" className="drawn" style={{ "--dash": 900 } as React.CSSProperties} />
            <text x="120" y="134" fill="var(--ink)" fontSize="21">Why is the sky blue?</text>
            <circle cx="392" cy="126" r="17" fill="#2160D6" className="fade-in" style={{ "--fade-delay": ".8s" } as React.CSSProperties} />
            <path d="M392 136 V118 M384 126 L392 117 L400 126" {...common} stroke="#fff" strokeWidth="2.5" />
            <text x="90" y="215" fill="var(--muted)" fontSize="15" fontStyle="italic" fontFamily="var(--font-serif)">…or say it, sketch it, upload it.</text>
          </>
        )}
        {step === 1 && (
          <>
            {[0, 1, 2].map((i) => (
              <g key={i} className="fade-in" style={{ "--fade-delay": `${i * 0.35}s` } as React.CSSProperties}>
                <rect x="70" y={60 + i * 72} width="330" height="54" rx="10" fill="var(--board)" stroke="var(--hairline)" />
                <text x="92" y={93 + i * 72} fill="#7B8CFF" fontSize="14" fontFamily="ui-monospace, monospace">
                  {`{ step: ${i + 1}, say: "…", draw: […] }`}
                </text>
              </g>
            ))}
            <path d="M440 90 l14 14 l26 -30" {...common} stroke="#5FE3B5" strokeWidth="4" className="drawn" style={{ "--dash": 80, "--draw-delay": "1.1s", "--draw-time": ".5s" } as React.CSSProperties} />
            <text x="70" y="300" fill="var(--muted)" fontSize="15" fontStyle="italic" fontFamily="var(--font-serif)">Checked before a single line is drawn.</text>
          </>
        )}
        {step === 2 && (
          <>
            <path d="M120 240 L260 70 L400 240 Z" {...common} stroke="var(--ink)" strokeWidth="3.5" className="drawn" style={{ "--dash": 700 } as React.CSSProperties} />
            <path d="M30 130 H185" {...common} stroke="#FFC145" strokeWidth="3.5" className="drawn" style={{ "--dash": 200, "--draw-delay": ".7s", "--draw-time": ".6s" } as React.CSSProperties} />
            {["#FF7A5C", "#FFC145", "#5FE3B5", "#7B8CFF"].map((c, i) => (
              <path key={c} d={`M330 ${168 + i * 14} L490 ${140 + i * 34}`} {...common} stroke={c} strokeWidth="3.5" className="drawn" style={{ "--dash": 220, "--draw-delay": `${1.2 + i * 0.18}s`, "--draw-time": ".6s" } as React.CSSProperties} />
            ))}
            <text x="120" y="292" fill="var(--muted)" fontSize="16" fontStyle="italic" fontFamily="var(--font-serif)">Sunlight splits inside the drop…</text>
          </>
        )}
        {step === 3 && (
          <>
            <path d="M90 60 Q260 430 430 60" {...common} stroke="var(--ink)" strokeWidth="4" />
            <path d="M235 272 L395 140" {...common} stroke="#FFC145" strokeWidth="4" />
            <circle cx="322" cy="206" r="8" fill="#FFC145" stroke="var(--board)" strokeWidth="3" />
            <ellipse cx="322" cy="206" rx="86" ry="58" {...common} stroke="#FF7A5C" strokeWidth="3" strokeDasharray="8 7" className="drawn" style={{ "--dash": 460, "--draw-time": ".9s" } as React.CSSProperties} />
            <text x="330" y="110" fill="#FF7A5C" fontSize="17" fontStyle="italic" fontFamily="var(--font-serif)">this part?</text>
          </>
        )}
        {step === 4 && (
          <>
            <text x="90" y="80" fill="var(--ink)" fontSize="20">The tangent's slope is…</text>
            {["the area under the curve", "the derivative at that point", "always zero"].map((o, i) => (
              <g key={o} className="fade-in" style={{ "--fade-delay": `${i * 0.3}s` } as React.CSSProperties}>
                <rect x="90" y={105 + i * 58} width="340" height="44" rx="10" fill={i === 1 ? "rgba(95,227,181,.08)" : "var(--board)"} stroke={i === 1 ? "#5FE3B5" : "var(--hairline)"} />
                <text x="112" y={133 + i * 58} fill="var(--ink)" fontSize="16">{o}</text>
              </g>
            ))}
            <path d="M452 140 l10 10 l20 -24" {...common} stroke="#5FE3B5" strokeWidth="4" className="drawn" style={{ "--dash": 70, "--draw-delay": "1s", "--draw-time": ".5s" } as React.CSSProperties} />
          </>
        )}
      </g>
    </svg>
  );
}

export function HowItWorks() {
  const [step, setStep] = useState(0);
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
      <ol className="order-2 flex flex-col gap-1 lg:order-1">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-pressed={step === i}
              className={`flex min-h-11 w-full items-start gap-4 rounded-xl px-4 py-3 text-left transition-colors ${
                step === i ? "bg-surface" : "hover:bg-surface/60"
              }`}
            >
              <span
                className={`mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full border text-[13px] font-semibold ${
                  step === i ? "border-iris text-iris" : "hairline text-muted"
                }`}
              >
                {i + 1}
              </span>
              <span>
                <span className={`block font-semibold ${step === i ? "text-ink" : "text-muted"}`}>{s.title}</span>
                {step === i && <span className="mt-1 block text-[15px] leading-relaxed text-muted">{s.text}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="board-dots order-1 overflow-hidden rounded-2xl border hairline bg-surface p-2 lg:order-2 lg:sticky lg:top-24">
        <StepBoard step={step} />
        <div className="flex items-center justify-between px-3 pb-2">
          <span className="text-xs text-muted">
            Step {step + 1} of {STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => setStep((step + 1) % STEPS.length)}
            className="min-h-11 rounded-full px-3 text-sm font-medium text-iris hover:text-ink"
          >
            {step === STEPS.length - 1 ? "Start again ↻" : "Next step →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ask any way: tabs.                                                 */
/* ------------------------------------------------------------------ */

const ASK_TABS = [
  { id: "type", label: "Type", caption: "“What is a derivative?” — just type it like you would ask a teacher." },
  { id: "voice", label: "Voice", caption: "Say the question out loud. SeeBoard listens, then teaches on the board." },
  { id: "sketch", label: "Sketch", caption: "Draw your question: a graph, a circuit, a diagram. Then say what you want to know." },
  { id: "photo", label: "Photo", caption: "Photograph a textbook page. The lesson is built from what is on the page." },
  { id: "pdf", label: "PDF & notes", caption: "Upload notes or a PDF, mark what is unclear, and get it explained right on the page." },
] as const;

function AskPanel({ id }: { id: string }) {
  const c = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 520 240" className="block h-auto w-full" role="img" aria-label={`${id} input demo`}>
      <g key={id}>
        {id === "type" && (
          <>
            <rect x="60" y="92" width="400" height="56" rx="28" {...c} stroke="var(--hairline)" strokeWidth="2" />
            <text x="92" y="127" fill="var(--ink)" fontSize="19">What is a derivative?</text>
            <path d="M292 108 v24" stroke="#7B8CFF" strokeWidth="2.5" className="fade-in" />
            <circle cx="422" cy="120" r="18" fill="#2160D6" />
            <path d="M422 130 V112 M414 120 L422 111 L430 120" {...c} stroke="#fff" strokeWidth="2.5" />
          </>
        )}
        {id === "voice" &&
          [26, 48, 74, 96, 74, 48, 64, 88, 56, 34].map((h, i) => (
            <rect key={i} x={120 + i * 30} y={120 - h / 2} width="12" height={h} rx="6" fill={i % 3 === 0 ? "#7B8CFF" : "var(--muted)"} className="fade-in" style={{ "--fade-delay": `${i * 0.07}s` } as React.CSSProperties} />
          ))}
        {id === "sketch" && (
          <>
            <path d="M90 190 H440 M120 205 V45" {...c} stroke="rgba(255,255,255,.25)" strokeWidth="2" />
            <path d="M130 180 Q260 20 420 165" {...c} stroke="var(--ink)" strokeWidth="3.5" className="drawn" style={{ "--dash": 520 } as React.CSSProperties} />
            <circle cx="420" cy="165" r="7" fill="#FF7A5C" className="fade-in" style={{ "--fade-delay": "1.2s" } as React.CSSProperties} />
            <text x="330" y="215" fill="var(--muted)" fontSize="15" fontStyle="italic" fontFamily="var(--font-serif)">why does it fall here?</text>
          </>
        )}
        {id === "photo" && (
          <>
            <rect x="150" y="30" width="220" height="180" rx="10" {...c} stroke="var(--hairline)" strokeWidth="2" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M180 ${70 + i * 26} H${340 - (i % 2) * 60}`} stroke="var(--muted)" strokeWidth="5" strokeLinecap="round" />
            ))}
            <ellipse cx="265" cy="122" rx="72" ry="34" {...c} stroke="#FF7A5C" strokeWidth="3" strokeDasharray="7 6" className="drawn" style={{ "--dash": 340, "--draw-time": ".8s" } as React.CSSProperties} />
          </>
        )}
        {id === "pdf" && (
          <>
            <rect x="120" y="25" width="190" height="190" rx="8" fill="var(--board)" stroke="rgba(255,255,255,.2)" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M145 ${60 + i * 24} H${285 - (i % 3) * 34}`} stroke={i === 2 ? "#FFC145" : "var(--muted)"} strokeWidth="5" strokeLinecap="round" />
            ))}
            <path d="M330 120 H405" {...c} stroke="#7B8CFF" strokeWidth="3" className="drawn" style={{ "--dash": 90, "--draw-time": ".6s" } as React.CSSProperties} />
            <path d="M392 108 L408 120 L392 132" {...c} stroke="#7B8CFF" strokeWidth="3" />
            <text x="330" y="160" fill="var(--muted)" fontSize="15" fontStyle="italic" fontFamily="var(--font-serif)">taught on the page</text>
          </>
        )}
      </g>
    </svg>
  );
}


export function AskAnyWay() {
  const [tab, setTab] = useState<(typeof ASK_TABS)[number]["id"]>("type");
  const [touched, setTouched] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (touched || reduced) return;
    const t = setInterval(() => {
      setTab((cur) => ASK_TABS[(ASK_TABS.findIndex((x) => x.id === cur) + 1) % ASK_TABS.length].id);
    }, 2800);
    return () => clearInterval(t);
  }, [touched, reduced]);
  const icons: Record<string, string> = { type: "⌨", voice: "🎙", sketch: "✎", photo: "📷", pdf: "▤" };
  return (
    <div className="flex flex-col gap-3 md:h-[420px] md:flex-row" role="tablist" aria-label="Ways to ask">
      {ASK_TABS.map((t) => {
        const active = tab === t.id;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => { setTab(t.id); setTouched(true); }}
            className="group relative overflow-hidden rounded-[28px] border text-left transition-all duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
            style={{
              flexGrow: active ? 3.2 : 1,
              flexBasis: 0,
              minHeight: active ? 240 : 76,
              borderColor: active ? "var(--accent)" : "var(--hairline)",
              background: active
                ? "linear-gradient(160deg, color-mix(in srgb, var(--accent) 16%, var(--surface)), var(--surface) 65%)"
                : "var(--surface)",
            }}
          >
            <span className="absolute left-5 top-5 text-2xl" aria-hidden="true">{icons[t.id]}</span>
            <span
              className="absolute bottom-5 left-5 font-semibold transition-all duration-500 md:[writing-mode:vertical-rl] md:rotate-180"
              style={{ opacity: active ? 0 : 1 }}
            >
              {t.label}
            </span>
            {active && (
              <span className="fade-in absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                <span className="block text-xl font-semibold">{t.label}</span>
                <span className="mt-2 block max-w-sm font-serif text-lg italic leading-relaxed text-ink/90">{t.caption}</span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Learn your way: tall diagram, levels + language integrated.       */
/* ------------------------------------------------------------------ */

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

const SAMPLE: Record<string, { en: string; bn: string }> = {
  Beginner: {
    en: "Think of a hill. The derivative just tells you how steep the hill is where you are standing.",
    bn: "একটা পাহাড়ের কথা ভাবো। ডেরিভেটিভ শুধু বলে দেয়, তুমি যেখানে দাঁড়িয়ে আছো সেখানে ঢালটা কতটা খাড়া।",
  },
  Intermediate: {
    en: "The derivative is the slope of the tangent line — the limit of average rates of change as the interval shrinks to zero.",
    bn: "ডেরিভেটিভ হলো স্পর্শকের ঢাল — ব্যবধান শূন্যের দিকে গেলে গড় পরিবর্তনের হারের সীমা।",
  },
  Advanced: {
    en: "f′(x) = lim h→0 [f(x+h) − f(x)] / h. Where that limit fails to exist — a corner, a cusp, a vertical tangent — the function is not differentiable.",
    bn: "f′(x) = lim h→0 [f(x+h) − f(x)] / h। যেখানে এই সীমার অস্তিত্ব নেই — কোণা, কাস্প বা উল্লম্ব স্পর্শক — সেখানে ফাংশনটি অন্তরীকরণযোগ্য নয়।",
  },
};

export function LearnYourWay() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("Beginner");
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [touched, setTouched] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (touched || reduced) return;
    let i = 0;
    const seq: [(typeof LEVELS)[number], "en" | "bn"][] = [
      ["Beginner", "en"], ["Beginner", "bn"],
      ["Intermediate", "en"], ["Intermediate", "bn"],
      ["Advanced", "en"], ["Advanced", "bn"],
    ];
    const t = setInterval(() => {
      i = (i + 1) % seq.length;
      setLevel(seq[i][0]);
      setLang(seq[i][1]);
    }, 3000);
    return () => clearInterval(t);
  }, [touched, reduced]);
  const levelIndex = LEVELS.indexOf(level);
  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div className="lg:pt-10">
        <h3 className="text-2xl font-semibold">Your notes, taught back to you</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Open your own document in SeeBoard, mark what is unclear on the page, and the tutor
          explains it right there — or teaches the whole document section by section.
        </p>
        <h3 className="mt-10 text-2xl font-semibold">One lesson, three depths</h3>
        <p className="mt-3 leading-relaxed text-muted">
          The same topic, drawn at Beginner, Intermediate or Advanced level on Pro — and explained
          in your language. English and Bangla today, with more languages on the way: six in total
          are planned.
        </p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Languages">
          {["English", "বাংলা", "+ 4 more coming"].map((l, i) => (
            <span key={l} className="rounded-full px-4 py-2 text-sm font-medium" style={{ border: `1.5px solid ${i < 2 ? "var(--accent)" : "var(--hairline)"}`, color: i < 2 ? "var(--ink)" : "var(--muted)" }}>
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Tall diagram with controls integrated */}
      <div
        className="relative overflow-hidden rounded-[32px] border hairline p-6 sm:p-8"
        style={{ background: "linear-gradient(170deg, color-mix(in srgb, var(--accent) 14%, var(--surface)), var(--surface) 55%, color-mix(in srgb, #ffc145 10%, var(--surface)))" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex overflow-hidden rounded-full border hairline" role="group" aria-label="Teaching language">
            {([["en", "English"], ["bn", "বাংলা"]] as const).map(([l, label]) => (
              <button key={l} type="button" aria-pressed={lang === l}
                onClick={() => { setLang(l); setTouched(true); }}
                className={`min-h-11 px-4 text-sm font-medium transition-colors ${lang === l ? "bg-ink text-board" : "text-muted hover:text-ink"}`}>
                {label}
              </button>
            ))}
          </div>
          <span className="font-serif italic text-muted">one curve, three depths</span>
        </div>

        <svg viewBox="0 0 460 520" className="mx-auto mt-2 block h-auto w-full max-w-md" role="img" aria-label="A tall curve climbing through Beginner, Intermediate and Advanced">
          <path d="M70 470 H420 M70 470 V40" fill="none" stroke="var(--hairline)" strokeWidth="2" />
          <path d="M80 450 C180 440 210 330 260 250 C310 170 350 110 415 60" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          {LEVELS.map((l, i) => {
            const pts = [[150, 428], [262, 248], [392, 82]][i];
            const active = level === l;
            return (
              <g key={l} onClick={() => { setLevel(l); setTouched(true); }} className="cursor-pointer">
                <circle cx={pts[0]} cy={pts[1]} r={active ? 15 : 10} fill={active ? "#ffc145" : "var(--surface)"} stroke="var(--accent)" strokeWidth="3" style={{ transition: "all .4s" }} />
                <text x={pts[0] - 18} y={pts[1] + 5} textAnchor="end" fill={active ? "var(--ink)" : "var(--muted)"} fontSize="17" fontWeight={active ? 600 : 400}>{l}</text>
                {l !== "Beginner" && <text x={pts[0] - 18} y={pts[1] + 24} textAnchor="end" fill="#c98a12" fontSize="12">Pro</text>}
              </g>
            );
          })}
          <path d={`M${[150,262,392][levelIndex] - 70} ${[428,248,82][levelIndex] + 46} L${[150,262,392][levelIndex] + 76} ${[428,248,82][levelIndex] - 40}`} fill="none" stroke="#ffc145" strokeWidth="3.5" strokeLinecap="round" style={{ transition: "all .5s" }} />
        </svg>

        <p key={`${level}-${lang}`} lang={lang === "bn" ? "bn" : "en"}
          className="fade-in mx-auto min-h-24 max-w-md text-center font-serif text-lg italic leading-relaxed text-ink/95" aria-live="polite">
          {SAMPLE[level][lang]}
        </p>
      </div>
    </div>
  );
}


/* Lesson gallery.                                                    */
/* ------------------------------------------------------------------ */

const FEATURED = [
  { title: "What is a derivative, really?", subject: "Math", art: "curve" },
  { title: "Why is the sky blue?", subject: "Physics", art: "prism" },
  { title: "How DNA copies itself", subject: "Biology", art: "dna" },
  { title: "Why the area of a circle is πr²", subject: "Math", art: "circle" },
  { title: "Sorting: bubble sort vs merge sort", subject: "Computer science", art: "bars" },
  { title: "How the heart pumps blood", subject: "Biology", art: "heart" },
  { title: "Why doesn't the Moon fall down?", subject: "Physics", art: "orbit" },
  { title: "Two Sum: an array problem, two ways", subject: "Computer science", art: "cells" },
] as const;

const ALL_LESSONS = [
  "How does a battery work?",
  "Why do atoms bond?",
  "Why the area of a circle is πr²",
  "How electricity flows in a circuit",
  "The power of compound interest",
  "What is a derivative, really?",
  "How DNA copies itself",
  "How a generator makes electricity",
  "How the heart pumps blood",
  "Why does ice float?",
  "What is an integral?",
  "How the internet sends a message",
  "The 1952 Language Movement",
  "How cells divide: mitosis",
  "Why Bangladesh floods in the monsoon",
  "The Monty Hall problem",
  "Why doesn't the Moon fall down?",
  "How a nerve signal travels",
  "How a neural network learns",
  "How photosynthesis works",
  "Pythagoras' theorem, seen",
  "How recursion works",
  "Why do we have seasons?",
  "Sine and cosine, from a circle",
  "Why is the sky blue?",
  "Sorting: bubble sort vs merge sort",
  "How supply and demand set prices",
  "Two Sum: an array problem, two ways",
  "How World War One began",
];

function LessonArt({ art }: { art: string }) {
  const c = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 110" className="block h-auto w-full" aria-hidden="true">
      {art === "curve" && (
        <>
          <path d="M25 25 Q100 150 175 25" {...c} stroke="var(--ink)" strokeWidth="3" />
          <path d="M88 88 L160 38" {...c} stroke="#FFC145" strokeWidth="3" />
          <circle cx="128" cy="60" r="5" fill="#FFC145" />
        </>
      )}
      {art === "prism" && (
        <>
          <path d="M70 90 L105 25 L140 90 Z" {...c} stroke="var(--ink)" strokeWidth="3" />
          <path d="M8 55 H82" {...c} stroke="#FFC145" strokeWidth="3" />
          {["#FF7A5C", "#5FE3B5", "#7B8CFF"].map((col, i) => (
            <path key={col} d={`M122 ${62 + i * 7} L192 ${45 + i * 22}`} {...c} stroke={col} strokeWidth="3" />
          ))}
        </>
      )}
      {art === "dna" && (
        <>
          <path d="M70 8 Q130 35 70 58 Q10 82 70 104" {...c} stroke="#7B8CFF" strokeWidth="3" />
          <path d="M130 8 Q70 35 130 58 Q190 82 130 104" {...c} stroke="#5FE3B5" strokeWidth="3" />
          {[22, 45, 70, 92].map((y) => (
            <path key={y} d={`M82 ${y} H118`} {...c} stroke="var(--muted)" strokeWidth="2.5" />
          ))}
        </>
      )}
      {art === "circle" && (
        <>
          <circle cx="100" cy="55" r="40" {...c} stroke="var(--ink)" strokeWidth="3" />
          <path d="M100 55 L140 55" {...c} stroke="#FFC145" strokeWidth="3" />
          <circle cx="100" cy="55" r="4" fill="#FFC145" />
          <text x="112" y="46" fill="#FFC145" fontSize="14" fontStyle="italic" fontFamily="var(--font-serif)">r</text>
        </>
      )}
      {art === "bars" &&
        [30, 62, 44, 84, 56, 96, 70].map((h, i) => (
          <rect key={i} x={28 + i * 22} y={100 - h} width="14" height={h} rx="3" fill={i === 5 ? "#FFC145" : "rgba(123,140,255,.75)"} />
        ))}
      {art === "heart" && (
        <path
          d="M100 96 C55 66 42 42 58 26 C72 12 94 20 100 36 C106 20 128 12 142 26 C158 42 145 66 100 96 Z"
          {...c}
          stroke="#FF7A5C"
          strokeWidth="3.5"
        />
      )}
      {art === "orbit" && (
        <>
          <ellipse cx="100" cy="55" rx="78" ry="34" {...c} stroke="var(--muted)" strokeWidth="2" strokeDasharray="5 6" />
          <circle cx="100" cy="55" r="17" fill="#2160D6" />
          <circle cx="172" cy="42" r="8" fill="var(--ink)" />
          <path d="M164 52 L148 62" {...c} stroke="#FFC145" strokeWidth="2.5" />
        </>
      )}
      {art === "cells" && (
        <>
          {[2, 7, 11, 15].map((n, i) => (
            <g key={n}>
              <rect x={22 + i * 42} y="38" width="36" height="36" rx="7" fill={i === 0 || i === 2 ? "rgba(95,227,181,.12)" : "none"} stroke={i === 0 || i === 2 ? "#5FE3B5" : "var(--hairline)"} strokeWidth="2" />
              <text x={40 + i * 42} y="62" fill="var(--ink)" fontSize="16" textAnchor="middle">{n}</text>
            </g>
          ))}
          <text x="100" y="98" fill="var(--muted)" fontSize="13" textAnchor="middle" fontStyle="italic" fontFamily="var(--font-serif)">2 + 11 = 13</text>
        </>
      )}
    </svg>
  );
}

export function LessonGallery() {
  const [showAll, setShowAll] = useState(false);
  return (
    <div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((l) => (
          <li key={l.title} className="board-dots overflow-hidden rounded-2xl border hairline bg-surface transition-colors hover:border-white/20">
            <div className="px-4 pt-4">
              <LessonArt art={l.art} />
            </div>
            <div className="px-5 pb-5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{l.subject}</p>
              <p className="mt-1 font-medium leading-snug">{l.title}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((v) => !v)}
          className="min-h-11 rounded-full border hairline px-6 font-medium text-ink transition-colors hover:border-white/30"
        >
          {showAll ? "Show fewer" : "Show all 29 lessons"}
        </button>
      </div>
      {showAll && (
        <ul className="fade-in mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-2.5 text-left sm:grid-cols-2">
          {ALL_LESSONS.map((t, i) => (
            <li key={t} className="flex items-baseline gap-3 text-[15px] text-muted">
              <span className="w-7 flex-none text-right text-xs tabular-nums text-muted/70">{i + 1}</span>
              <span className="text-ink/85">{t}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 text-center text-sm text-muted">
        Ready-made lessons open instantly, in English and Bangla — no waiting for the AI.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proof: the small student test, on a number line.                   */
/* ------------------------------------------------------------------ */

export function Proof() {
  const reduced = useReducedMotion();
  return (
    <div className="mx-auto max-w-2xl">
      <div>
        <p className="text-lg leading-relaxed text-ink/90">
          A small test on one topic: <strong>5 school students</strong> answered the same questions
          before and after one SeeBoard lesson. The average went from{" "}
          <strong>2.4 to 5 out of 5</strong> — every student improved.
        </p>
        <div className="mt-10 px-2" aria-hidden="true">
          <div className="relative h-1 rounded-full bg-[var(--hairline)]">
            <div className="absolute inset-y-0 left-0 w-[48%] rounded-full bg-[var(--muted)]" />
            <motion.span
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint shadow-[0_0_16px_rgba(95,227,181,.7)]"
              initial={{ left: reduced ? "100%" : "48%" }}
              whileInView={{ left: "100%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, ease: EASE }}
            />
            <span className="absolute left-[48%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-board bg-muted" />
          </div>
          <div className="relative mt-3 h-6 text-sm text-muted">
            <span className="absolute left-0">0</span>
            <span className="absolute left-[48%] -translate-x-1/2">2.4 before</span>
            <span className="absolute right-0 font-semibold text-mint">5 after</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">
          One topic, five students — a promising start, not a proof. We say so plainly.
        </p>
      </div>

    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA curve that completes itself.                             */
/* ------------------------------------------------------------------ */

export function FinalCurve() {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 560 200" className="mx-auto block h-auto w-full max-w-xl" aria-hidden="true">
      <motion.path
        d="M40 30 Q280 330 520 30"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <motion.path
        d="M300 168 L470 62"
        fill="none"
        stroke="#FFC145"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: reduced ? 0 : 1.3, ease: EASE }}
      />
      <motion.circle
        cx="392"
        cy="111"
        r="8"
        fill="#FFC145"
        stroke="var(--board)"
        strokeWidth="3"
        initial={{ opacity: reduced ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, delay: reduced ? 0 : 1.9 }}
      />
    </svg>
  );
}
