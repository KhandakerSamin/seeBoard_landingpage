"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { LIVE_URL } from "@/lib/config";

/**
 * Hero concept (Sir's direction, pattern studied from the reference):
 * a simple centred heading and search bar, then ONE full-width board
 * below. As you scroll, the board opens up to the full height and
 * sticks; inside the stuck board the features play one by one
 * (Ask → Draw → Circle your doubt → Quiz), driven by scroll and by
 * buttons. After the last feature the board scrolls away and the rest
 * of the page follows. Not a left-text / right-illustration split.
 */

type LessonId = "derivative" | "sky" | "heart";

const LESSONS: Record<
  LessonId,
  { chip: string; title: string; subject: string; accent: string; caption: string; quiz: { q: string; options: string[]; answer: number } }
> = {
  derivative: {
    chip: "What is a derivative?",
    title: "What is a derivative, really?",
    subject: "Math",
    accent: "#2f6bff",
    caption: "The tangent touches the curve at one point — its slope is the derivative.",
    quiz: {
      q: "The tangent's slope at a point is…",
      options: ["The area under the curve", "The derivative at that point", "Always zero"],
      answer: 1,
    },
  },
  sky: {
    chip: "Why is the sky blue?",
    title: "Why is the sky blue?",
    subject: "Physics",
    accent: "#8b5cf6",
    caption: "Air molecules scatter blue light most — that scattered blue reaches your eyes from everywhere.",
    quiz: {
      q: "Why does the sky look blue?",
      options: ["The sea reflects upward", "Air scatters blue light most", "The Sun is blue"],
      answer: 1,
    },
  },
  heart: {
    chip: "How the heart pumps",
    title: "How the heart pumps blood",
    subject: "Biology",
    accent: "#0e9f6e",
    caption: "The heart squeezes to push blood out, then relaxes and fills again — about once a second.",
    quiz: {
      q: "What does the heart do when it squeezes?",
      options: ["It fills with air", "It pushes blood out", "It stops for a minute"],
      answer: 1,
    },
  },
};

const STEPS = [
  { id: "ask", label: "Ask", title: "Ask any way", text: "Type it, say it, sketch it, or upload your notes. If you know which part confuses you, you can ask — even without the right words." },
  { id: "draw", label: "Draw", title: "Watch it drawn", text: "SeeBoard plans the lesson, checks every step, then draws and narrates it on the board — in English or Bangla." },
  { id: "circle", label: "Circle", title: "Circle your doubt", text: "Stuck on one part? Circle that exact part of the drawing and ask again. No need to describe where you got lost." },
  { id: "quiz", label: "Quiz", title: "Check yourself", text: "A quick quiz at the end of the lesson, so you know it actually landed — not just that it looked nice." },
] as const;

function LessonDrawing({ lesson, mode }: { lesson: LessonId; mode: "draw" | "circle" }) {
  const ink = "var(--ink)";
  const accent = LESSONS[lesson].accent;
  const common = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 560 380" className="mx-auto block h-auto max-h-[52dvh] w-full max-w-2xl" role="img" aria-label={LESSONS[lesson].title}>
      {lesson === "derivative" && (
        <g>
          <path d="M70 40 V330 H510" {...common} stroke={ink} strokeOpacity=".35" strokeWidth="2" />
          <path d="M100 90 Q280 430 470 80" {...common} stroke={ink} strokeWidth="4" className="drawn" style={{ "--dash": 700 } as React.CSSProperties} />
          <circle cx="350" cy="262" r="9" fill="#ffc145" stroke="var(--surface)" strokeWidth="3" />
          <path d="M215 345 L485 180" {...common} stroke={accent} strokeWidth="4" className="drawn" style={{ "--dash": 340, "--draw-delay": ".5s" } as React.CSSProperties} />
          <text x="392" y="168" fill={accent} fontSize="19" fontStyle="italic" fontFamily="var(--font-serif)">slope here = derivative</text>
          {mode === "circle" && (
            <>
              <ellipse cx="350" cy="252" rx="105" ry="70" {...common} stroke="#ff7a5c" strokeWidth="3.5" strokeDasharray="9 7" className="drawn" style={{ "--dash": 560 } as React.CSSProperties} />
              <text x="398" y="330" fill="#ff7a5c" fontSize="20" fontStyle="italic" fontFamily="var(--font-serif)">this part?</text>
            </>
          )}
        </g>
      )}
      {lesson === "sky" && (
        <g>
          <circle cx="105" cy="85" r="34" fill="none" stroke="#ffc145" strokeWidth="4" className="drawn" style={{ "--dash": 240 } as React.CSSProperties} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return <path key={a} d={`M${105 + Math.cos(rad) * 46} ${85 + Math.sin(rad) * 46} L${105 + Math.cos(rad) * 62} ${85 + Math.sin(rad) * 62}`} {...common} stroke="#ffc145" strokeWidth="4" />;
          })}
          <path d="M150 110 L300 190" {...common} stroke={ink} strokeOpacity=".5" strokeWidth="3" className="drawn" style={{ "--dash": 200 } as React.CSSProperties} />
          {[[310, 180], [345, 215], [300, 245], [380, 175], [405, 235], [350, 285]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" fill="none" stroke={accent} strokeWidth="3" />
          ))}
          {["M320 185 L250 130", "M355 220 L300 300", "M390 185 L470 120", "M360 280 L455 320"].map((d, i) => (
            <path key={d} d={d} {...common} stroke={accent} strokeWidth="3.5" className="drawn" style={{ "--dash": 130, "--draw-delay": `${i * 0.15}s` } as React.CSSProperties} />
          ))}
          {mode === "circle" && (
            <>
              <ellipse cx="352" cy="228" rx="110" ry="78" {...common} stroke="#ff7a5c" strokeWidth="3.5" strokeDasharray="9 7" className="drawn" style={{ "--dash": 600 } as React.CSSProperties} />
              <text x="420" y="345" fill="#ff7a5c" fontSize="20" fontStyle="italic" fontFamily="var(--font-serif)">why here?</text>
            </>
          )}
        </g>
      )}
      {lesson === "heart" && (
        <g>
          <path d="M280 320 C170 240 130 175 130 120 C130 70 168 42 212 42 C245 42 268 60 280 84 C292 60 315 42 348 42 C392 42 430 70 430 120 C430 175 390 240 280 320 Z" {...common} stroke={ink} strokeWidth="4" className="drawn" style={{ "--dash": 1150 } as React.CSSProperties} />
          <path d="M280 84 V300 M150 170 H410" {...common} stroke={ink} strokeOpacity=".35" strokeWidth="2.5" />
          <path d="M205 130 C225 105 255 105 268 128 M292 128 C305 105 335 105 355 130" {...common} stroke={accent} strokeWidth="4" className="drawn" style={{ "--dash": 260, "--draw-delay": ".4s" } as React.CSSProperties} />
          <path d="M90 345 H190 L215 310 L245 365 L268 345 H470" {...common} stroke={accent} strokeWidth="4" className="drawn" style={{ "--dash": 520, "--draw-delay": ".7s" } as React.CSSProperties} />
          {mode === "circle" && (
            <>
              <ellipse cx="280" cy="165" rx="150" ry="105" {...common} stroke="#ff7a5c" strokeWidth="3.5" strokeDasharray="9 7" className="drawn" style={{ "--dash": 820 } as React.CSSProperties} />
              <text x="408" y="300" fill="#ff7a5c" fontSize="20" fontStyle="italic" fontFamily="var(--font-serif)">this chamber?</text>
            </>
          )}
        </g>
      )}
    </svg>
  );
}

/**
 * Calm study scene behind the hero (our answer to the reference's
 * garden): open-book hills at the bottom, a warm lamp glow, drifting
 * formulas and stars. Colours come from the theme variables, so light
 * is a bright morning desk and dark is a late-night one.
 */
function StudyScene({ paused }: { paused: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 h-full w-full ${paused ? "doodles-paused" : ""}`}>
      <g className="doodle-drift" style={{ transform: "translate(calc(var(--px, 0) * 12px), calc(var(--py, 0) * 8px))" }}>
        {[[180, 120], [420, 80], [700, 140], [1020, 90], [1280, 170], [560, 210], [880, 230]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 9} L${x + 3} ${y - 3} L${x + 9} ${y} L${x + 3} ${y + 3} L${x} ${y + 9} L${x - 3} ${y + 3} L${x - 9} ${y} L${x - 3} ${y - 3} Z`} fill="var(--accent)" fillOpacity=".4" />
        ))}
        <text x="250" y="300" fill="var(--ink)" fillOpacity=".16" fontSize="34" fontStyle="italic" fontFamily="var(--font-serif)">π</text>
        <text x="1140" y="330" fill="var(--ink)" fillOpacity=".16" fontSize="30" fontStyle="italic" fontFamily="var(--font-serif)">x²</text>
        <text x="760" y="90" fill="var(--ink)" fillOpacity=".14" fontSize="28" fontStyle="italic" fontFamily="var(--font-serif)">√</text>
        <ellipse cx="1210" cy="150" rx="130" ry="44" fill="none" stroke="var(--accent)" strokeOpacity=".22" strokeWidth="2" transform="rotate(-16 1210 150)" className="doodle-draw" />
        <circle cx="1210" cy="150" r="6" fill="var(--accent)" fillOpacity=".4" />
      </g>
      <g className="doodle-drift-slow" style={{ transform: "translate(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -6px))" }}>
        <circle cx="130" cy="430" r="46" fill="none" stroke="var(--ink)" strokeOpacity=".12" strokeWidth="2" className="doodle-draw" />
        <ellipse cx="130" cy="430" rx="78" ry="27" fill="none" stroke="var(--ink)" strokeOpacity=".12" strokeWidth="2" transform="rotate(22 130 430)" className="doodle-draw" />
        <ellipse cx="130" cy="430" rx="78" ry="27" fill="none" stroke="var(--ink)" strokeOpacity=".1" strokeWidth="2" transform="rotate(-30 130 430)" className="doodle-draw" />
      </g>
      {/* Open-book hills */}
      <path d="M-40 900 L-40 790 Q360 690 720 780 Q1080 690 1480 790 L1480 900 Z" fill="var(--accent)" fillOpacity=".10" />
      <path d="M-40 900 L-40 835 Q360 745 720 828 Q1080 745 1480 835 L1480 900 Z" fill="var(--ink)" fillOpacity=".07" />
      <path d="M720 828 V900" stroke="var(--ink)" strokeOpacity=".14" strokeWidth="3" />
      <path d="M120 838 Q400 772 660 830 M780 830 Q1040 772 1320 838" fill="none" stroke="var(--ink)" strokeOpacity=".13" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M180 866 Q420 808 640 858 M800 858 Q1020 808 1260 866" fill="none" stroke="var(--ink)" strokeOpacity=".1" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Character({ girl, stage }: { girl?: boolean; stage: number }) {
  const mouth = stage === 0 ? "M-8 13 Q0 7 8 13" : stage === 1 ? "M-6 11 Q0 13 6 11" : "M-10 9 Q0 19 10 9";
  const brow = stage === 0 ? "M-16 -4 L-5 -9 M16 -4 L5 -9" : "M-16 -7 Q-10 -10 -5 -7 M16 -7 Q10 -10 5 -7";
  const armL = stage >= 3 ? "M-15 34 Q-36 24 -42 4" : "M-15 34 Q-32 44 -28 62";
  const armR = stage >= 3 ? "M15 34 Q36 24 42 4" : "M15 34 Q32 44 28 62";
  const ink = "var(--muted)";
  return (
    <svg viewBox="-60 -95 120 205" className="h-full w-full opacity-70" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {girl ? <path d="M-26 -50 Q-34 8 -24 46 M26 -50 Q34 8 24 46" /> : null}
      <circle cx="0" cy="-18" r="27" />
      {girl ? <path d="M-27 -26 Q-24 -54 0 -54 Q24 -54 27 -26 Q14 -42 0 -41 Q-14 -42 -27 -26" /> : <path d="M-27 -28 Q-22 -52 2 -52 Q26 -50 27 -30 Q12 -42 -6 -39 Q-21 -37 -27 -28" />}
      <g transform="translate(0 -18)"><path d={brow} /><path d={mouth} /></g>
      <circle cx="-10" cy="-18" r="2.4" fill={ink} stroke="none" />
      <circle cx="10" cy="-18" r="2.4" fill={ink} stroke="none" />
      <path d={armL} /><path d={armR} />
      {girl ? <path d="M-17 24 Q0 17 17 24 L25 78 Q0 85 -25 78Z" /> : <path d="M-18 24 Q0 17 18 24 L16 62 L-16 62Z M-16 62 L16 62 L15 82 L-15 82Z" />}
      <path d="M-12 80 L-15 104 M12 80 L15 104" />
      <path d="M-24 106 H-6 M6 106 H24" />
    </svg>
  );
}

function StageIcon({ stage, flip }: { stage: number; flip?: boolean }) {
  const common = `absolute top-[11%] ${flip ? "right-[62%] -rotate-12" : "left-[62%] rotate-12"} transition-opacity duration-500`;
  if (stage === 0) return <svg viewBox="0 0 24 24" className={`${common} h-8 w-8 text-muted`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 9a3 3 0 1 1 4.6 2.3c-.9.4-1.6 1-1.6 2.2" /><circle cx="12" cy="18" r="1" fill="currentColor" /></svg>;
  if (stage === 1) return <svg viewBox="0 0 24 24" className={`${common} h-9 w-9 text-[#ffc145]`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 10px rgba(255,193,69,.85))" }}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3Z" /></svg>;
  if (stage === 3) return <span className={`${common} flex gap-1`}>{[0,1,2].map((i) => <svg key={i} viewBox="0 0 24 24" className="h-6 w-6 text-[#ffc145]" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8Z" /></svg>)}</span>;
  if (stage === 4) return <span className={`${common} whitespace-nowrap rounded-full border border-[#0e9f6e] px-2.5 py-0.5 text-sm font-bold text-[#0e9f6e]`}>100%</span>;
  return null;
}

function StoryCharacters({ progress }: { progress: number }) {
  const stage = progress < 0.14 ? 0 : progress < 0.34 ? 1 : progress < 0.55 ? 2 : progress < 0.8 ? 3 : 4;
  const out = Math.min(1, progress / 0.3) * 40;
  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      {(["left", "right"] as const).map((side) => (
        <div key={side} className="absolute bottom-[5dvh] h-[40dvh] w-[18dvh] transition-all duration-500" style={{ [side]: `calc(1.8vw - ${out}px)` }}>
          <div className="relative h-full w-full" style={{ animation: stage >= 3 ? "story-bounce 1.1s ease-in-out infinite alternate" : undefined }}>
            <Character girl={side === "left"} stage={stage} />
            <StageIcon stage={stage} flip={side === "right"} />
          </div>
        </div>
      ))}
      <span className="absolute left-[15%] top-[18%] text-2xl italic text-muted/70 transition-opacity duration-700" style={{ opacity: stage === 0 ? 0.9 : 0.25 }}>x²</span>
      <span className="absolute right-[15%] top-[22%] text-2xl italic text-muted/70 transition-opacity duration-700" style={{ opacity: stage === 0 ? 0.9 : 0.25 }}>π</span>
      <span className="absolute left-[19%] top-[38%] text-xl italic text-muted/60 transition-opacity duration-700" style={{ opacity: stage === 0 ? 0.8 : 0.2 }}>√x</span>
      <span className="absolute right-[19%] top-[40%] text-xl italic text-muted/60 transition-opacity duration-700" style={{ opacity: stage === 0 ? 0.8 : 0.2 }}>∫</span>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const [lesson, setLesson] = useState<LessonId>("derivative");
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const pickLesson = useCallback((id: LessonId) => {
    setLesson(id);
    setQuizPick(null);
    document.documentElement.style.setProperty("--accent", LESSONS[id].accent);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", LESSONS[lesson].accent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll drives the board: first it opens up, then features play.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const range = el.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const expand = reduced ? 1 : Math.min(1, progress / 0.22);
  const stepFloat = reduced ? 1 : Math.max(0, (progress - 0.22) / 0.78) * STEPS.length;
  const step = Math.min(STEPS.length - 1, Math.floor(stepFloat));
  const current = LESSONS[lesson];

  const goToStep = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const target = el.offsetTop + (0.22 + ((i + 0.45) / STEPS.length) * 0.78) * range;
    window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || paused) return;
    const rect = stickyRef.current?.getBoundingClientRect();
    if (!rect) return;
    stickyRef.current?.style.setProperty("--px", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    stickyRef.current?.style.setProperty("--py", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  return (
    <section id="top" ref={sectionRef} className="relative" style={{ height: reduced ? undefined : "420dvh" }}>
      <div
        ref={stickyRef}
        onPointerMove={onPointerMove}
        className="board-dots sticky top-0 flex h-dvh flex-col overflow-hidden"
      >
        <StudyScene paused={paused || !!reduced} />
        <StoryCharacters progress={reduced ? 0.8 : progress} />

        {/* Heading + search: fades away as the board opens up */}
        <div
          className="relative mx-auto w-full max-w-3xl flex-none px-5 text-center"
          style={{
            opacity: expand < 0.45 ? 1 : Math.max(0, 1 - (expand - 0.45) / 0.3),
            transform: `translateY(${-36 * expand}px)`,
            paddingTop: `calc((clamp(5.5rem, 12.5dvh, 8rem) + 36px + var(--hero-extra, 0px)) * ${1 - expand})`,
            pointerEvents: expand > 0.6 ? "none" : "auto",
            maxHeight: `${(1 - expand) * 74}dvh`,
            overflow: "hidden",
          }}
          aria-hidden={expand > 0.6}
        >
          <h1 className="flex items-baseline justify-center gap-[0.16em] text-[clamp(3.6rem,9.5vw,6.8rem)] leading-none">
            <span className="text-[1.16em] font-normal italic" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>See</span>
            <span className="font-medium tracking-[-0.01em]" style={{ fontFamily: "var(--font-jakarta), sans-serif" }}>Board</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(1.2rem,3vw,1.55rem)] font-normal leading-snug text-ink/85">
            Ask anything. Watch it <span className="text-accent">drawn</span> and explained.
          </p>
          <form
            className="mx-auto mt-7 max-w-xl text-left"
            onSubmit={(e) => {
              e.preventDefault();
              const q = question.trim();
              if (q) navigator.clipboard?.writeText(q).catch(() => {});
              window.open(q ? `${LIVE_URL}/?q=${encodeURIComponent(q)}` : LIVE_URL, "_blank", "noopener,noreferrer");
            }}
          >
            <label htmlFor="hero-question" className="sr-only">What do you want to understand?</label>
            <div className="hero-form flex items-center gap-2 rounded-full bg-surface p-1.5 transition-shadow shadow-[0_6px_20px_rgba(0,0,0,.08)]" style={{ border: "1.5px solid color-mix(in srgb, var(--ink) 70%, transparent)" }}>
              <input
                id="hero-question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What do you want to understand?"
                className="min-h-11 min-w-0 flex-1 bg-transparent px-4 text-base text-ink outline-none placeholder:text-muted"
              />
              <button type="submit" aria-label="Ask this question in SeeBoard" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-ink text-board shadow-[0_4px_14px_rgba(0,0,0,.18)]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
              </button>
            </div>
          </form>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted">Try:</span>
            {(Object.keys(LESSONS) as LessonId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => pickLesson(id)}
                aria-pressed={lesson === id}
                className="min-h-11 rounded-full bg-surface px-4 text-sm font-medium text-ink"
                style={{
                  border: `1.5px solid ${lesson === id ? LESSONS[id].accent : "color-mix(in srgb, var(--ink) 70%, transparent)"}`,
                }}
              >
                {LESSONS[id].chip}
              </button>
            ))}
          </div>
        </div>

        {/* The one full-width board */}
        <div className="relative flex min-h-0 flex-1 items-end justify-center overflow-hidden px-4 pt-6 sm:px-6">
          <div
            className="board-dots relative flex flex-col overflow-hidden border hairline bg-surface shadow-[0_12px_36px_rgba(0,0,0,.12)]"
            style={{
              width: "min(1120px, 100%)",
              height: "min(100%, 82dvh)",
              borderRadius: "28px",
              transform: `translateY(calc(${(1 - expand) * 54}% - ${(1 - expand) * 55}px))`,
              marginBottom: `${expand * 3}dvh`,
            }}
          >
            {/* Board header */}
            <div className="flex items-center gap-2.5 px-5 sm:px-8" style={{ paddingTop: "1rem" }}>
              <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ backgroundColor: current.accent }} aria-hidden="true" />
              <p className="min-w-0 flex-1 truncate font-medium">{current.title}</p>
              <span className="hidden flex-none text-xs font-semibold uppercase tracking-wider text-muted sm:block">{current.subject}</span>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-pressed={paused}
                className="min-h-11 flex-none rounded-full border hairline px-3.5 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {paused ? "Resume animation" : "Pause animation"}
              </button>
            </div>

            {/* Board stage: features one by one */}
            <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-1 sm:px-10" aria-live="polite">
              {step === 0 && (
                <div key="ask" className="fade-in w-full max-w-2xl text-center">
                  <p className="font-serif text-2xl italic leading-snug sm:text-3xl">“{current.chip}”</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                    {["Type it", "Say it", "Sketch it", "Upload notes / PDF"].map((m) => (
                      <span key={m} className="rounded-full border hairline px-4 py-2.5 text-sm font-medium">{m}</span>
                    ))}
                  </div>
                  <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">{STEPS[0].text}</p>
                </div>
              )}
              {(step === 1 || step === 2) && (
                <div key={`${lesson}-${step}`} className="fade-in w-full">
                  <LessonDrawing lesson={lesson} mode={step === 2 ? "circle" : "draw"} />
                  <p className="mx-auto mt-1 max-w-2xl text-center font-serif text-lg italic leading-snug text-ink/90">
                    {step === 2 ? "Circle the exact part that confuses you — SeeBoard answers from there." : current.caption}
                  </p>
                </div>
              )}
              {step === 3 && (
                <div key="quiz" className="fade-in w-full max-w-xl">
                  <p className="text-center font-serif text-2xl italic">{current.quiz.q}</p>
                  <div className="mt-6 flex flex-col gap-2.5">
                    {current.quiz.options.map((o, i) => {
                      const picked = quizPick === i;
                      const correct = i === current.quiz.answer;
                      return (
                        <button
                          key={o}
                          type="button"
                          onClick={() => setQuizPick(i)}
                          aria-pressed={picked}
                          className={`min-h-12 rounded-2xl border px-5 text-left font-medium transition-colors ${
                            picked
                              ? correct
                                ? "border-[#0e9f6e] bg-[#0e9f6e]/10"
                                : "border-coral bg-coral/10"
                              : "hairline hover:border-[var(--accent)]"
                          }`}
                        >
                          {o}
                          {picked && (correct ? "  ✓" : "  — try the circled part again")}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-5 text-center leading-relaxed text-muted">{STEPS[3].text}</p>
                </div>
              )}
            </div>

            {/* Feature buttons inside the board */}
            <div className="relative px-5 pb-24 sm:px-8 sm:pb-8 lg:pb-8">
              <div className="mx-auto flex max-w-2xl items-center gap-1.5" role="group" aria-label="How SeeBoard works">
                {STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStep(i)}
                    aria-pressed={step === i}
                    className={`min-h-11 flex-1 rounded-full border px-2 text-sm font-medium transition-colors ${
                      step === i ? "border-[var(--accent)] text-ink" : "hairline text-muted hover:text-ink"
                    }`}
                    style={step === i ? { backgroundColor: "color-mix(in srgb, var(--accent) 14%, transparent)" } : undefined}
                  >
                    {i + 1}. {s.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-center text-sm text-muted">
                <span className="font-medium text-ink">{STEPS[step].title}.</span>{" "}
                {step < STEPS.length - 1 ? "Keep scrolling — the board shows the next step." : "That is the whole lesson. Keep scrolling for lessons and pricing."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
