# SeeBoard — promotional landing page

The marketing site for **SeeBoard**, the AI whiteboard tutor by Khandaker Samin Yeasar and team.
One job: in 10 seconds a visitor understands that SeeBoard explains by
drawing, animating and narrating — then clicks **Try SeeBoard**.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Motion.
Static output, no backend, no API keys. All drawings are inline SVG in the
product's own dark board theme (bg `#0A0A0C`, CTA blue `#2160D6`, gold
`#FFC145`, iris `#7B8CFF`, coral `#FF7A5C`, mint `#5FE3B5`; Instrument Sans,
Instrument Serif italic, Noto Sans Bengali).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Live product URL

Every "Try SeeBoard" button links to the live product, and the page fires one
no-cors wake request to it on load (the Render free plan sleeps when idle).

The URL lives in **`lib/config.ts`** and defaults to
`https://seeboard-hackathon.onrender.com`. To change it without editing code,
set the environment variable:

```bash
NEXT_PUBLIC_LIVE_URL=https://your-live-product.example
```

(locally in `.env.local`, or in the Vercel project's environment settings).

## Deploy on Vercel

1. Push this folder to a GitHub repo (e.g. `seeBoard_landingpage`).
2. In Vercel: **Add New → Project**, import the repo. Framework preset
   "Next.js" is detected automatically; no build settings to change.
3. (Optional) set `NEXT_PUBLIC_LIVE_URL` if the product URL changes.
4. Deploy. To use a name like `seeboard.vercel.app`, rename the Vercel
   project to `seeboard` (if that name is available) under
   **Project → Settings → General**, or add it as a domain.

## Notes

- The hero board is a labelled interactive demo with pre-written answers —
  it makes no live AI calls. Visitors can circle part of the drawing with a
  mouse/pen, or tap the hotspots (touch and keyboard friendly); page
  scrolling on phones is never blocked.
- Motion only shows something being drawn or responds to an action, and
  `prefers-reduced-motion` shows finished drawings.
- Honesty rules from the data pack are followed: the student test is
  labelled "a small test on one topic", the CloudCamp result is not claimed
  as a win, Pro (৳399/month) is marked "Coming soon" because payment is not
  taken yet, and no progress-tracking / diagnostic / NCTB claims are made.
- Product facts come from `seeboard-product-data-pack.md` (Team 67,
  collected 26 Dec 2026).
