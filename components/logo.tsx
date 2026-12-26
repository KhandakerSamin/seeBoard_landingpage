/** SeeBoard logo wordmark used across the site:
 *  "See" in Playfair Display italic + "Board" in Plus Jakarta Sans,
 *  with a small gap between the two parts. */
export function LogoWordmark({ className = "text-xl" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.08em] leading-none ${className}`}>
      <span className="text-[1.16em] font-medium italic" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
        See
      </span>
      <span className="font-semibold tracking-[-0.01em]" style={{ fontFamily: "var(--font-jakarta), sans-serif" }}>
        Board
      </span>
    </span>
  );
}
