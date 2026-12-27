"use client";

import { useState } from "react";
import { TRY_URL } from "@/lib/config";

const PLANS = [
  {
    id: "free", name: "Free", tag: "// SEEBOARD FREE", price: "৳0", per: "// FOREVER",
    lessons: 15, accent: "#2f6bff", divider: "FREE, FOREVER:",
    features: ["15 drawn lessons a day", "Powered by Gemini", "Voice narration with captions", "English & Bangla", "Ask by typing, voice, sketch or upload", "Circle what confuses you and ask again"],
  },
  {
    id: "pro", name: "Pro", tag: "// SEEBOARD PRO", price: "৳399", per: "// MONTH",
    lessons: 80, accent: "#2f6bff", divider: "EVERYTHING IN FREE, PLUS:",
    features: ["For individual learners", "80 drawn lessons a day", "Powered by Claude", "Beginner, Intermediate, Advanced levels", "Maths checked with real calculations", "Saved-lesson matching", "More voice narration each day"],
  },
] as const;

const ORG_FEATURES = [
  "For schools, universities and edtech teams",
  "Classrooms and cohorts on one board",
  "Teacher dashboards and shared lessons",
  "Onboarding and support for your team",
  "We are open to collaboration — talk to us",
];

function Feature({ text, light }: { text: string; light?: boolean }) {
  return (
    <li className={`flex items-start gap-3 text-[15px] ${light ? "text-ink/85 dark:text-white/90" : "text-muted"}`}>
      <svg className="mt-0.5 flex-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3Z" /><path d="M19 15l.8 2L22 18l-2.2 1L19 21l-.8-2L16 18l2.2-1L19 15Z" />
      </svg>
      {text}
    </li>
  );
}

export function Pricing() {
  const [picked, setPicked] = useState<string>("pro");
  return (
    <div>
      <div className="-mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0" role="group" aria-label="Choose a plan">
        {PLANS.map((p) => {
          const active = picked === p.id;
          const highlight = p.id === "pro";
          return (
            <article
              key={p.id}
              onClick={() => setPicked(p.id)}
              className={`${highlight ? "pro-float text-ink dark:text-white" : "lg:mt-14"} relative w-[86vw] max-w-[380px] flex-none snap-center cursor-pointer overflow-hidden lg:w-auto lg:max-w-none rounded-bl-xl rounded-br-[72px] rounded-tl-[72px] rounded-tr-xl border p-7 pt-20 transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5 min-h-[520px] lg:min-h-[540px] ${active ? "shadow-[0_28px_64px_rgba(0,0,0,.25)]" : "hairline"}`}
              style={{
                borderColor: active ? p.accent : undefined,
                background: highlight
                  ? "linear-gradient(180deg, var(--surface) 30%, color-mix(in srgb, #2160D6 55%, var(--surface)) 72%, #1b8fd6 115%)"
                  : "var(--surface)",
                
              }}
            >
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-20 origin-top-left -skew-y-3 bg-[linear-gradient(100deg,#2160D6,#2f6bff_45%,#7B8CFF_85%,#FFC145_130%)]" />
              <p className="absolute left-8 top-6 text-[22px] font-bold uppercase tracking-[0.18em] text-[#FFC145]">{p.name}</p>
              <p className={`text-xs font-semibold tracking-[0.22em] ${highlight ? "text-blue-700 dark:text-sky-200" : "text-muted"}`}>{p.tag}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
                <span className={`text-sm tracking-widest ${highlight ? "text-ink/60 dark:text-white/70" : "text-muted"}`}>{p.per}</span>
                {p.id !== "free" && <span className="rounded-full border border-gold/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">Coming soon</span>}
              </p>
              <a
                href={TRY_URL} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`mt-7 flex min-h-12 w-full items-center justify-center rounded-full font-semibold transition-[filter] hover:brightness-110 ${highlight ? "bg-gradient-to-r from-sky-400 to-sky-500 text-white" : "bg-ink/10 text-ink"}`}
              >
                {p.id === "free" ? "Start for free" : "Start with Pro ›"}
              </a>
              <div className="mt-8 flex items-center gap-4" aria-hidden="true">
                <span className={`h-px flex-1 ${highlight ? "bg-ink/20 dark:bg-white/25" : "bg-[var(--hairline)]"}`} />
                <span className={`text-[11px] tracking-[0.22em] ${highlight ? "text-ink/60 dark:text-white/70" : "text-muted"}`}>{p.divider}</span>
                <span className={`h-px flex-1 ${highlight ? "bg-ink/20 dark:bg-white/25" : "bg-[var(--hairline)]"}`} />
              </div>
              <ul className="mt-6 space-y-3.5">
                {p.features.map((f) => <Feature key={f} text={f} light={highlight} />)}
              </ul>
            </article>
          );
        })}
      {/* Organization card */}
      <article
        onClick={() => setPicked("org")}
        className={`relative w-[86vw] max-w-[380px] flex-none snap-center cursor-pointer overflow-hidden lg:w-auto lg:max-w-none rounded-bl-xl rounded-br-[72px] rounded-tl-[72px] rounded-tr-xl border bg-surface p-7 pt-20 lg:mt-14 min-h-[520px] lg:min-h-[540px] transition-all duration-500 hover:-translate-y-1 ${picked === "org" ? "shadow-[0_28px_64px_rgba(0,0,0,.22)]" : "hairline"}`}
        style={{ borderColor: picked === "org" ? "#0e9f6e" : undefined }} data-side="org"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-20 origin-top-left -skew-y-3 bg-[linear-gradient(100deg,#2160D6,#2f6bff_45%,#7B8CFF_85%,#FFC145_130%)]" /><p className="absolute left-8 top-6 text-[22px] font-bold uppercase tracking-[0.18em] text-[#FFC145]">Custom</p><div>
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-muted">// SEEBOARD ORGANIZATION</p>
            <p className="mt-5 flex flex-wrap items-center gap-3 text-5xl font-semibold tracking-tight">
              Custom
              <span className="rounded-full border border-gold/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">Coming soon</span>
            </p>
            <a href={TRY_URL} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
              className="mt-7 flex min-h-12 w-full max-w-sm items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-sky-500 font-semibold text-white transition-[filter] hover:brightness-110">
              Contact us ›
            </a>
          </div>
          <ul className="mt-8 space-y-3.5">
            {ORG_FEATURES.map((f) => <Feature key={f} text={f} />)}
          </ul>
        </div>
      </article>
      </div>

      <div className="mt-2 flex items-center justify-center gap-3 text-muted lg:hidden" aria-hidden="true">
        <span>‹</span>
        <span className="flex gap-1.5"><i className="h-1.5 w-5 rounded-full bg-accent" /><i className="h-1.5 w-1.5 rounded-full bg-muted/50" /><i className="h-1.5 w-1.5 rounded-full bg-muted/50" /></span>
        <span className="text-xs tracking-widest">SWIPE</span>
        <span>›</span>
      </div>
      <p className="mt-8 text-center text-sm text-muted">
        No card to start. Pro and Organization are coming soon — start free today and your lessons carry over.
      </p>
    </div>
  );
}
