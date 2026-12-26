"use client";

import { useState } from "react";
import { TRY_URL } from "@/lib/config";

/** Minimal, interactive pricing: pick a card, the lessons-per-day bar
 *  animates to that plan. Facts unchanged — Free now, Pro coming soon. */

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "৳0",
    per: "forever",
    lessons: 15,
    accent: "#2f6bff",
    features: [
      "15 lessons a day",
      "Powered by Gemini",
      "Voice narration with captions",
      "English & Bangla",
      "Ask by typing, voice, sketch or upload",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "৳399",
    per: "/month · coming soon",
    lessons: 80,
    accent: "#8b5cf6",
    features: [
      "For individual learners",
      "80 lessons a day",
      "Powered by Claude",
      "Lessons at your level: Beginner, Intermediate, Advanced",
      "Maths checked with real calculations",
      "Finds your saved lessons that already answer a question",
      "More voice narration each day",
    ],
  },
  {
    id: "org",
    name: "Organization",
    price: "Custom",
    per: "· coming soon",
    lessons: 80,
    accent: "#0e9f6e",
    features: [
      "For schools, universities and edtech teams",
      "Classrooms and cohorts on one board",
      "Teacher dashboards and shared lessons",
      "Onboarding and support for your team",
      "We are open to collaboration — talk to us",
    ],
  },
] as const;

export function Pricing() {
  const [picked, setPicked] = useState<(typeof PLANS)[number]["id"]>("free");
  const plan = PLANS.find((p) => p.id === picked)!;

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3" role="group" aria-label="Choose a plan to compare">
        {PLANS.map((p) => {
          const active = picked === p.id;
          return (
            <article
              key={p.id}
              onClick={() => setPicked(p.id)}
              className={`board-dots relative cursor-pointer overflow-hidden rounded-2xl border bg-surface p-7 transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5 ${
                active ? "shadow-[0_28px_64px_rgba(0,0,0,.22)] md:scale-[1.02]" : "hairline opacity-85 hover:opacity-100"
              }`}
              style={{ borderColor: active ? p.accent : undefined, background: `linear-gradient(165deg, color-mix(in srgb, ${p.accent} ${active ? 14 : 6}%, var(--surface)), var(--surface) 65%)` }}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }} />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="flex flex-wrap items-center gap-3 text-xl font-semibold" style={{ color: p.accent }}>
                  {p.name}
                  {p.id !== "free" && (
                    <span className="rounded-full border border-gold/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                      Coming soon
                    </span>
                  )}
                </h3>
                <p className="text-3xl font-semibold tracking-tight">
                  {p.price}
                  <span className="ml-1.5 text-sm font-normal text-muted">{p.per}</span>
                </p>
              </div>
              <p className="mt-5 font-serif text-lg italic text-ink/90">
                {p.lessons} drawn lessons, every day.
              </p>
              <ul className="mt-5 space-y-2.5 text-[15px] text-muted">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span style={{ color: p.accent }} aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPicked(p.id);
                }}
                aria-pressed={active}
                className="mt-7 min-h-11 w-full rounded-full border hairline px-5 font-medium text-ink transition-colors"
                style={active ? { borderColor: p.accent, backgroundColor: `color-mix(in srgb, ${p.accent} 12%, transparent)` } : undefined}
              >
                {active ? `${p.name} selected` : `Compare ${p.name}`}
              </button>
            </article>
          );
        })}
      </div>

      {/* Lessons-per-day bar for the picked plan */}
      <div className="mx-auto mt-10 max-w-2xl" aria-live="polite">
        <div className="flex items-baseline justify-between text-sm text-muted">
          <span>
            <span className="font-semibold text-ink">{plan.name}</span> · lessons per day
          </span>
          <span className="text-base font-semibold" style={{ color: plan.accent }}>
            {plan.lessons} / day
          </span>
        </div>
        <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[var(--hairline)]">
          <div
            className="h-full rounded-full transition-all duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
            style={{ width: `${(plan.lessons / 80) * 100}%`, backgroundColor: plan.accent }}
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {picked === "free"
            ? "Start free today — no card, no sign-up wall for your first lessons."
            : "Pro payment is coming soon. Start free today and your lessons carry over."}
        </p>
        <div className="mt-5 text-center">
          <a
            href={TRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-cta px-7 font-semibold text-white transition-[filter] hover:brightness-125"
          >
            Start free
          </a>
        </div>
      </div>
    </div>
  );
}
