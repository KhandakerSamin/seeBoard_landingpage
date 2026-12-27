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


const ASK_TABS = [
  { id: "type", label: "Type", caption: "“What is a derivative?” — just type it like you would ask a teacher." },
  { id: "voice", label: "Voice", caption: "Say the question out loud. SeeBoard listens, then teaches on the board." },
  { id: "sketch", label: "Sketch", caption: "Draw your question: a graph, a circuit, a diagram. Then say what you want to know." },
  { id: "photo", label: "Photo", caption: "Photograph a textbook page. The lesson is built from what is on the page." },
  { id: "pdf", label: "PDF & notes", caption: "Upload notes or a PDF, mark what is unclear, and get it explained right on the page." },
] as const;


const ASK_ICONS: Record<string, React.ReactNode> = {
  type: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="6" width="20" height="12" rx="2.5" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6" /></svg>),
  voice: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>),
  sketch: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" /><path d="M14.5 6.5l3 3" /></svg>),
  photo: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2.5" /><circle cx="12" cy="13.5" r="3.5" /><path d="M8.5 7l1.2-2.5h4.6L15.5 7" /></svg>),
  pdf: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>),
};

function AskArt({ id }: { id: string }) {
  const c = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 320 170" className="block h-auto w-full" aria-hidden="true">
      {id === "type" && (<>
        <rect x="30" y="58" width="260" height="52" rx="26" {...c} stroke="var(--ink)" strokeOpacity=".5" strokeWidth="2.5" />
        <text x="54" y="91" fill="var(--ink)" fontSize="17">What is a derivative?</text>
        <circle cx="262" cy="84" r="17" fill="#2160D6" /><path d="M255 84h13M262 77l7 7-7 7" {...c} stroke="#fff" strokeWidth="2.5" />
      </>)}
      {id === "voice" && [30, 58, 92, 118, 92, 58, 76, 104, 64, 38].map((h, i) => (
        <rect key={i} x={52 + i * 23} y={85 - h / 2} width="11" height={h} rx="5.5" fill={i % 3 === 0 ? "var(--accent)" : "var(--muted)"} className="fade-in" style={{ "--fade-delay": `${i * 0.07}s` } as React.CSSProperties} />
      ))}
      {id === "sketch" && (<>
        <path d="M40 140 H290 M40 140 V25" {...c} stroke="var(--muted)" strokeWidth="2" />
        <path d="M55 35 Q160 205 275 35" {...c} stroke="var(--ink)" strokeWidth="3.5" />
        <path d="M150 138 L255 62" {...c} stroke="#ffc145" strokeWidth="3.5" />
        <circle cx="212" cy="92" r="7" fill="#ffc145" />
        <ellipse cx="212" cy="92" rx="52" ry="36" {...c} stroke="#ff7a5c" strokeWidth="2.5" strokeDasharray="7 6" />
      </>)}
      {id === "photo" && (<>
        <rect x="78" y="18" width="164" height="134" rx="12" {...c} stroke="var(--ink)" strokeWidth="3" />
        <path d="M98 48 H222 M98 68 H222 M98 88 H190" stroke="var(--muted)" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="160" cy="118" rx="62" ry="22" {...c} stroke="#ff7a5c" strokeWidth="2.5" strokeDasharray="7 6" />
        <text x="160" y="124" fill="var(--ink)" fontSize="15" textAnchor="middle" fontStyle="italic" fontFamily="var(--font-serif)">this part?</text>
      </>)}
      {id === "pdf" && (<>
        <path d="M105 15 h78 l34 34 v106 H105 Z" {...c} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M183 15 v34 h34" {...c} stroke="var(--muted)" strokeWidth="2.5" />
        <path d="M125 72 H197 M125 92 H197 M125 112 H172" stroke="var(--muted)" strokeWidth="7" strokeLinecap="round" />
        <path d="M122 128 q38 -14 76 0" {...c} stroke="#ffc145" strokeWidth="3.5" />
      </>)}
    </svg>
  );
}

export function AskAnyWay() {
  const [tab, setTab] = useState<(typeof ASK_TABS)[number]["id"]>("type");
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setTab(ASK_TABS[0].id); setInView(true); }
      else setInView(false);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (touched || reduced || !inView) return;
    const t = setInterval(() => {
      setTab((cur) => ASK_TABS[(ASK_TABS.findIndex((x) => x.id === cur) + 1) % ASK_TABS.length].id);
    }, 3000);
    return () => clearInterval(t);
  }, [touched, reduced, inView]);
  return (
    <div ref={rootRef} className="flex flex-col gap-3 md:h-[460px] md:flex-row" role="tablist" aria-label="Ways to ask">
      {ASK_TABS.map((t) => {
        const active = tab === t.id;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => { setTab(t.id); setTouched(true); }}
            className="relative overflow-hidden rounded-[28px] border text-left transition-all duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
            style={{
              flexGrow: active ? 3.4 : 1,
              flexBasis: 0,
              minHeight: active ? 400 : 80,
              borderColor: active ? "var(--accent)" : "var(--hairline)",
              background: active
                ? "linear-gradient(155deg, color-mix(in srgb, var(--accent) 20%, var(--surface)), var(--surface) 55%, color-mix(in srgb, #ffc145 12%, var(--surface)))"
                : "var(--surface)",
            }}
          >
            <span className="absolute left-5 top-5" style={{ color: active ? "var(--accent)" : "var(--muted)" }} aria-hidden="true">
              {ASK_ICONS[t.id]}
            </span>
            {!active && (
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-tight text-ink/85 md:bottom-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:[writing-mode:vertical-rl] md:rotate-180">
                {t.label}
              </span>
            )}
            {active && (
              <span className="fade-in absolute inset-0 flex flex-col px-6 pb-6 pt-16 md:px-8 md:pb-8">
                <span className="mx-auto flex w-full max-w-[300px] flex-1 items-center md:max-w-md">
                  <AskArt id={t.id} />
                </span>
                <span className="block text-xl font-semibold">{t.label}</span>
                <span className="mt-1.5 block max-w-md font-serif text-lg italic leading-relaxed text-ink/90">{t.caption}</span>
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

        <svg viewBox="0 0 500 520" className="mx-auto mt-2 block h-auto w-full max-w-md" role="img" aria-label="A tall curve climbing through Beginner, Intermediate and Advanced">
          <path d="M70 470 H420 M70 470 V40" fill="none" stroke="var(--hairline)" strokeWidth="2" />
          <path d="M80 450 C180 440 210 330 260 250 C310 170 350 110 415 60" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          {LEVELS.map((l, i) => {
            const pts = [[163, 408], [260, 250], [387, 83]][i];
            const active = level === l;
            return (
              <g key={l} onClick={() => { setLevel(l); setTouched(true); }} className="cursor-pointer">
                <circle cx={pts[0]} cy={pts[1]} r={active ? 15 : 10} fill={active ? "#ffc145" : "var(--surface)"} stroke="var(--accent)" strokeWidth="3" style={{ transition: "all .4s" }} />
                <text x={pts[0] - 30} y={pts[1] - 16} textAnchor="end" fill={active ? "var(--ink)" : "var(--muted)"} fontSize="17" fontWeight={active ? 600 : 400} stroke="var(--surface)" strokeWidth="7" paintOrder="stroke" strokeLinejoin="round">{l}</text>
                {l !== "Beginner" && (<>
                  <rect x={pts[0] + 20} y={pts[1] - 11} width="38" height="20" rx="10" fill="#ffc145" />
                  <text x={pts[0] + 39} y={pts[1] + 3.5} textAnchor="middle" fill="#14213d" fontSize="11.5" fontWeight="700">Pro</text>
                </>)}
              </g>
            );
          })}
          <path d={`M${[163,260,387][levelIndex] - 70} ${[408,250,83][levelIndex] + 46} L${[163,260,387][levelIndex] + 76} ${[408,250,83][levelIndex] - 40}`} fill="none" stroke="#ffc145" strokeWidth="3.5" strokeLinecap="round" style={{ transition: "all .5s" }} />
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
