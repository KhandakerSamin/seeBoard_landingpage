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
