/**
 * The live SeeBoard product. Every "Try SeeBoard" button links here, and the
 * page fires one no-cors wake request to it on load because the Render free
 * plan sleeps when idle.
 *
 * Override without code changes by setting NEXT_PUBLIC_LIVE_URL
 * (locally in .env.local, or in the Vercel project settings).
 */
export const LIVE_URL =
  process.env.NEXT_PUBLIC_LIVE_URL ?? "https://seeboard-hackathon.onrender.com";

/** Where every "Try SeeBoard" call to action points. */
export const TRY_URL = LIVE_URL;
