"use client";

import Image from "next/image";
import { LogoWordmark } from "@/components/logo";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { TRY_URL } from "@/lib/config";
import { ThemeSwitch } from "@/components/theme";

/**
 * Minimal floating pill navbar (pattern studied from the reference):
 * SeeBoard wordmark, How it works, Lessons, Pricing, Team, theme switch,
 * Try SeeBoard. On scroll it becomes a compact floating bar; a marker
 * slides to the current section and takes the chosen lesson's accent.
 * Mobile: bottom dock; the menu opens as a whiteboard bottom sheet.
 */

const LINKS = [
  { label: "How it works", href: "#top", id: "top" },
  { label: "Ask", href: "#ask", id: "ask" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
] as const;

const SECTIONS = [
  { id: "top", label: "How it works" },
  { id: "ask", label: "Ask" },
  { id: "pricing", label: "Pricing" },
  { id: "try", label: "Try SeeBoard" },
];

function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 48);
      const probe = y + window.innerHeight * 0.4;
      let current = "top";
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= probe) current = s.id;
      }
      setActive(current);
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

  return { scrolled, active };
}

function TryLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={TRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-try inline-flex min-h-11 flex-none items-center justify-center gap-2 rounded-full bg-cta px-5 font-semibold text-white ${className}`}
    >
      Try SeeBoard
      <span className="cta-arrow" aria-hidden="true">→</span>
    </a>
  );
}

export function Navbar() {
  const { scrolled, active } = useScrollState();
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [marker, setMarker] = useState<{ x: number; w: number } | null>(null);
  const activeLabel = SECTIONS.find((s) => s.id === active)?.label ?? "SeeBoard";
  const morph = reduced
    ? ""
    : "transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]";

  // Sliding marker under the current section link.
  useLayoutEffect(() => {
    const measure = () => {
      const link = linkRefs.current[active];
      const wrap = linksRef.current;
      if (!link || !wrap) {
        setMarker(null);
        return;
      }
      const l = link.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      setMarker({ x: l.left - w.left, w: l.width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, scrolled]);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* ---------------- Desktop: floating pill → compact bar ---------------- */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden lg:block">
        <nav
          aria-label="Main"
          className={`pointer-events-auto relative mx-auto flex items-center gap-2 rounded-full border hairline backdrop-blur-xl ${morph} ${
            scrolled
              ? "mt-3 h-14 w-[min(54rem,calc(100%-2rem))] bg-surface/90 px-4 shadow-[0_16px_48px_rgba(0,0,0,.22)]"
              : "mt-4 h-16 w-[min(64rem,calc(100%-2.5rem))] bg-surface/60 px-5 shadow-[0_10px_36px_rgba(0,0,0,.12)]"
          }`}
        >
          <a
            href="#top"
            className="flex min-h-11 flex-none items-center gap-2.5 font-semibold tracking-tight"
            aria-label="SeeBoard — back to top"
          >
            <Image src="/logo.svg" alt="" width={28} height={28} priority />
            <LogoWordmark />
          </a>
          <div ref={linksRef} className="relative ml-auto flex items-center gap-1">
            {marker && (
              <svg
                aria-hidden="true"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className={`pointer-events-none absolute top-1/2 h-11 -translate-y-1/2 -rotate-1 overflow-visible ${reduced ? "" : "transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"}`}
                style={{ left: marker.x - 4, width: marker.w + 8 }}
              >
                <path
                  d="M8,22 C10,8 38,3 62,4 C86,5 96,12 94,21 C92,32 64,37 40,36 C18,35 4,30 7,18"
                  fill="none"
                  stroke="#ff7a5c"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            )}
            {LINKS.map((l) => (
              <a
                key={l.href}
                ref={(el) => {
                  linkRefs.current[l.id] = el;
                }}
                href={l.href}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative flex min-h-11 items-center rounded-full px-4 text-[15px] transition-colors hover:text-ink ${
                  active === l.id ? "font-medium text-ink" : "text-muted"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
          <ThemeSwitch />
          <TryLink />
        </nav>
      </header>

      {/* ---------------- Mobile: bottom dock ---------------- */}
      <div
        className="fixed inset-x-3 bottom-3 z-50 lg:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <nav
          aria-label="Main"
          className="relative flex items-center gap-2 rounded-full border hairline bg-surface/90 py-2 pl-3 pr-2 shadow-[0_16px_48px_rgba(0,0,0,.28)] backdrop-blur-xl"
        >
          <a href="#top" className="flex min-h-11 flex-none items-center" aria-label="SeeBoard — back to top">
            <Image src="/logo.svg" alt="" width={30} height={30} priority />
          </a>
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink" aria-live="polite">
            {activeLabel}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            className="flex min-h-11 flex-none items-center gap-2 rounded-full border hairline px-4 text-sm font-medium text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 4h12M2 8h12M2 12h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Menu
          </button>
          <TryLink className="px-4 text-sm" />
        </nav>
      </div>

      {/* ---------------- Mobile menu: whiteboard bottom sheet ---------------- */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/50"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`board-dots absolute inset-x-0 bottom-0 rounded-t-3xl border-t hairline bg-surface px-6 pb-8 pt-4 shadow-[0_-16px_48px_rgba(0,0,0,.35)] ${
              reduced ? "" : "sheet-up"
            }`}
            style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom))" }}
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--hairline)]" aria-hidden="true" />
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 font-semibold">
                <Image src="/logo.svg" alt="" width={26} height={26} />
                <LogoWordmark className="text-lg" />
              </span>
              <div className="flex items-center gap-2">
                <ThemeSwitch withLabel />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full border hairline text-ink"
                  aria-label="Close menu"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
            <nav aria-label="Menu" className="mt-4 flex flex-col">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`flex min-h-14 items-center justify-between border-b hairline text-lg font-medium ${
                    active === l.id ? "text-ink" : "text-muted"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {active === l.id && (
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#ff7a5c" }} aria-hidden="true" />
                    )}
                    {l.label}
                  </span>
                  <span aria-hidden="true" className="text-muted">→</span>
                </a>
              ))}
            </nav>
            <TryLink className="mt-6 w-full py-1 text-base" />
            <p className="mt-4 text-center font-serif text-[15px] italic text-muted">
              Ask anything. Watch it drawn and explained.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
