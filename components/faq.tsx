"use client";

import { useState } from "react";

/** Wide interactive FAQ accordion — opening one closes the others. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className="board-dots overflow-hidden rounded-3xl border bg-surface transition-colors duration-300"
            style={{ borderColor: isOpen ? "var(--accent)" : "var(--hairline)" }}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex min-h-16 w-full items-center gap-4 px-6 py-3 text-left sm:px-8"
            >
              <span
                className="hidden font-serif text-lg italic sm:block"
                style={{ color: isOpen ? "var(--accent)" : "var(--muted)" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-center font-medium sm:text-lg">{f.q}</span>
              <span
                className="grid h-9 w-9 flex-none place-items-center rounded-full text-lg transition-transform duration-300"
                style={{
                  border: `1.5px solid ${isOpen ? "var(--accent)" : "color-mix(in srgb, var(--ink) 45%, transparent)"}`,
                  transform: isOpen ? "rotate(45deg)" : "none",
                  color: isOpen ? "var(--accent)" : "var(--muted)",
                }}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className="grid transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <p className="mx-auto max-w-2xl px-6 pb-7 text-center leading-relaxed text-muted sm:px-8">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
