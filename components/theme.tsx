"use client";

import { useEffect, useState } from "react";

type ThemeChoice = "system" | "light" | "dark";
const ORDER: ThemeChoice[] = ["light", "dark"];
const LABEL: Record<ThemeChoice, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

function applyTheme(choice: ThemeChoice) {
  const dark =
    choice === "dark" ||
    (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.themeChoice = choice;
  try {
    localStorage.setItem("seeboard-theme", choice);
  } catch {
    /* storage unavailable; theme still applies for this visit */
  }
}

/** Cycles System → Light → Dark. The choice is remembered; the inline
 *  script in the layout applies it before first paint, so no flash. */
export function ThemeSwitch({ withLabel = false }: { withLabel?: boolean }) {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    const saved = document.documentElement.dataset.theme;
    if (saved === "light" || saved === "dark") setChoice(saved);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (document.documentElement.dataset.themeChoice === "system") applyTheme("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const next = () => {
    const value = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
    setChoice(value);
    applyTheme(value);
  };

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`${LABEL[choice]}. Switch theme.`}
      title={LABEL[choice]}
      className="theme-switch flex min-h-11 flex-none items-center gap-2 rounded-full border hairline bg-surface/70 px-3 text-sm font-medium text-ink backdrop-blur hover:border-[var(--accent)]"
    >
      <span key={choice} className="theme-icon grid place-items-center">{choice === "light" ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : choice === "dark" ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
        </svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18" fill="currentColor" stroke="none" />
          <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
        </svg>
      )}</span>
      {withLabel && <span>{LABEL[choice]}</span>}
    </button>
  );
}
