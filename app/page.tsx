import Image from "next/image";
import { TRY_URL } from "@/lib/config";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { AskAnyWay, FinalCurve, LearnYourWay, WakeServer } from "@/components/interactive";
import { Pricing } from "@/components/pricing";
import { Reveal } from "@/components/reveal";
import { Faq } from "@/components/faq";

function TryButton({ className = "", children = "Try SeeBoard" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a
      href={TRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-try inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-cta px-6 font-semibold text-white ${className}`}
    >
      {children}
      <span className="cta-arrow" aria-hidden="true">→</span>
    </a>
  );
}

function Section({
  id,
  eyebrow,
  title,
  intro,
  center = false,
  right = false,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  right?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 sm:py-20">
      <p className={`text-xs font-semibold uppercase tracking-[0.18em] text-accent ${center ? "text-center" : right ? "text-right" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-3 max-w-2xl text-[clamp(1.7rem,4.5vw,2.5rem)] font-semibold leading-tight tracking-tight ${center ? "mx-auto text-center" : right ? "ml-auto text-right" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 max-w-2xl text-lg leading-relaxed text-muted ${center ? "mx-auto text-center" : right ? "ml-auto text-right" : ""}`}>{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

const PROBLEMS = [
  {
    title: "A book does not move",
    text: "It explains, but the diagram never comes alive — and it cannot hear your question at midnight.",
    art: (
      <svg viewBox="0 0 200 100" className="h-auto w-full" aria-hidden="true">
        <path d="M100 22 C78 12 48 12 28 20 V82 C48 74 78 74 100 84 C122 74 152 74 172 82 V20 C152 12 122 12 100 22 Z" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 22 V84" stroke="var(--hairline)" strokeWidth="2" />
        <path d="M42 36 H86 M42 50 H86 M114 36 H158 M114 50 H158" stroke="var(--muted)" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "A video cannot hear you",
    text: "It moves, but when one step confuses you, it just keeps playing. Your doubt has nowhere to go.",
    art: (
      <svg viewBox="0 0 200 100" className="h-auto w-full" aria-hidden="true">
        <rect x="30" y="14" width="140" height="72" rx="10" fill="none" stroke="var(--ink)" strokeWidth="3" />
        <path d="M90 34 L122 50 L90 66 Z" fill="#FFC145" />
        <path d="M30 96 H170" stroke="rgba(255,255,255,.25)" strokeWidth="3" strokeLinecap="round" />
        <path d="M30 96 H92" stroke="#FFC145" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "AI search gives a wall of text",
    text: "Ask an AI and it dumps paragraphs on you — plus a diagram that often has nothing to do with your question. You still have to teach yourself.",
    art: (
      <svg viewBox="0 0 200 100" className="h-auto w-full" aria-hidden="true">
        <rect x="22" y="12" width="112" height="76" rx="10" fill="none" stroke="var(--ink)" strokeWidth="3" />
        <path d="M36 30 H120 M36 44 H120 M36 58 H104 M36 72 H114" stroke="var(--muted)" strokeWidth="4" strokeLinecap="round" />
        <path d="M146 78 L162 46 L174 62 L188 30" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="167" cy="54" rx="30" ry="34" fill="none" stroke="#FF7A5C" strokeWidth="2.5" strokeDasharray="6 5" transform="rotate(-8 167 54)" />
        <text x="167" y="18" fill="#FF7A5C" fontSize="15" textAnchor="middle" fontStyle="italic" fontFamily="var(--font-serif)">unrelated?</text>
      </svg>
    ),
  },
  {
    title: "A class of forty",
    text: "Not every question gets asked. And the board moves on whether you understood or not.",
    art: (
      <svg viewBox="0 0 200 100" className="h-auto w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <circle cx={32 + (i % 4) * 46} cy={34 + Math.floor(i / 4) * 38} r="10" fill="none" stroke={i === 5 ? "#FF7A5C" : "rgba(237,237,239,.55)"} strokeWidth="2.5" />
            {i === 5 && (
              <text x={32 + (i % 4) * 46} y={16 + Math.floor(i / 4) * 38} fill="#FF7A5C" fontSize="17" textAnchor="middle" fontStyle="italic" fontFamily="var(--font-serif)">
                ?
              </text>
            )}
          </g>
        ))}
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: "What exactly does SeeBoard do?",
    a: "You ask a question — by typing, speaking, sketching, or uploading notes or a photo — and SeeBoard teaches it on a whiteboard: drawing, animating and narrating a short lesson step by step, then checking understanding with a quick quiz.",
  },
  {
    q: "How is this different from a normal AI chatbot?",
    a: "A chatbot answers in paragraphs. SeeBoard's AI writes a lesson plan as data, the app checks every step, and only then does the board draw it. If one part confuses you, you circle that exact part and ask again — no need to describe where you got lost.",
  },
  {
    q: "Does it work in Bangla?",
    a: "Yes. Lessons can be taught in English or Bangla, and the 29 ready-made lessons have bilingual titles. You can switch the teaching language in the product.",
  },
  {
    q: "What can I ask about?",
    a: "Maths, physics, biology, chemistry, computer science, history, economics and more — anything that is easier to understand when you see it drawn. You can also upload your own notes or a PDF and learn from your own material.",
  },
  {
    q: "Is it free?",
    a: "Yes — the Free plan gives 15 lessons a day with voice narration, powered by Gemini. Pro (80 lessons a day, Claude, lessons at your level, calculation-checked maths) is ৳399/month and coming soon; no payment is taken yet.",
  },
  {
    q: "Is it safe for students?",
    a: "Every lesson follows a fixed teaching prompt with safety rules enforced on the server. API keys stay on the server, uploaded files are stored per account, and per-student limits keep use fair.",
  },
];

export default function Home() {
  return (
    <>
      <WakeServer />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-board">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />

        {/* ------------------------------------------------ Problem */}
        <Section
          eyebrow="The problem"
          title="Stuck on homework at night?"
          intro="The book explains, but it doesn't move. A video moves, but it can't hear the question. And in a class of forty, not every question gets asked."
        >
          <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.12} y={44} className={i % 2 === 1 ? "xl:mt-24" : ""}>
              <article
                className={`problem-card board-dots relative flex overflow-hidden rounded-3xl border hairline bg-surface p-6 ${i % 2 === 1 ? "flex-col-reverse" : "flex-col"}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute select-none font-serif italic leading-none ${i % 2 === 1 ? "-bottom-6 -left-2" : "-right-2 -top-6"}`}
                  style={{ fontSize: "9rem", color: "color-mix(in srgb, var(--ink) 9%, transparent)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="problem-art relative mx-auto w-full max-w-[210px] py-4">{p.art}</div>
                <div className="relative">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </article>
              </Reveal>
            ))}
          </div>

        </Section>

        {/* ------------------------------------------------ Ask any way */}
        <Section
          id="ask"
          right
          eyebrow="Ask any way"
          title="Ask the way you think"
          intro="Many students know which part confuses them, but cannot phrase it in words. So SeeBoard accepts the question in whatever form it comes."
        >
          <Reveal y={48}><AskAnyWay /></Reveal>
        </Section>

        {/* ------------------------------------------------ Learn your way */}
        <Section eyebrow="Learn your way" title="Your material. Your level. Your language.">
          <Reveal y={48}><LearnYourWay /></Reveal>
        </Section>

        {/* ------------------------------------------------ Pricing */}
        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 42%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)" }} />
          <Section id="pricing" eyebrow="Pricing" title="Free to start. Pro when you're ready." center>
            <Reveal y={48}><Pricing /></Reveal>
          </Section>
        </div>

        {/* ------------------------------------------------ FAQ */}
        <Section eyebrow="FAQ" title="Questions, answered" center>
          <Faq items={FAQS} />
        </Section>

        {/* ------------------------------------------------ Final CTA */}
        <section id="try" className="board-dots border-t hairline">
          <div className="group mx-auto w-full max-w-6xl px-5 py-16 text-center sm:py-20">
            <div className="transition-transform duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:rotate-[-0.6deg]"><FinalCurve /></div>
            <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,5vw,2.8rem)] font-semibold leading-tight tracking-tight transition-transform duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.02]">
              Books explain. Videos move. SeeBoard does both, and it listens.
            </h2>
            <TryButton className="mt-8 px-8 py-1 text-base">Try SeeBoard — it's free</TryButton>
            <p className="mt-4 text-sm text-muted">
              The live board may take a few seconds to wake up. It's worth it.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <div aria-hidden="true" className="h-10 lg:hidden" />
    </>
  );
}
